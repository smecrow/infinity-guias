#!/usr/bin/env bash

set -Eeuo pipefail

readonly SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
readonly ROOT_DIR="$(cd -- "$SCRIPT_DIR/.." && pwd)"
readonly DEV_CONTAINER="infinity-guias-dev"
readonly PROD_CONTAINER="infinity-guias-prod"
readonly DEV_IMAGE="infinity-guias:dev"
readonly PROD_IMAGE="infinity-guias:prod"

DEV_PORT="${DEV_PORT:-3000}"
PROD_PORT="${PROD_PORT:-3001}"
NEXT_PUBLIC_SITE_URL="${NEXT_PUBLIC_SITE_URL:-}"

if [[ -t 1 ]]; then
  readonly BLUE=$'\033[0;34m'
  readonly GREEN=$'\033[0;32m'
  readonly RED=$'\033[0;31m'
  readonly YELLOW=$'\033[0;33m'
  readonly RESET=$'\033[0m'
else
  readonly BLUE=""
  readonly GREEN=""
  readonly RED=""
  readonly YELLOW=""
  readonly RESET=""
fi

info() { printf '%s%s%s\n' "$BLUE" "$*" "$RESET"; }
success() { printf '%s%s%s\n' "$GREEN" "$*" "$RESET"; }
warn() { printf '%s%s%s\n' "$YELLOW" "$*" "$RESET" >&2; }
error() { printf '%sErro: %s%s\n' "$RED" "$*" "$RESET" >&2; }

usage() {
  cat <<'EOF'
Uso: ./scripts/infinity-guias.sh <comando> [ambiente]

Comandos:
  up [dev|prod]       Constrói e inicia o site (padrão: dev)
  restart [dev|prod]  Reinicia usando a imagem existente
  rebuild [dev|prod]  Reconstrói a imagem e reinicia o site
  stop [dev|prod|all] Para e remove containers (padrão: all)
  status              Exibe o estado dos ambientes
  logs [dev|prod]     Acompanha os logs (padrão: dev)
  clean               Remove containers e imagens gerenciados pelo script
  help                Exibe esta ajuda

Variáveis opcionais:
  DEV_PORT=3000       Porta local do ambiente de desenvolvimento
  PROD_PORT=3001      Porta local do ambiente de produção
  NEXT_PUBLIC_SITE_URL URL pública usada no build de produção

Sem argumentos, o script abre um menu quando executado em um terminal.
EOF
}

require_docker() {
  if ! command -v docker >/dev/null 2>&1; then
    error "Docker não encontrado no PATH."
    exit 1
  fi

  if ! docker info >/dev/null 2>&1; then
    error "não foi possível acessar o daemon Docker."
    cat >&2 <<'EOF'
Confirme que o Docker Desktop está aberto e com a integração WSL habilitada.
Se o daemon foi instalado dentro do WSL, adicione seu usuário ao grupo docker:
  sudo usermod -aG docker "$USER"
Depois encerre e abra novamente o terminal WSL.
EOF
    exit 1
  fi
}

validate_mode() {
  case "$1" in
    dev|prod) ;;
    *) error "ambiente inválido: $1 (use dev ou prod)."; exit 2 ;;
  esac
}

container_for() {
  [[ "$1" == "dev" ]] && printf '%s' "$DEV_CONTAINER" || printf '%s' "$PROD_CONTAINER"
}

image_for() {
  [[ "$1" == "dev" ]] && printf '%s' "$DEV_IMAGE" || printf '%s' "$PROD_IMAGE"
}

port_for() {
  [[ "$1" == "dev" ]] && printf '%s' "$DEV_PORT" || printf '%s' "$PROD_PORT"
}

remove_container() {
  local container="$1"
  if docker container inspect "$container" >/dev/null 2>&1; then
    docker rm --force --volumes "$container" >/dev/null
  fi
}

build_image() {
  local mode="$1"
  local dockerfile image site_url
  image="$(image_for "$mode")"

  if [[ "$mode" == "dev" ]]; then
    dockerfile="Dockerfile.dev"
    info "Construindo a imagem de desenvolvimento..."
    docker build --file "$ROOT_DIR/$dockerfile" --tag "$image" "$ROOT_DIR"
  else
    dockerfile="Dockerfile"
    site_url="${NEXT_PUBLIC_SITE_URL:-http://localhost:$PROD_PORT}"
    info "Construindo a imagem de produção..."
    docker build \
      --build-arg "NEXT_PUBLIC_SITE_URL=$site_url" \
      --file "$ROOT_DIR/$dockerfile" \
      --tag "$image" \
      "$ROOT_DIR"
  fi
}

run_container() {
  local mode="$1"
  local container image port site_url
  container="$(container_for "$mode")"
  image="$(image_for "$mode")"
  port="$(port_for "$mode")"
  remove_container "$container"

  if [[ "$mode" == "dev" ]]; then
    site_url="${NEXT_PUBLIC_SITE_URL:-http://localhost:$DEV_PORT}"
    docker run --detach \
      --name "$container" \
      --publish "$port:3000" \
      --restart unless-stopped \
      --env WATCHPACK_POLLING=true \
      --env "NEXT_PUBLIC_SITE_URL=$site_url" \
      --mount "type=bind,source=$ROOT_DIR,target=/app" \
      --mount type=volume,target=/app/node_modules \
      --mount type=volume,target=/app/.next \
      "$image" >/dev/null
  else
    docker run --detach \
      --name "$container" \
      --publish "$port:3000" \
      --restart unless-stopped \
      "$image" >/dev/null
  fi

  success "Ambiente $mode iniciado em http://localhost:$port"
}

up() {
  local mode="${1:-dev}"
  validate_mode "$mode"
  build_image "$mode"
  run_container "$mode"
}

restart() {
  local mode="${1:-dev}"
  local image
  validate_mode "$mode"
  image="$(image_for "$mode")"

  if ! docker image inspect "$image" >/dev/null 2>&1; then
    warn "A imagem $image ainda não existe; executando o build."
    build_image "$mode"
  fi
  run_container "$mode"
}

stop() {
  local target="${1:-all}"
  case "$target" in
    dev) remove_container "$DEV_CONTAINER" ;;
    prod) remove_container "$PROD_CONTAINER" ;;
    all)
      remove_container "$DEV_CONTAINER"
      remove_container "$PROD_CONTAINER"
      ;;
    *) error "ambiente inválido: $target (use dev, prod ou all)."; exit 2 ;;
  esac
  success "Container(es) de $target removido(s)."
}

show_status() {
  local mode container port state
  printf '%-8s %-24s %-12s %s\n' "AMBIENTE" "CONTAINER" "PORTA" "ESTADO"
  for mode in dev prod; do
    container="$(container_for "$mode")"
    port="$(port_for "$mode")"
    if docker container inspect "$container" >/dev/null 2>&1; then
      state="$(docker inspect --format '{{.State.Status}}' "$container")"
    else
      state="ausente"
    fi
    printf '%-8s %-24s %-12s %s\n' "$mode" "$container" "localhost:$port" "$state"
  done
}

logs() {
  local mode="${1:-dev}"
  local container
  validate_mode "$mode"
  container="$(container_for "$mode")"
  if ! docker container inspect "$container" >/dev/null 2>&1; then
    error "o container $container não existe. Inicie-o com: $0 up $mode"
    exit 1
  fi
  docker logs --follow --tail 100 "$container"
}

clean() {
  local answer
  if [[ "${FORCE:-0}" != "1" ]]; then
    if [[ ! -t 0 ]]; then
      error "a limpeza exige confirmação. Execute em um terminal ou use FORCE=1."
      exit 1
    fi
    read -r -p "Remover containers e imagens do Infinity Guias? [s/N] " answer
    [[ "$answer" =~ ^[sS]$ ]] || { warn "Limpeza cancelada."; return; }
  fi

  stop all
  docker image rm "$DEV_IMAGE" "$PROD_IMAGE" 2>/dev/null || true
  success "Imagens gerenciadas removidas."
}

menu() {
  local choice mode
  while true; do
    printf '\n%sInfinity Guias - Docker%s\n' "$BLUE" "$RESET"
    printf '%s\n' \
      "1) Iniciar desenvolvimento" \
      "2) Iniciar produção" \
      "3) Reiniciar ambiente" \
      "4) Parar ambientes" \
      "5) Exibir status" \
      "6) Acompanhar logs" \
      "7) Limpar containers e imagens" \
      "0) Sair"
    read -r -p "Opção: " choice
    case "$choice" in
      1) up dev ;;
      2) up prod ;;
      3) read -r -p "Ambiente [dev/prod]: " mode; restart "${mode:-dev}" ;;
      4) stop all ;;
      5) show_status ;;
      6) read -r -p "Ambiente [dev/prod]: " mode; logs "${mode:-dev}" ;;
      7) clean ;;
      0) return ;;
      *) warn "Opção inválida." ;;
    esac
  done
}

main() {
  local command="${1:-}"

  if [[ -z "$command" ]]; then
    if [[ -t 0 ]]; then
      require_docker
      menu
    else
      usage
    fi
    return
  fi

  case "$command" in
    help|-h|--help) usage ;;
    up|start) require_docker; up "${2:-dev}" ;;
    restart) require_docker; restart "${2:-dev}" ;;
    rebuild) require_docker; up "${2:-dev}" ;;
    stop) require_docker; stop "${2:-all}" ;;
    status) require_docker; show_status ;;
    logs) require_docker; logs "${2:-dev}" ;;
    clean) require_docker; clean ;;
    *) error "comando desconhecido: $command"; usage >&2; exit 2 ;;
  esac
}

main "$@"

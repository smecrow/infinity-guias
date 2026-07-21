# InfinityGuias

Portal de tutoriais da InfinityGO para orientar clientes no uso dos aplicativos e serviços incluídos nos planos.

## Tecnologias

- Next.js 16 com App Router
- React 19 e TypeScript
- Tailwind CSS 4
- Lucide React
- Playwright

## Desenvolvimento

Requisitos: Node.js 22 e npm.

```bash
npm ci
npm run dev
```

O ambiente local fica disponível em `http://localhost:3000`.

Copie as variáveis documentadas em `.env.example` para `.env.local` e informe a URL pública do projeto. Na Vercel, `VERCEL_PROJECT_PRODUCTION_URL` é utilizada automaticamente quando `NEXT_PUBLIC_SITE_URL` não estiver definida.

## Validação

```bash
npm run lint
npm run typecheck
npm run build
npm test
```

Na primeira execução do Playwright, instale o navegador com:

```bash
npx playwright install --with-deps chromium
```

## Docker

Use o gerenciador único para construir e iniciar o ambiente desejado:

```bash
./scripts/infinity-guias.sh up dev
./scripts/infinity-guias.sh up prod
```

O desenvolvimento usa hot reload em `http://localhost:3000`; a produção usa
`http://localhost:3001`. Execute `./scripts/infinity-guias.sh help` para ver os
comandos de reinício, parada, status, logs e limpeza, além das variáveis para
personalizar portas e a URL pública.

## Estrutura

- `src/app`: rotas, metadata e estados globais do App Router.
- `src/components/tutorial`: componentes compartilhados pelos tutoriais.
- `src/hooks`: comportamento compartilhado no cliente.
- `public/tutoriais`: única fonte de imagens e vídeos dos guias.
- `tests/e2e`: testes de navegação em desktop e mobile.
- `.github/workflows/ci.yml`: validação automatizada de pull requests e da branch principal.

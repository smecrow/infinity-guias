# Histórico de STATUS — InfinityGuias (2026)

## Bloco de 21/07/2026 (substituído em 03/12/2026)

### Estado
- Next.js, React e ESLint atualizados para versões corrigidas.
- Tema Tailwind com todos os tokens utilizados pela interface.
- Tutoriais consolidados em componentes compartilhados.
- Navegação e seletores acessíveis por teclado e tecnologias assistivas.
- Metadata por rota, Open Graph, sitemap, robots, manifesto, 404 e estado de erro.
- Assets duplicados removidos e capturas do Imagina Só convertidas para WebP.
- Docker de produção standalone e Docker de desenvolvimento separados.
- Testes Playwright em desktop/mobile e CI do GitHub configurados.

### Validação da sessão
- `npm run lint`: aprovado.
- `npm run typecheck`: aprovado.
- `npm test`: 25 aprovados e 1 ignorado conforme o projeto desktop/mobile.
- `npm run build`: aprovado; 13 rotas e arquivos de metadata pré-renderizados.
- `npm audit`: 0 vulnerabilidades na árvore completa.
- Docker CLI instalado; o daemon ainda exige a liberação de acesso ao socket no WSL.
- Gerenciamento Docker consolidado em `scripts/infinity-guias.sh`.

### Configuração de produção
Definir `NEXT_PUBLIC_SITE_URL` com o endereço público final. Na Vercel, o projeto também reconhece `VERCEL_PROJECT_PRODUCTION_URL` automaticamente.

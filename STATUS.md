# Status do InfinityGuias

## Última atualização

### MediQuo — 04/12/2026 · Claude · encerrada limpa

**04/12/2026 · Claude — completa e publica o guia MediQuo em produção**

- `4e610e8 feat: completa guia MediQuo com instalação, rota e testes`: aba "Primeiro acesso" com 5 passos (instalação pelo Minha Infinity Go; passos 1 e 5 só texto); aba "Já possui cadastro" com passos 1 e 4 sem imagem; prints `primeiro-acesso/1` e `2` convertidas de PNG para WebP; rota em `publicRoutes` (sitemap).
- Validação: lint e typecheck sem erros; Playwright 37 aprovados, 1 ignorado (rodado contra o `npm run dev` da porta 3000, pois o Next 16 não abre um 2º servidor dev na mesma pasta).
- Imagem errada no navegador depois da troca das prints: era o cache de imagens do Next (`.next/dev/cache/images`), não o navegador; resolvido apagando a pasta.
- Publicação: merge da `feat/mediquo` na `main` (fast-forward, `1e6dbcc`); status "Vercel" com sucesso; conferido em `infinityhelper.vercel.app/tutoriais/mediquo` (5 passos, 3 imagens carregando) e no sitemap. Branch `feat/mediquo` e o stash da linha antiga do STATUS apagados.

### Clube e Imagina Só — 03/12/2026 · Claude · em andamento

**03/12/2026 · Claude — remove Imagina Só, adiciona guia Clube InfinityGO e corrige testes e2e instáveis**

- `422f3b3 feat: remove guia Imagina Só` — serviço descontinuado; rota antiga responde 404 (coberto por teste).
- `e8fdc8c fix: espera hidratação antes de clicar nos testes e2e` — causa: cliques antes da hidratação do React no modo dev; validado com 135/135 sem cache.
- `36d7ab1 feat: adiciona guia Clube InfinityGO` — 7 passos em `/tutoriais/clube-infinitygo`; a print do passo 4 teve o topo recortado (continha um CPF real).
- Validação: lint e typecheck sem erros; Playwright 31/31.
- Deploy: os pushes de `422f3b3` a `ad792f8` não geraram deploy na Vercel (conta do amigo); ele fez o redeploy pela web (produção em `ad792f8`, 18h40, conferida em `infinityhelper.vercel.app`: Clube com 7 imagens, `/tutoriais/imagina-so` 404). Teste em seguida: o push de `80f515f` gerou deploy automático, concluído com sucesso (19h01). Causa (informada pelo amigo e coerente com o GitHub): a Vercel tinha perdido a conexão com o repositório; os 4 commits anteriores não têm nenhum status "Vercel". Não era a regra de autoria do plano Hobby.

## Estado da sessão

encerrada limpa — guia MediQuo publicado em produção; só a troca da print do passo 2 fica pendente (aguarda print nova do Maiky).

## Arquivos tocados

### MediQuo

- `src/app/tutoriais/mediquo/page.tsx`: `stepsPrimeiroAcesso` (5 passos) e `stepsJaPossuiCadastro` (passos 1 e 4 sem imagem)
- `public/tutoriais/mediquo/primeiro-acesso/1-3.webp` e `ja-possui-cadastro/2-3.webp`
- `src/lib/site.ts`: `publicRoutes`
- `tests/e2e/navigation.spec.ts`: rota, link na home, teste do sitemap, teste das abas do MediQuo

### Clube e Imagina Só

- `src/app/tutoriais/clube-infinitygo/page.tsx` (novo) e `public/tutoriais/clube-infinitygo/1-7.webp`
- `src/app/tutoriais/imagina-so/` e `public/tutoriais/imagina-so/` (removidos)
- `src/components/LandingContent.tsx`: lista `guides`
- `src/components/Navbar.tsx`: lista `navLinks`
- `src/lib/site.ts`: `publicRoutes`
- `tests/e2e/navigation.spec.ts`: rotas, teste do Clube, teste do Imagina Só descontinuado, `waitForHydration`

## Próximos passos

- Depois de cada push, conferir o status "Vercel" do commit no GitHub; se o commit ficar sem nenhum status "Vercel", pedir ao amigo que confira a conexão com o GitHub em Settings → Git na Vercel.
- Rodar `npm audit` e avaliar as vulnerabilidades apontadas pelo `npm ci` em 03/12/2026 (não analisadas ainda; antes eram 0).
- Conferir o mapa de `/contato`: o embed do Google Maps (`src/app/contato/page.tsx`) tem parâmetro com cara de exemplo (`3810.2123456789`); validar se o pino cai no endereço da loja.
- Definir `NEXT_PUBLIC_SITE_URL` com o endereço público final (na Vercel, `VERCEL_PROJECT_PRODUCTION_URL` serve de fallback).
- Docker no WSL: liberar acesso ao socket do daemon (pendência de 21/07/2026).
- Guia MediQuo: quando Maiky trouxer a print nova do passo 2 (tela "Meus produtos" sem o Imagina Só), substituir `public/tutoriais/mediquo/primeiro-acesso/1.webp`, em WebP de verdade (converter com `sharp`); no `npm run dev`, apagar `.next/dev/cache/images` se a imagem antiga continuar aparecendo.
- Atualizar `actions/checkout` e `actions/setup-node` em `.github/workflows/ci.yml`: o CI de 03/12/2026 (push `807068b..71d0f0d`, aprovado) avisou que a v4 usa Node.js 20, já descontinuado.

## Decisões pendentes

- Revisão de Maiky nos textos do Clube: passo 4 ("titular" = quem está no nome do contrato) e passo 5 (a print só mostra o campo "Nome").
- Se o subguia "Benefícios" do Minha Infinity Go deve apontar para o novo guia do Clube.

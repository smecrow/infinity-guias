# Status do InfinityGuias

## Última atualização

### MediQuo — 03/12/2026 · Claude · encerrada limpa

**03/12/2026 · Claude — sincroniza com o remoto e leva o guia MediQuo (em andamento) para o branch `feat/mediquo`**

- Pull da `main` (até `d75a25d`); conflitos com o MediQuo local resolvidos, mantendo o Clube e o MediQuo no menu e na home.
- Branch `feat/mediquo` (push feito, sem publicar): `a28782e` (página + menu + home), `ffba3d0` (print), `58c55aa` (prints convertidas para WebP; eram PNG com nome `.webp.png`).
- `package-lock.json` local descartado: só tinha metadados do npm 11.6.2, sem mudar versões.

### Clube e Imagina Só — 03/12/2026 · Claude · em andamento

**03/12/2026 · Claude — remove Imagina Só, adiciona guia Clube InfinityGO e corrige testes e2e instáveis**

- `422f3b3 feat: remove guia Imagina Só` — serviço descontinuado; rota antiga responde 404 (coberto por teste).
- `e8fdc8c fix: espera hidratação antes de clicar nos testes e2e` — causa: cliques antes da hidratação do React no modo dev; validado com 135/135 sem cache.
- `36d7ab1 feat: adiciona guia Clube InfinityGO` — 7 passos em `/tutoriais/clube-infinitygo`; a print do passo 4 teve o topo recortado (continha um CPF real).
- Validação: lint e typecheck sem erros; Playwright 31/31.
- Deploy: os pushes de `422f3b3` a `ad792f8` não geraram deploy na Vercel (conta do amigo); ele fez o redeploy pela web (produção em `ad792f8`, 18h40, conferida em `infinityhelper.vercel.app`: Clube com 7 imagens, `/tutoriais/imagina-so` 404). Teste em seguida: o push de `80f515f` gerou deploy automático, concluído com sucesso (19h01). Causa (informada pelo amigo e coerente com o GitHub): a Vercel tinha perdido a conexão com o repositório; os 4 commits anteriores não têm nenhum status "Vercel". Não era a regra de autoria do plano Hobby.

## Estado da sessão

em andamento — Maiky avisou que fará mais alterações hoje; nada pela metade.

## Arquivos tocados

### MediQuo (branch `feat/mediquo`)

- `src/app/tutoriais/mediquo/page.tsx` (novo) e `public/tutoriais/mediquo/{primeiro-acesso/1,ja-possui-cadastro/2}.webp`
- `src/components/LandingContent.tsx` e `src/components/Navbar.tsx`: entrada do MediQuo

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
- Guia MediQuo (branch `feat/mediquo`, sem publicar): faltam as prints `primeiro-acesso/2.webp` e `3.webp` e `ja-possui-cadastro/1.webp`, `3.webp` e `4.webp` em `public/tutoriais/mediquo/`. Salvar em WebP de verdade (PNG renomeado não serve; dá para converter com `sharp`, já instalado). Ainda falta incluir a rota em `src/lib/site.ts` (`publicRoutes`) e em `tests/e2e/navigation.spec.ts` (`routes`). Depois, conferir no `npm run dev`, rodar lint, typecheck e testes, e fazer merge na `main` para publicar.
- Atualizar `actions/checkout` e `actions/setup-node` em `.github/workflows/ci.yml`: o CI de 03/12/2026 (push `807068b..71d0f0d`, aprovado) avisou que a v4 usa Node.js 20, já descontinuado.

## Decisões pendentes

- Revisão de Maiky nos textos do Clube: passo 4 ("titular" = quem está no nome do contrato) e passo 5 (a print só mostra o campo "Nome").
- Se o subguia "Benefícios" do Minha Infinity Go deve apontar para o novo guia do Clube.

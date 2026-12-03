@AGENTS.md

## Deploy

- Produção: Vercel da conta do amigo dono do repositório (`smecrow`), em `https://infinityhelper.vercel.app`. O deploy é automático a cada push na `main`.
- Depois de cada push, conferir no GitHub se o commit recebeu o status "Vercel" (`gh api repos/smecrow/infinity-guias/commits/<sha>/statuses`).
- Commit sem nenhum status "Vercel" significa que a Vercel perdeu a conexão com o repositório (aconteceu em 03/12/2026). A correção é o dono refazer a conexão em Settings → Git, na Vercel.
- Deploy Hook (reserva): o link fica em `C:/claude/ACESSOS-INFINITY-GUIAS.md`, fora do repositório. Usar só se um push ficar sem deploy com a conexão ativa, e só com autorização do Maiky. Disparo: `POST` no link.
- O repositório é **público**: nunca gravar o link do hook, tokens ou credenciais em arquivo do projeto, commit, STATUS ou no cofre do Obsidian.

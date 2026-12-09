# BATCH 001 — QA de runtime

- 11 masters aprovados artisticamente pelo usuário e preservados byte a byte.
- 7 exports RGBA 256 × 256, normalização proporcional para 210 px no maior eixo de alpha >= 128 (82,03%).
- Normalização: commit 1c2a034fa21e3d870e29485effacdd2766071df9; validação de SHA dos 11 masters e 7 exports concluída.
- Página de inspeção: `qa/batch-001/index.html`. Abra o HTML de um clone do repositório no navegador. Também funciona em servidor estático na raiz, sem dependências.
- Fixture: 7 × 9, 19 ocupadas (18 itens e 1 gerador), 44 livres; todos os sete sprites representados. Modos 48/64 CSS px, fundos claro/escuro, IDs opcionais e verificação de carregamento/dimensões no navegador.
- Gate pendente: abrir em desktop e mobile, validar visualmente silhuetas, transparência, pivôs, progressão L1–L6 e legibilidade. Nenhuma aprovação de legibilidade presumida.
- Página de QA não é implementação do merge, build ou publicação. Sem teste de navegador nesta sessão. Arquitetura definitiva do jogo permanece a candidata do GDD, a validar.

## Human playtest — 09/12/2026
Explicit user approval: spawn, merge, first order, coins/stars, inventory, coffee evolution, sprite readability, mobile. This closes user-reported usability/legibility gate for the coffee prototype only. No separate automated browser smoke, edge/pivot inspection or exact device metrics supplied.

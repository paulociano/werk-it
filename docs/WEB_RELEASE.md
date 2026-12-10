# Publicação web do Werk It!

A publicação usa a raiz da branch `main` no GitHub Pages. A raiz abre o menu de entrada e `episode-01/` abre a primeira temporada. Os caminhos relativos funcionam sob `/werk-it/`. [Jogar no GitHub Pages](https://paulociano.github.io/werk-it/)

## Validar uma revisão

- Execute `node --test tests/*.test.mjs` antes do merge.
- Confira o build de Pages do commit publicado em Actions. Verifique o carregamento do menu, da campanha e dos assets.
- Confira a geração, o merge e as primeiras entregas. Em Bastidores → Closet do Davi, teste a prévia, a compra com moedas e a persistência depois de recarregar.
- Confirme a troca de trilha entre apartamento, café e clube, a pista no CSI Paetê e a vinheta durante a reabertura no E10. Na cena da faxina, avance até `Ver cenário` e confira a comparação em `Ver antes` e `Ver depois`. Pause durante uma tomada, recarregue a página e confira `Retomar cena`.
- A página `qa/smoke/` testa o laboratório de café. O percurso completo da temporada começa em `episode-01/`.

## Atualizar

A publicação é acionada por uma atualização da `main`. Preserve os caminhos relativos dos módulos e dos assets em `public/assets/`, incluindo PNG, WebP e Ogg Opus. Para reverter uma revisão publicada, faça um novo commit de reversão na `main` e confira o build seguinte. A branch `gh-pages` guarda snapshots de playtests anteriores.

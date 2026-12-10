# Publicação web — Prototype 0.1
09/12/2026. Canal de playtest experimental. A fonte oficial continua main; a branch gh-pages contém somente os arquivos públicos necessários, sem masters nem documentação interna. HTML/CSS/ES modules nativos, sem etapa de compilação. Caminhos relativos preservam o subpath /werk-it/. O snapshot é produzido por Git tree, reutilizando os blobs de runtime sem recompressão.

## Ativar uma vez
Settings > Pages > Build and deployment > Source: Deploy from a branch > Branch: gh-pages > /(root) > Save.
URL prevista: https://paulociano.github.io/werk-it/ (não confirmada ativa).
A API do conector não suporta configuração de Pages. Metadados anteriores: has_pages=false. Não confundir a existência da branch com deploy bem-sucedido.

## Gate de aceite
- Acompanhar o workflow de Pages em Actions; abrir URL e confirmar carregamento.
- Abrir /werk-it/qa/smoke/ e executar testes. O harness usa o app real em iframes 360×800, 390×844 e 1024×768: valida sete PNGs, board, energia, merge, inventário, recompensas, bloqueio de entregas, overflow horizontal e carregamento de gerador. Cliques programáticos, não touch físico. Harness adicionado, ainda não executado em navegador.
- Abrir /werk-it/qa/batch-001/ para inspeção humana de sprites 48/64 px e fundo claro/escuro.
- Jogar os dois pedidos; testar teclado, toque físico, reset e descoberta L6. Sem save por definição do protótipo.
- Playtest humano e legibilidade pendentes. Sem publicação de produção.

## Atualizar / rollback
A cada revisão aprovada, atualizar o snapshot gh-pages com os arquivos permitidos: index.html, .nojekyll, prototype/*, src/core/coffee.mjs, public/assets PNG de runtime, qa/batch-001/index.html, qa/smoke/index.html e release.json (proveniência). Nunca publicar art-source. Atualizar por commit fast-forward, sem force push; rollback criando novo commit com a árvore da revisão anterior. A sincronização é manual nesta etapa; automatização após gate. 

## Snapshot E01 0.4
Allowlist atual: index.html, .nojekyll, prototype/, episode-01/, src/core/, src/ui/, public/assets/ PNG, qa/batch-001/, qa/batch-002/, qa/smoke/, qa/save/ e release.json. Nenhum master publicado. QA save isolado em /qa/save/; ativação e build de Pages não inferidos da existência da branch.

## Snapshot 0.11

Inclua `public/assets/**/*.webp` no snapshot. A campanha usa esses arquivos para os fundos, as molduras e as versões compactas dos sprites. Preserve os PNGs de runtime para o fallback e as páginas de QA. A entrada continua em `index.html` e a campanha em `episode-01/`. O smoke legado cobre o laboratório de café. Para a campanha, valide a criação e importação dos saves pelo menu Bastidores, a sequência E03 → E04 e o final do E10.

## BATCH 012

Inclua `public/assets/audio/**/*.ogg` junto dos PNGs e WebPs. Confirme que a primeira interação inicia a trilha com o controle de música habilitado. Confira a troca de faixa no café e na boate, a pista no CSI Paetê e a vinheta na conclusão do E10. Os masters permanecem em `art-source/`.

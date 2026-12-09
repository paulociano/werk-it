# Protótipo 0.1 — Café, caos e carão

09/12/2026. Recorte experimental do GDD, não substitui a campanha. HTML/CSS/ES modules nativos sem dependências para testar regras e integração de sprites antes da escolha definitiva TypeScript/Vite/Phaser. Quatro células reservadas, apenas café ativo; pedidos o02/o04 em sequência de fixture com recompensas originais. Energia de teste sem regeneração por relógio, descanso +20 quando zerada; dois spawns grátis. Descarte confirmado sem proteção narrativa (não há missão crítica no recorte). Sem persistência, narrativa, áudio, drag-and-drop, outros geradores ou minigame. Não é vertical slice completo.

## Executar
Na raiz do clone: `python -m http.server 8000`, depois abra http://localhost:8000/prototype/. Testes: `node tests/coffee.test.mjs` (Node com suporte a ES modules). A página precisa ser servida via HTTP, não file://. Sprites apontam para os sete exports existentes, sem alterar masters/manifest.

## Evidência
12 testes de regras executados no ambiente JS da integração, usando as mesmas funções serializadas no módulo e na suite. Casos: 63 células, 4 reservas, inventário 8; spawn determinístico e 2 grátis; merge L2 e IDs novos, origem limpa, descoberta única; movimento preserva ID e não muta origem; incompatível, mesma célula e gerador bloqueados; L6 não combina; board cheio não cobra; energia zero não cobra; descanso recupera; inventário atômico e descarte confirmado; inventário cheio não perde item; rota o02/o04, recompensa única e entrega de inventário; cadeia inteira L6 com 32 bases. Não houve execução independente em Node nem browser, screenshots, playtest humano ou deploy. Gate visual BATCH 001 ainda pendente. Veredito de diversão: NOT ASSESSED.

## Próximo gate
Abrir desktop/mobile, conferir carregamento dos 7 sprites, leitura 48/64px, toque e teclado, entrega dos dois pedidos, descoberta L6, inventário e reinício. Se aprovado, decidir engine definitiva e implementar limpeza, progressão E01, persistência e integração narrativa. Não presumir aprovação artística de novos elementos.

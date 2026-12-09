# BATCH 007 — Cenários e personagens

Direção: Camp Pop 2.5D Cinematic CGI v1.1. Autoridades: docs/ART_BIBLE.md, docs/WORLD_BIBLE.md, docs/CHARACTER_BIBLE.md e docs/STORY_BIBLE.md. Cenários sem pessoas, HUD ou texto baked; câmera wide 3:2, profundidade por planos, área útil para recorte horizontal do palco e diálogos. Preservar arquitetura entre estados. Personagens adultos originais, referências aprovadas obrigatórias para expressões, marcas e lateralidade preservadas. Masters e exports separados. Dimensões são alvos, não resultados. Integrar em main após upload; não inferir aprovação artística.

## B007-01 — loc.club.entry.c0.wide
Fachada estreita vintage C0, porta dupla central, janela alta esquerda, marquise dourada, bilheteria direita, pintura descascada, algumas lâmpadas apagadas, letreiro vazio. Rua brasileira fictícia à noite; câmera 3/4, sem pessoas.
Master alvo 1536×1024; export alvo 1200×800; background opaco.
Upload: `art-source/masters/environments/club_entry_c0_wide_master_v01.png`.
Runtime: `public/assets/environments/club_entry_c0_wide.png`.

## B007-02 — loc.club.stage.c0.wide
Salão C0 visto da entrada: bar esquerda, palco central fundo com cortinas vinho, corredor do camarim direita, DJ direita junto ao palco, bola espelhada, piso quadriculado escuro, balde de goteira, caixas e refletores quebrados.
Master alvo 1536×1024; export alvo 1200×800; background opaco.
Upload: `art-source/masters/environments/club_stage_c0_wide_master_v01.png`.
Runtime: `public/assets/environments/club_stage_c0_wide.png`.

## B007-03 — loc.club.dressing.c0.wide
Camarim C0, corredor esquerda, bancada espelho de lâmpadas fundo, cabideiro direita, duas cadeiras centrais, caixas baixas, parede ameixa, madeira clara, perucas e acessórios.
Master alvo 1536×1024; export alvo 1200×800; background opaco.
Upload: `art-source/masters/environments/club_dressing_c0_wide_master_v01.png`.
Runtime: `public/assets/environments/club_dressing_c0_wide.png`.

## B007-04 — char.caio.portrait.neutral
Caio adulto 31, pele marrom, cachos pretos curtos, barba curta alinhada, covinha esquerda, olhos castanhos, camiseta creme e avental teal. Retrato de referência; aprovar identidade antes de expressões.
Master alvo 1024×1024; export alvo 512×512; RGBA transparente.
Upload: `art-source/masters/characters/caio_portrait_neutral_master_v01.png`.
Runtime: `public/assets/characters/caio_portrait_neutral.png`.

## B007-05 — char.davi.expressions
Atlas 3×2 de bustos: gargalhada, espanto, deboche, constrangimento, determinação, tristeza. Derivar estritamente dos masters Davi aprovados; recortes separados antes de runtime.
Master alvo 1536×1024; export alvo 1536×1024; RGBA transparente.
Upload: `art-source/masters/characters/davi_expressions_master_v01.png`.
Runtime: `public/assets/characters/davi_expressions.png`.

## B007-06 — char.dalia.expressions
Atlas 3×2: gargalhada, espanto, deboche, indignação, determinação, emoção. Identidade Dália aprovada, peruca magenta mecha prateada, pintinha sob olho direito; recortes separados.
Master alvo 1536×1024; export alvo 1536×1024; RGBA transparente.
Upload: `art-source/masters/characters/dalia_expressions_master_v01.png`.
Runtime: `public/assets/characters/dalia_expressions.png`.

## B007-07 — char.caio.expressions
Atlas 3×2: sorriso tímido, riso, surpresa, ironia suave, preocupação, determinação. Depende da aprovação do retrato Caio; recortes separados.
Master alvo 1536×1024; export alvo 1536×1024; RGBA transparente.
Upload: `art-source/masters/characters/caio_expressions_master_v01.png`.
Runtime: `public/assets/characters/caio_expressions.png`.

## B007-08 — ui.environment.background
Fundo ambiental discreto, textura de bastidores em ameixa e petróleo, sem competir com objetos ou textos.
Master alvo 1536×1024; export alvo 1200×800; background opaco.
Upload: `art-source/masters/ui/environment_background_master_v01.png`.
Runtime: `public/assets/ui/environment_background.png`.

## B007-09 — ui.splash
Arte de abertura, composição com espaço para logo real e CTA em DOM. Identidade visual dos personagens depende de referências aprovadas.
Master alvo 1536×1024; export alvo 1200×800; background opaco.
Upload: `art-source/masters/ui/splash_master_v01.png`.
Runtime: `public/assets/ui/splash.png`.

## B007-10 — ui.loading
Fundo de carregamento cômico, bastidores de montação, espaço para dicas e progresso real em DOM. Não desenhar barra nem texto.
Master alvo 1536×1024; export alvo 960×640; background opaco.
Upload: `art-source/masters/ui/loading_master_v01.png`.
Runtime: `public/assets/ui/loading.png`.

## Contrato de recorte dos atlas B007-05 a B007-07
Atlas 1536×1024, 3×2, células 512×512, leitura esquerda→direita e cima→baixo, bustos com mesma escala, olhos e enquadramento; margem transparente em todos os lados de cada célula; sem letras, números, grid ou separadores. Usar retrato neutro e referência de identidade do personagem, sem inventar variações de rosto ou figurino. Masters e atlas runtime mantêm os caminhos acima. Exportar cada célula RGBA individualmente, sem redimensionar o conteúdo de forma desigual, para `public/assets/characters/<slug>_expressions/<frame>.png`. Ordem e slugs:
- davi: laugh, surprise, shade, embarrassment, determination, sadness.
- dalia: laugh, surprise, shade, indignation, determination, emotion.
- caio: shy-smile, laugh, surprise, gentle-irony, concern, determination.
Os retratos neutros existentes continuam fallback. Não ativar os recortes até verificar identidade, dimensões e transparência; aprovação artística continua separada.

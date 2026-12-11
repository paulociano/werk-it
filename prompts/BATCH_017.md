# BATCH 017 · Galeria de Glórias Questionáveis
2026-12-11 | camp_pop_1.1 | Proposta de produção visual. Sem novos renders, aprovação ou integração.
Base: ART_BIBLE, src/ui/achievements.mjs, tests/achievements.test.mjs e src/core/activities.mjs. Os dez marcos existentes são derivados de unlockedScenes e não alteram moedas, estrelas ou save. Não criar regras de recompensa neste lote. O nome Galeria de Glórias Questionáveis é uma proposta editorial.
## Recebimento B016
Seis masters localizados na árvore main em caminhos exatos; SHA abreviado:
- B016-01 849337aea33b
- B016-02 cb63cc3f32b4
- B016-03 2d2212e24ef7
- B016-04 796d5748d718
- B016-05 0daf633c213c
- B016-06 9e4362980138
Presença e SHA verificados; dimensões, alpha, continuidade, aprovação, export e integração de B013–016 pendentes.
## Contrato visual
Dois atlas estáticos, seis ícones diferentes cada, não animações. Usar [estrela](../art-source/masters/ui/star_master_v01.png), [retalho](../art-source/masters/items/fashion/fashion_01_master_v01.png) e [moldura de conquista](../art-source/masters/ui/skins/achievement_frame_master_v01.png) como referências de acabamento, não copiar moldura em cada ícone. PNG 1536x1024 straight RGBA, grid 3x2, 512x512 por célula; margem alpha zero de 48px por lado, caixa útil 416x416. Mesma câmera ortográfica frontal 3/4 levemente superior e key light superior esquerda. Mini troféus com silhueta própria e pedestal baixo integrado, materiais distintos, paleta plum/teal/coral/magenta/gold/ivory. Sem letras, números, texto, sombras externas, piso, checkerboard, divisórias ou HUD. Legibilidade em 48/64px.
[Upload](https://github.com/paulociano/werk-it/upload/main/art-source/masters/ui/skins)
## B017-01 · Primeira temporada, episódios 01–06
Master: `art-source/masters/ui/skins/achievement_season01_a_master_v01.png`
Runtime proposto: `public/assets/ui/skins/achievement-season01-a.webp` ou crops individuais.
Mapeamento row-major:
1. s01e01.s05 — Mudança, meu amor! — caixa de mudança coroada por uma planta ereta e chave dourada.
2. s01e02.final — A noite foi um babado! — salto alto magenta sobre base dourada, com uma pequena estrela.
3. s01e03.final — Detetive de paetê! — lupa verde-petróleo sobre retalho de paetês coral.
4. s01e04.final — Meu horário, minhas regras — relógio de mesa coral com mostrador sem números e xícara creme.
5. s01e05.final — Última rodada? — coqueteleira dourada, rodela de limão e gota teal estilizada.
6. s01e06.final — Crédito até no cílio — peruca verde-limão angular sobre manequim ameixa, com cartão dourado em branco.
Prompt:
Create one static six-icon collectible trophy atlas for the original adult Brazilian sitcom merge game Werk It!, Camp Pop 2.5D Cinematic CGI 3D v1.1. Six DIFFERENT sculpted miniature trophy objects, not animation frames. Row-major: top left a squat ivory moving box crowned with an upright teal houseplant and chunky gold key; top middle a theatrical magenta high-heeled shoe on a low gold pedestal with a tiny gold star; top right a chunky teal magnifying glass resting over a folded coral sequin fabric swatch; bottom left a coral desktop clock with simple tick marks but NO numerals, beside a cream ceramic coffee cup; bottom middle a chunky gold cocktail shaker with lime slice and one stylized teal water droplet; bottom right an angular lime-green drag wig on a small plum display stand with a blank gold credit plaque. Each trophy is one compact connected visual grouping with a unique silhouette, low integrated pedestal where appropriate, readable at 48 and 64px. Match supplied Werk It! references for sculpted forms, broad bevels, tactile satin/enamel/metal materials, soft upper-left cinematic studio lighting and plum ambient occlusion. Same orthographic front-right three-quarter view slightly above, same apparent scale and center pivot. Exactly 1536x1024 genuine straight RGBA PNG, 3 columns x 2 rows of six equal 512x512 cells. Each complete trophy stays within the central 416x416 safe box; all 48px outer strips of every cell fully transparent alpha zero. No captions, numbers, writing, logos, guides, cell borders, painted checkerboard, background, floor, external shadows, glow or extra icons.
## B017-02 · Episódios 07–10 e utilitários de coleção
Master: `art-source/masters/ui/skins/achievement_season01_b_master_v01.png`
Runtime proposto: `public/assets/ui/skins/achievement-season01-b.webp` ou crops individuais.
Mapeamento row-major:
1. s01e07.final — Print com contexto — celular ameixa, duas bolhas de fala vazias encaixadas e lupa dourada.
2. s01e08.final — O caos foi delegado — prancheta teal com três marcas de check e três clipes coloridos.
3. s01e09.final — A casa é coletiva — três peças de quebra-cabeça grandes encaixadas formando um coração abstrato.
4. s01e10.final — Último Salto, primeiro ato — mini palco com cortinas vinho abertas, microfone e estrela dourada.
5. activity.complete (visual genérico opcional, não novo milestone) — leque magenta e estrela sobre pedestal teal.
6. collection.locked (estado genérico, não recompensa) — caixa de troféu ameixa fechada com fecho em cadeado simples.
Prompt:
Create one static six-icon collectible trophy atlas for Werk It!, Camp Pop 2.5D Cinematic CGI 3D v1.1. Use the attached accepted first trophy atlas as style, scale and camera authority. Six DIFFERENT compact sculpted icons, not animation frames. Row-major: top left a chunky plum retro smartphone with two nested blank coral and teal speech bubbles and a small gold magnifying glass; top middle a teal clipboard with three simple raised check symbols and three chunky colored clips, no written words; top right three oversized coral, teal and gold jigsaw pieces fitted together as one abstract heart; bottom left a miniature vintage nightclub stage with open wine-red curtains, a small gold microphone on a stand and one large gold star above, a distinctive finale trophy; bottom middle a magenta folding drag fan with sculpted gold ribs and a gold star on a low teal pedestal, generic optional-activity completion icon; bottom right a closed plum trophy display case with a broad simple gold padlock, subdued but readable, generic locked state. Distinct silhouettes, each a single compact composition, soft upper-left studio light, rounded bevels, tactile CGI materials, broad highlights, subtle plum occlusion. Same orthographic front-right three-quarter view slightly above, consistent apparent size and center pivot, readable at 48 and 64px. Exactly 1536x1024 genuine straight RGBA PNG, 3 columns x 2 rows of six equal 512x512 cells. All artwork within each central 416x416 safe box, all 48px outer strips alpha zero. No captions, letters, numbers, logos, grids, borders, checkerboard, backgrounds, floor, external shadows, lens effects or extra icons.
## Gate
Gerar A primeiro, revisar estilo e usar A como referência de B. Verificar dimensões, alpha real, seis células, margens, silhuetas e ordem; se falhar, gerar seis ícones individuais com registro idêntico e montar deterministicamente. Preservar os masters. Exportar crops WebP RGBA de 128–256px, ou atlas reduzido com alpha após teste. Carregar galeria sob demanda; usar título e detalhe existentes no DOM; estado bloqueado explicitado em texto, sem depender de cor. Manter os dez IDs de milestone, não inventar novos desbloqueios. A célula genérica de atividade só pode ser exibida a partir de conclusão já registrada, e a célula bloqueada não é um troféu ganho. Testar milestones antigos e novos, reload, teclado e mobile 360x800. QA e integração somente após revisão artística. Sem mudanças de código ou save neste lote.
Skill: high-fidelity-image-generation.

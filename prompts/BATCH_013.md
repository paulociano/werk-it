# BATCH 013 · Jornada, atividades e continuidade visual
2026-12-11 | camp_pop_1.1 | **Proposta de produção; nenhum render novo gerado, aprovado ou integrado.**
Base: README v0.15, ART_BIBLE, WORLD_BIBLE, CHARACTER_BIBLE, src/core/activities.mjs e src/ui/scene-sequence.mjs. O B012 já está integrado; sua revisão artística humana continua pendente. Reutilizar as nove artes de ambientes existentes e sprites da busca CSI Paetê. Não mudar regras, economia, saves ou layout de cenário existente neste lote.

## B013-01 — Mapa ilustrado da jornada (prioridade)
Master: `art-source/masters/environments/season01_journey_map_master_v01.png`
Runtime proposto: `public/assets/environments/season01_journey_map.webp`
Referências: [fachada](../art-source/masters/environments/club_entry_c0_wide_master_v01.png), [café](../art-source/masters/environments/cafe_jasmim_wide_master_v01.png), [apartamento](../art-source/masters/environments/apartment_a1_wide_master_v01.png). Referências de arquitetura e estilo, não de escala geográfica.
Prompt:
Create a wide 1536x1024 illustrated journey-map background for Werk It!, Camp Pop 2.5D Cinematic CGI 3D v1.1. Original Brazilian fictional city Nova Aurora, warm late-afternoon light, chunky sculpted architectural forms, Portuguese mosaic sidewalks, coral and ivory apartment building and leafy cafe at left, vintage plum-and-teal nightclub at right, joined by a gently winding pedestrian street with plants and broad open spaces. Use the attached environment references for architecture, materials and identity. Show a compact stylized diorama from an elevated three-quarter view; clearly readable landmarks, not a geographic navigation map. Leave a continuous calm route and unobstructed areas for ten interactive episode markers to be added by code; keep key landmarks inside the central 80% of the frame. No baked markers, paths with numbers, lettering, logos, UI, characters, photographic realism or blur. Opaque PNG master. Do not depict future districts as playable.

## B013-02 — Café com Caio, mesa de escolhas
Master: `art-source/masters/environments/activity_date_table_master_v01.png`
Runtime proposto: `public/assets/environments/activity_date_table.webp`
Referência: [café](../art-source/masters/environments/cafe_jasmim_wide_master_v01.png).
Prompt:
Create a 1536x1024 opaque landscape PNG for the optional Cafe com Caio activity in Werk It!, Camp Pop 2.5D Cinematic CGI 3D v1.1. Derive a medium-close three-quarter view of a small outdoor table from the attached Cafe Jasmim environment. Preserve the coral awning, plants, material palette and Brazilian sidewalk atmosphere. Two comically oversized ceramic cups with sinuous handles, a single cake slice with exaggerated icing curl and a folded napkin, two empty chairs; playful adult camp without explicit anatomy. Soft upper-left daylight, rounded sculpted forms, tactile ceramic and fabric. Clear focal grouping, bottom and sides calm for responsive crops, no characters, text, UI, logos, photorealism or heavy blur. This is a neutral setting for all three choices, not an implied romantic outcome.

## B013-03 — Bar Disaster, bancada de comandas
Master: `art-source/masters/environments/activity_bar_counter_master_v01.png`
Runtime proposto: `public/assets/environments/activity_bar_counter.webp`
Referência: [bar](../art-source/masters/environments/club_bar_c1_wide_master_v01.png).
Prompt:
Create a 1536x1024 opaque landscape PNG gameplay plate for Werk It! Bar Disaster, Camp Pop 2.5D Cinematic CGI 3D v1.1. Use the attached club bar as the authority for teal counter material, brass trim, plum shadows and warm stage lighting. Medium-close elevated three-quarter view from the bartender side: broad clear counter in the center, oversized lime bowl on the left, three empty glass shapes and ice well on the right, one blank order slip clipped beside the counter. Keep the central work area clean for interactive DOM sprites and buttons; no finished drink that reveals an answer. Exaggerated sculpted props, broad material highlights, original premium casual game CGI. No characters, writing, labels, logos, built-in UI or photorealism.

## B013-04 — Abre a cortina, cabine técnica
Master: `art-source/masters/environments/activity_show_console_master_v01.png`
Runtime proposto: `public/assets/environments/activity_show_console.webp`
Referência: [palco C3](../art-source/masters/environments/club_stage_c3_wide_master_v01.png).
Prompt:
Create a 1536x1024 opaque landscape PNG for the Werk It! opening-cue activity, Camp Pop 2.5D Cinematic CGI 3D v1.1. From the existing club's side control booth, show a compact sound-and-light console with chunky faders, unlit round buttons, one oversized talkback microphone and the recognizable wine-colored stage curtains in the middle distance. Preserve the attached reopening reference's architecture, plum, gold, teal and warm theatrical materials. Slightly elevated three-quarter camera, strong readable silhouettes, wide uncluttered central grouping and calm margins for responsive cropping. Do not encode the correct cue order: no active button emphasis, labels, numbers, writing, arrows, UI, people, logos or lens effects. Stylized feature-film CGI, not photorealistic equipment.

## B013-05 — Palco reparado C2 (continuidade)
Master: `art-source/masters/environments/club_stage_c2_wide_master_v01.png`
Runtime proposto: `public/assets/environments/club_stage_c2_wide.webp`
Referências: [C0](../art-source/masters/environments/club_stage_c0_wide_master_v01.png) (câmera/geometria), [C3](../art-source/masters/environments/club_stage_c3_wide_master_v01.png) (acabamento futuro, não copiar a decoração de estreia).
Prompt:
Edit the attached C0 nightclub stage image into the repaired pre-opening C2 rehearsal state for Werk It!, Camp Pop 2.5D Cinematic CGI 3D v1.1. Preserve EXACT camera, perspective, image composition, structural geometry, bar left, central wine curtains, dance floor tiles, columns, dressing corridor and DJ booth. Remove leak buckets, repair damaged fixtures and cables, tidy boxes, leave one rehearsal spotlight and a few neatly stacked production cases at the sides. The room is functional but not yet decorated for the grand reopening; keep the same landmarks and materials, restrained warm rehearsal lighting. Use C3 only as a future finish reference. 1536x1024 opaque landscape PNG, no characters, text, new architectural elements, camera changes or photorealism. Match the C0 framing pixel-for-pixel as closely as possible for scene transition QA.

## B013-06 — Bia, atlas de expressões (condicionado à aprovação do retrato neutro)
Master: `art-source/masters/characters/bia_expressions_master_v01.png`
Runtime proposto: `public/assets/characters/bia_expressions/` (frames individuais).
Referência: [neutro](../art-source/masters/characters/bia_portrait_neutral_master_v01.png).
Prompt:
Create a production facial expression atlas of the original adult Bia for Werk It! Camp Pop 2.5D Cinematic CGI 3D v1.1. Match the attached neutral portrait exactly for head yaw, pitch, roll, shoulders, framing, scale, skin tone, asymmetrical short brown curls, soft square face, translucent mint rectangular glasses and mustard shirt. Only facial muscles change. Six busts, row-major: dry sideways smile, skeptical raised brow, surprise, concern, determination, relieved laugh. 1536x1024 straight RGBA PNG, exactly 3x2 cells of 512x512, complete bust inside each central 416x416 safe box, all 48px outer strips alpha zero; common scale and hair top, opaque interiors, antialias silhouette only. No mirroring, camera drift, hand gestures, cropping, text, grid, checkerboard, floor, shadow or extra accessories. Readable at 64/128px. If atlas fails, generate six aligned individual busts.

## B013-07 — Bruno, atlas de expressões (condicionado à aprovação do retrato neutro)
Master: `art-source/masters/characters/bruno_expressions_master_v01.png`
Runtime proposto: `public/assets/characters/bruno_expressions/` (frames individuais).
Referência: [neutro](../art-source/masters/characters/bruno_portrait_neutral_master_v01.png).
Prompt:
Create a production facial expression atlas of the original adult Bruno for Werk It! Camp Pop 2.5D Cinematic CGI 3D v1.1. Match the attached neutral portrait exactly for camera, framing, angular face, light brown slicked-back hair, honey eyes, notch on anatomical right eyebrow, skin tone and navy shirt. Only facial muscles change. Six busts, row-major: polished smile, awkward smile, surprise, guarded concern, sincere apology, relaxed relief. 1536x1024 straight RGBA PNG, exactly 3x2 cells of 512x512, complete bust inside each central 416x416 safe box, all 48px outer strips alpha zero; common scale and hair top, opaque interiors, antialias silhouette only. No mirroring, camera drift, hand gestures, cropping, text, grid, checkerboard, floor, shadow or extra accessories. Readable at 64/128px. If atlas fails, generate six aligned individual busts.

## Upload e QA
- [Upload cenários](https://github.com/paulociano/werk-it/upload/main/art-source/masters/environments) · [Upload personagens](https://github.com/paulociano/werk-it/upload/main/art-source/masters/characters).
- Gerar um master por vez e preservar PNG original. Caminhos novos são propostos, não assets presentes. Após upload, verificar SHA, formato, dimensões, continuidade visual e aprovação humana. Para atlas verificar alpha real, seis células, margem, registro e identidade; não extrair células reprovadas.
- Exportar fundos para WebP (alvo inicial 960–1280px de largura, orçamento proposto 250 KB por imagem, ajustar por inspeção); carregar apenas quando a tela correspondente abrir. Usar miniaturas derivadas das artes existentes para os dez episódios, em vez de dez novos masters. Textos, marcadores, hitboxes e escolhas permanecem DOM acessível. Testar 360x800, desktop, teclado e reduced motion.
- Somente após QA registrar status no ASSET_MANIFEST, integrar em código e medir antes/depois. Não afirmar que a jornada ou novos estados já existem no runtime. B013-06/07 aguardam revisão humana dos neutros B011.
- Skills: high-fidelity-image-generation; character-continuity para os atlas. Sem alteração de código, save, economia ou assets existentes nesta proposta.

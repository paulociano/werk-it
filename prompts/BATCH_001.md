# Batch 001 — Camp Pop 2.5D
StyleVersion camp_pop_1.1 | 08/12/2026 | Lote de validação, não produção em massa.
Referências: docs/ART_BIBLE.md, CHARACTER_BIBLE.md, WORLD_BIBLE.md, MERGE_COMEDY_CATALOG.md.
Executar na ordem; revisar Davi antes de usar como referência de estilo (não identidade) para Dália; demais dependem da linguagem aprovada. Os caminhos são destinos planejados, não prova de arquivo existente.

## Núcleo de estilo (anexar a todos os prompts)
OFFICIAL ART STYLE — WERK IT! CAMP POP 2.5D / CINEMATIC CGI 3D (camp_pop_1.1)
Create original premium feature-animation-quality stylized CGI 3D artwork for an adult Brazilian camp comedy merge game. Sculpted three-dimensional forms, rounded beveled geometry, expressive adult cartoon proportions, physically plausible stylized PBR materials, soft global illumination, ambient occlusion in creases and contact areas, controlled specular reflections, soft studio shadows and gentle upper-left key light. Use subtle skin subsurface scattering, dimensional hair clumps, expressive eyes with coherent catchlights, and believable fabric folds and seams for characters. For props, differentiate glazed ceramic, brushed metal, enamel, paper and satin; emphasize compact sculpted silhouettes and playful abstract double-entendre curves. For environments, use cinematic bounced light, layered spatial depth, and readable architecture. Render like a polished original animated feature film, not flat 2D illustration, vector art, thick ink outlines, painterly brushwork, photorealism, or generic plastic toys. Keep original character identity, palette (plum #3B2049, magenta #DB4A9B, coral #F67867, teal #176C74, gold #F5C45B, ivory #FFF2E4), camera, composition, dimensions and transparency contract specified for each asset. No embedded text, watermarks, borrowed characters or logos. For isolated assets preserve full silhouette and real transparent RGBA; no baked background or floor. Avoid depth-of-field blur on game icons. Verify visual readability at 48–64 px. The result is a raster asset with a convincing CGI look, not a claimed 3D model.

## B001-01 | Davi
Master: art-source/masters/characters/davi_preset_a_master_v01.png
Target: 1536×1024 landscape reference sheet (actual dimensions to inspect).
Prompt: Create a professional four-view character turnaround for Davi, an original 29-year-old Brazilian adult male freelance designer/photographer. Medium build, clean-shaven face, oval face with soft chin, brown eyes, defined eyebrows, dark brown wavy side quiff, small mole on his anatomical left cheek, exactly one small earring in his anatomical left ear; no earring on the right. Coral crew-neck T-shirt, indigo jeans, cream sneakers. Adult stylized proportions, expressive face, warm slightly mischievous smile, natural hands. Show exactly four full-body views from left to right: front, three-quarter front, side profile, back. Identical facial identity, costume, scale, neutral relaxed stance and foot baseline; leave generous space between silhouettes. Neutral warm ivory studio background, no scene, no labels, no text. Use the Camp Pop 2.5D style core. This is an identity reference for one customizable preset, not a rig. Stop after inspection of identity, lateral marks, proportions and all four views.

## B001-02 | Madame Dália
Master: art-source/masters/characters/dalia_drag_master_v01.png
Target: 1536×1024. Prompt: Create a four-view full-body turnaround for Madame Dália, an original 52-year-old Brazilian drag performer and nightclub owner, high cheekbones, almond eyes, asymmetric smile, beauty mark under right eye, tall sculptural magenta wig with silver streak, expressive theatrical makeup, gold sun earrings, plum and pink robe with stylized feather trim, sculptural platform shoes. Adult theatrical silhouette, warmth, commanding pose. Front, three-quarter, profile, back, same stance, anatomy, costume, proportions and baseline. Use Davi approved master only as rendering reference, not face/body identity. Neutral ivory background, no text, no watermarks; stop for continuity review.

## B001-03 | Apartment A0
Master: art-source/masters/environments/apartment_a0_wide_master_v01.png
Target: 1536×1024. Prompt: Create a wide three-quarter background plate of Davi's small Brazilian urban apartment immediately after moving in. Fixed layout from entrance: green entrance door near left, blue tiled open kitchen counter left, covered sofa and framed art centrally, large rear-right window with urban buildings, right hallway to bedroom/bathroom, pale tiled floor. Scattered moving boxes, fallen plant, hangers, tape, a quirky sculptural mug; funny clutter but clear foreground acting area and lower dialogue safe area. Warm daytime light from window; premium cinematic CGI 3D Camp Pop rendering, coherent spatial perspective. No characters, no UI, no baked text. Preserve landmarks for later renovation; stop after layout review.

## B001-04 through B001-09 | Coffee chain
Masters: art-source/masters/items/coffee/coffee_01_master_v01.png through coffee_06_master_v01.png.
Exports: public/assets/items/coffee/coffee_01.png through coffee_06.png.
Generate individually to maximize alpha and quality, or first a reference atlas 3×2 art-source/masters/items/coffee/coffee_chain_reference_v01.png (not runtime). Target each master 1024×1024 RGBA; each export 256×256. Shared camera: 3/4 frontal with right side visible and slightly elevated, soft upper-left studio light, no ground/background, generous margin, consistent bottom center pivot, readable at 48/64 px. Each prompt combines style core + shared camera + individual description:
- B001-04 / coffee_01: single puffed coffee sachet in coral and teal matte paper with bow-shaped seal and raised embossed coffee bean motif, no writing. Compact silhouette, playful.
- B001-05 / coffee_02: single rounded glossy ceramic coffee mug with exaggerated asymmetrical double-loop spiral handle, playful suggestive abstract sculptural curves, oval saucer, ivory/coral and teal glaze, visibly functional cup, no anatomical details.
- B001-06 / coffee_03: cappuccino in larger sculptural ceramic cup, foam with two abstract rounded domes and arabesque swirl, curving spoon, clearly different silhouette from L2.
- B001-07 / coffee_04: stylish brunch tray with two round fruits, arched croissant, sculptural mug, tiny napkin, cohesive compact silhouette, not scattered pieces.
- B001-08 / coffee_05: mid-tier retro espresso station with exaggerated curved chrome spouts and handles, teal casing and coral accent, clear controls, robust silhouette distinct from tray and generator.
- B001-09 / coffee_06: elaborate theatrical premium barista station, dual-group machine with symmetrical rounded geometric volumes, brass/teal trim and small cup, richer complexity and recognizable espresso function, no explicit anatomy.
Stop after six distinct levels, inspect at actual board scale and alpha. Do not change IDs or level order.

## B001-10 | Coffee generator
Master: art-source/masters/generators/gen_coffee_master_v01.png
Export: public/assets/generators/gen_coffee.png
Target: 1024×1024 master RGBA and 256×256 export. Prompt: original quirky small retro coffee generator, rounded coral enamel body, teal base, oversized sinuous chrome handle and spout, single prominent gold push button, beans visible in compact clear hopper; visually distinct from coffee level 5/6 professional stations, squat silhouette, same prop camera/key light, transparent background. No embedded text, vapor separate or code-driven. Stop after recognition test.

## B001-11 | Board composition
Path: art-source/reviews/batch_001_board_mockup_v01.png
Target: portrait 1024×1536 concept review, not gameplay. Compose a clean 7×9 neutral board with approved coffee icons and generator at 48/64 CSS px equivalent, simple header, visible cell separation and one order area, room for HUD, no false playable claim. Prefer actual compositing of approved exports rather than image generator hallucinating grid or icons. Stop once small-scale readability and visual consistency are inspected.

## Gate
Only B001-01 starts now; remaining are queued pending master approval. Record actual dimensions, actual alpha, file existence, provenance, review findings, and approved master revision before export. A render displayed in chat is not evidence of GitHub upload. No final runtime assets or game build until verified.


Revisão 1.1: usar o núcleo CGI acima em todos os prompts, substituindo o núcleo 1.0 e quaisquer instruções conflitantes de pintura/contorno. Não anexar Davi antigo como autoridade de render; apenas identidade, se útil. O lote e os destinos não mudaram.

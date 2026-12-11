# BATCH 014 · Game feel: efeitos visuais de merge
2026-12-11 | camp_pop_1.1 | Proposta de produção. Nenhum novo render, aprovação ou integração deste lote.
Base: ART_BIBLE, src/ui/game-fx.mjs, docs/E07_GAME_FEEL.md. O runtime já possui pulse, partículas e labels procedurais, áudio e reduced motion. Estes atlases são complementos ou substitutos pontuais, não uma nova engine. Nenhuma mudança em economia, save ou campanha.
## Recebimento B013
Os 7 masters informados pelo usuário foram localizados na árvore main em seus caminhos canônicos em 2026-12-11. SHA abreviado:
- B013-01 7df1887cc2f8
- B013-02 e741686356bc
- B013-03 957f0921ca62
- B013-04 fc130d600b4c
- B013-05 b8a1731aca7e
- B013-06 6bbecacb15bc
- B013-07 b9c1688129d8
Recebimento verificado por árvore Git; dimensões, alpha, continuidade, aprovação humana, export e integração ainda não verificados. Não promover status de aprovação.
## Contrato comum
Referência de estilo: [sparkle](../art-source/masters/ui/skins/sparkle_master_v01.png), [retalho](../art-source/masters/items/fashion/fashion_01_master_v01.png), [moeda](../art-source/masters/ui/coin_master_v01.png) quando pertinente. Cada prompt gera uma sheet estática, não GIF, com seis frames. PNG 1536x1024 straight RGBA, 3 colunas x 2 linhas, 512x512 por célula, leitura row-major. Centro/pivot local (256,256). Toda arte dentro do box central 416x416; 48px de margem alpha 0 em cada borda; nenhum frame se toca. Transparência verdadeira, sem fundo desenhado. Não usar texto, labels, grid, logos, bordas ou personagens. Efeitos não devem esconder o item e não devem piscar em tela inteira.
Upload: https://github.com/paulociano/werk-it/upload/main/art-source/masters/ui/skins
## B014-01 — Merge: Paetê Pop
Master: `art-source/masters/ui/skins/fx_merge_pop_master_v01.png`
Runtime proposto: `public/assets/ui/skins/fx-merge-pop.webp`
Prompt:
Create a production-ready static six-frame VFX sprite sheet for the original game Werk It!, Camp Pop 2.5D Cinematic CGI 3D v1.1. A small glamorous merge burst made of sculpted gold four-point stars, magenta and coral sequin flecks and a thin plum-edged golden ring, with clean rounded graphic forms and tactile CGI highlights. Use the attached sparkle master for style. Leave the center open enough to see the merged item. Frame 1: tiny clustered sequins and a small ring. Frame 2: ring expands and six starlets emerge. Frame 3: peak outward burst, open center. Frame 4: stars travel outward and shrink. Frame 5: a few tiny sequins remain. Frame 6: two tiny fading gold sparks. Keep fixed center, consistent colors and recognizable shapes across frames; no full-screen flash, no dense white core or diffuse halo. Exactly 3 columns by 2 rows, row-major six 512x512 cells, 1536x1024 transparent straight RGBA PNG, each frame entirely inside the central 416x416 safe area, all 48px edge strips completely alpha zero. No checkerboard, floor, shadows, text, guides, numbering, borders or extra frames. Render for readability at 64–96px.
Timing proposed: 35/45/55/55/55/55 ms = 300 ms. Trigger after committed merge; CSS pulse remains, no duplicate particle layer.
## B014-02 — Merge máximo: Carão de Gala
Master: `art-source/masters/ui/skins/fx_merge_max_master_v01.png`
Runtime proposto: `public/assets/ui/skins/fx-merge-max.webp`
Prompt:
Create a production-ready static six-frame VFX sprite sheet for Werk It!, Camp Pop 2.5D Cinematic CGI 3D v1.1. A miniature drag-stage celebration framing an item: two curved gold-and-magenta sequin ribbons, a few chunky gold starbursts and small plum/coral confetti, forming a theatrical open oval with no solid center. Frame 1: small curved ribbons emerge from opposite sides. Frame 2: ribbons sweep upward and outward, first stars appear. Frame 3: peak symmetrical gala flourish, open center. Frame 4: ribbons separate into curved fragments and sequins. Frame 5: fragments drift outward and shrink. Frame 6: three tiny remaining stars. Preserve center pivot and visual continuity, no rapid high-contrast flashes. Exactly 3 columns by 2 rows, row-major six 512x512 cells, 1536x1024 transparent straight RGBA PNG, complete artwork inside each central 416x416 safe area; 48px alpha-zero strips at every cell edge. No checkerboard, opaque backdrop, text, labels, guides, floor, shadows or extra frames. Readable at 96px; stylized cinematic CGI material highlights.
Timing proposed: 50/65/80/80/75/70 ms = 420 ms. Only level 6 merged item; no new rarity rules.
## B014-03 — Recompensa: Cachê na Conta
Master: `art-source/masters/ui/skins/fx_reward_coins_master_v01.png`
Runtime proposto: `public/assets/ui/skins/fx-reward-coins.webp`
Prompt:
Create a production-ready static six-frame VFX sprite sheet for Werk It!, Camp Pop 2.5D Cinematic CGI 3D v1.1. Use the attached existing gold coin master as exact authority for coin design, material and emblem. Show a compact celebratory fan of three to five thick gold coins, small coral and teal sequins, and subtle four-point star highlights. Frame 1: three coins gathered low near center. Frame 2: coins lift and spread into a fan. Frame 3: peak fan with clear silhouettes and stars. Frame 4: coins turn slightly and begin descending. Frame 5: fewer smaller coins and sequins. Frame 6: two tiny stars remain. Fixed composition center; no new currency, no numeric values or baked typography. Exactly 3 columns by 2 rows, row-major six 512x512 cells, 1536x1024 transparent straight RGBA PNG, every frame inside central 416x416, all outer 48px strips alpha zero. No checkerboard, backgrounds, shadows, borders, labels, grid or extra frames. Chunky premium CGI, readable at 64–96px.
Timing proposed: 60/75/90/90/85/80 ms = 480 ms. Trigger on positive committed coin reward, existing DOM label shows actual value.
## B014-04 — Gerador: Nasceu uma Diva
Master: `art-source/masters/ui/skins/fx_spawn_master_v01.png`
Runtime proposto: `public/assets/ui/skins/fx-spawn.webp`
Prompt:
Create a production-ready static six-frame VFX sprite sheet for Werk It!, Camp Pop 2.5D Cinematic CGI 3D v1.1. A playful compact spawn effect consisting of a thin teal and coral elliptical swirl, two gold starlets and a handful of tiny sculpted sequin flecks. No smoke cloud or solid interior; the spawned merge item must remain visible. Frame 1: tiny low elliptical swirl. Frame 2: swirl expands and two stars rise. Frame 3: open elliptical arc at peak size, stars above sides. Frame 4: arc breaks into several curved fragments. Frame 5: fragments shrink and rise. Frame 6: one or two tiny stars remain. Fixed center and coherent lighting from upper left, graphic soft CGI highlights, no diffuse glow. Exactly 3 columns by 2 rows, row-major six 512x512 cells, 1536x1024 transparent straight RGBA PNG, all elements inside central 416x416 with completely alpha-zero 48px outer strips per cell. No checkerboard, opaque background, floor, text, guides, borders, shadows or extra frames. Readable at 48–64px.
Timing proposed: 30/35/40/40/35/30 ms = 210 ms. Trigger only on committed spawn; not on failed actions.
## Gate and export
Verify every sheet: dimensions, effective alpha, no cell bleed, order, center registration, visual continuity and small-scale readability. If grid fails, produce six separate frames with same pivot and assemble deterministically. Prefer lossless alpha WebP sheet resized to 768x512 (256px/cell) or 384x256 (128px/cell) after comparison; proposed combined transfer target <=200 KB, not verified. Retain original PNG masters. Use one positioned overlay per effect, pointer-events none, no layout shifts, no duplicate particle layer, no gameplay blocking. Reduced motion skips sheets and retains static/non-motion feedback; effects only after persistence success. Test rapid spawn/merge, level 6, deliveries, reload, reduced motion and 360x800; measure before/after on actual devices. Do not claim performance improvement without measurement. Register QA/manifest and integrate only after review.
Skills: high-fidelity-image-generation, sprite-sheet-pipeline.

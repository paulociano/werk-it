# BATCH 018 · A vida depois do Último Salto
2026-12-11 | camp_pop_1.1 | Proposta de produção visual, sem novo render, QA ou integração.
Base: README v0.15, ART_BIBLE, WORLD_BIBLE, src/core/campaign.mjs, src/core/season-one.mjs, src/core/activities.mjs. A campanha atual tem 27 pedidos, 10 episódios, oito famílias de merge e final s01e10.final. O pós-final é roadmap, não funcionalidade pronta.
## Recebimento B017
- B017-01: 42d4829093fa
- B017-02: f9746b7d93a3
Ambos localizados nos caminhos canônicos da main. Verificação de presença e SHA; não implica aprovação de imagem, dimensões, alpha, export ou integração. B013–017: 25 masters recebidos, QA pendente.
## Contrato jogável candidato
Após s01e10.final, oferecer uma pequena carteira opcional de pedidos especiais, usando as oito famílias e os sprites existentes. O jogador escolhe aceitar ou não, combina itens e entrega; feedback apenas após save confirmado. Primeira implementação candidata: quatro pedidos fixos, sem relógio real, streak, perda de progresso ou monetização. Depois de testar a economia, avaliar repetição. Não criar família nova, nível 7, recompensa, moeda, preço, save schema ou regra de desbloqueio neste lote.
| Pedido candidato | Famílias | Objetivo narrativo |
|---|---|---|
| Brunch das sobreviventes | coffee + cleaning | Organizar o café pós-festa |
| Montação sem testemunhas | beauty + wigs | Preparar a próxima artista |
| Rifa do babado | fashion + toys | Separar figurinos e brindes lacrados |
| After com juízo | drinks + cruising | Preparar bar e ponto de encontro |
Requisitos de nível e recompensas a balancear em implementação posterior. Não usar ícones ilustrados como novos itens do merge.
## B018-01 · Camarim organizado C1
Master: `art-source/masters/environments/club_dressing_c1_wide_master_v01.png`
Runtime proposto: `public/assets/environments/club_dressing_c1_wide.webp`
Referência obrigatória: [C0 camarim](../art-source/masters/environments/club_dressing_c0_wide_master_v01.png).
Prompt:
Edit the attached original Werk It! dressing room C0 into its post-reopening organized C1 state, Camp Pop 2.5D Cinematic CGI 3D v1.1. Preserve the exact reference camera, perspective, framing, room dimensions, corridor on left, illuminated vanity mirror at the back, costume rack on right, two central chairs and existing floor and wall geometry. Change only movable props and their condition: neatly arrange makeup, fold sparkling fabrics, hang colorful costume pieces in order, set two sculpted wigs on stands, place a closed storage box near the door and one extravagantly shaped ceramic mug on the vanity. Warm golden vanity lights, plum walls and tactile wood and satin, original premium animated-film CGI. The room feels used, loved and ready for another show, not a luxury redesign. 1536x1024 opaque landscape PNG. No characters, text, signage, UI, logos, photorealism, changed architecture or camera. Keep clear lower and central areas for interactive overlays and mobile crop.
## B018-02 · Fachada reaberta C2
Master: `art-source/masters/environments/club_entry_c2_wide_master_v01.png`
Runtime proposto: `public/assets/environments/club_entry_c2_wide.webp`
Referências: [fachada C0](../art-source/masters/environments/club_entry_c0_wide_master_v01.png) autoridade de geometria e câmera; [palco C3](../art-source/masters/environments/club_stage_c3_wide_master_v01.png) acabamento.
Prompt:
Edit the attached Werk It! Ultimo Salto nightclub entrance into its repaired and welcoming C2 post-reopening evening state. Camp Pop 2.5D Cinematic CGI 3D v1.1. Lock the exact C0 camera, framing, facade width, masonry, central double doors, tall left window, golden canopy and right-side ticket booth. Repair chipped paint and broken bulbs, refresh existing plum and teal surfaces, light the canopy with warm gold bulbs, add two compact planters and a removable blank event-poster frame beside the existing entrance. Keep the sign surface blank for localized runtime lettering. Preserve the recognizable Brazilian street and paving, warm theatrical evening atmosphere, broad sculpted forms and original tactile CGI materials. 1536x1024 opaque landscape PNG. No people, crowd, text, letters, logos, UI, new door/window, redesigned architecture, camera drift or photorealism. Keep central walkway open.
## B018-03 · Apartamento A3 — casa com história
Master: `art-source/masters/environments/apartment_a3_wide_master_v01.png`
Runtime proposto: `public/assets/environments/apartment_a3_wide.webp`
Referência obrigatória: [apartamento A1](../art-source/masters/environments/apartment_a1_wide_master_v01.png).
Prompt:
Edit the attached cleaned Davi apartment A1 into its end-of-season A3 lived-in home for Werk It!, Camp Pop 2.5D Cinematic CGI 3D v1.1. Lock the reference camera, framing, perspective, green door on left, blue tiled kitchen on left, central sofa, large rear-right window, right corridor and pale tile floor. Preserve existing furniture placement. Add only modest personal decoration: two coral and teal cushions, a small textured rug, a healthy plant, a warm sculpted table lamp, two small framed abstract memory images without faces or text, a folded magenta fan and a comically curvy ceramic mug. Show a home earned through care, not sudden wealth. Warm late-afternoon daylight, tactile fabric and ceramic, premium original animated-feature CGI. 1536x1024 opaque landscape PNG. No people, words, logos, UI, changed architecture, new camera or photorealism. Maintain clear acting and dialogue space.
## B018-04 · Atlas de pedidos especiais
Master: `art-source/masters/ui/skins/postseason_orders_master_v01.png`
Runtime proposto: `public/assets/ui/skins/postseason-orders.webp` ou crops individuais.
Referências: [troféus A](../art-source/masters/ui/skins/achievement_season01_a_master_v01.png) como referência de estilo após revisão; [retalho](../art-source/masters/items/fashion/fashion_01_master_v01.png) e [estrela](../art-source/masters/ui/star_master_v01.png).
Mapeamento row-major: brunch, montação, rifa, after, carteira de pedidos, pedido concluído.
Prompt:
Create one static six-icon atlas of SPECIAL ORDER category illustrations for Werk It!, Camp Pop 2.5D Cinematic CGI 3D v1.1. Six DIFFERENT compact compositions, not animation frames, not new merge items and not trophies. Row-major: top left an ivory coffee cup with an exaggerated S-shaped handle on a small coral breakfast tray with folded teal cleaning cloth; top middle a sculpted dramatic lime-and-plum wig on a compact stand with one gold makeup brush; top right a sealed plum gift box tied in a coral ribbon beside a folded magenta sequin fabric swatch; bottom left a teal mocktail coupe with lime garnish and chunky gold heart-shaped wristband; bottom middle a plum clipboard holding two blank overlapping order slips secured by a gold clip; bottom right a neatly wrapped coral order parcel with a large raised gold checkmark medallion. Each silhouette distinct, compact, original, readable at 48–64px. Same orthographic front-right three-quarter camera slightly above, soft upper-left light, sculpted rounded bevels, tactile materials, broad highlights and subtle plum occlusion. 1536x1024 genuine straight RGBA PNG, 3 columns x 2 rows, equal 512x512 cells. Complete artwork within each central 416x416 safe box, all 48px edge strips completely alpha zero. No writing, letters, numbers, logos, guides, borders, checkerboard, floor, external cast shadow, characters, explicit anatomy, or extra icons.
## Upload / QA
[Ambientes](https://github.com/paulociano/werk-it/upload/main/art-source/masters/environments) · [UI](https://github.com/paulociano/werk-it/upload/main/art-source/masters/ui/skins).
Validar a continuidade espacial das três edições contra referências e comparar crops mobile; preservar os originais. Verificar alpha, dimensões, ordem e margens do atlas. Exportar fundos WebP a 960–1280px de largura e ícones 128–256px por célula conforme QA; carregar pós-final somente quando aberto. Antes de implementar novos pedidos, definir gates, custos/recompensas, consumos, persistência e idempotência; testar save antigo, acesso antes/depois do final, recusa, conclusão e reload. Sem mudança de código, economia ou save neste lote. Skills: high-fidelity-image-generation e game-development-engineering.

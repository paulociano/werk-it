# 0.9.3 — Closet do Davi (foundation)

Two entry points: Bastidores and Meu cantinho. Preview and explicit Save; close without saving discards the draft. Three working portrait backdrops (coral, jade, violet) are applied to Davi dialogue portraits only. Dália/Caio unchanged. One existing portrait/appearance is selectable. Work and party look buttons are disabled until original art is received and reviewed; hair/skin modularity not implemented. No generated or recolored substitute. No changes to currency, narrative flags, campaign save v3 or game rules.

Profile is independent localStorage key werk-it.avatar.v1 with version 1, look and backdrop IDs; invalid/unavailable profile uses default, future profile cannot be overwritten; explicit Save can recover invalid records. Campaign reset/import/export deliberately does not modify this device-local cosmetic setting; it is not included in campaign exports. Last successful choice persists across reload; no cloud sync. If storage fails, report error, no false saved status. Default button changes preview only until Save.

Asset gate: approved B001 preset A master is a reference sheet, not an alternate runtime portrait. Davi neutral PNG is the only usable runtime portrait; expression atlas remains blocked. See prompts/BATCH_008.md for candidate assets; paths are planned, not existing or registered. No automatic publication. Browser/device/visual tests remain pending.

Validation: PASS 21 avatar profile checks. App/closet syntax parsed; HTML IDs unique and closet references present. Not a browser run.

# 0.9.2 — Dicas contextuais

Dica no rail do tabuleiro: opt-in, toggles on/off, text and dashed targets, updates after render. Advice only: all actions remain explicit player actions through existing transitions and transactional save. No progression, art, reward, schema or dependency changes. The engine prioritizes ready scenes/orders, useful merges/retrieval, spawn/rest, then full-board recovery via spare merge or storage; discard remains manual and confirmed. Existing exact requirements are protected where possible. No automatic discard.

Verification in the available JS runtime (in-memory import adapter): PASS 263 hint checks; 83 guided actions. App syntax parsed, HTML IDs unique. Browser/touch, visual layout and human playtest remain unverified. Davi atlas remains blocked; gh-pages unchanged. Main-only development retained.

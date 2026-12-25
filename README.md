# SpanishTrainer v0.3.0

Vanilla HTML/CSS/JS, static JSON, localStorage, PWA. No runtime dependencies. Serve over HTTPS or localhost (not file://). Vercel project kampany remains connected to this repo. Production deployment requires review and merge to main.

## Scope
29 categories; 12,106 static bilingual learning items (2,062 individually assembled entries, including 133 romance entries; 10,044 materialized practice sentences from 256 manually authored scenarios). Sentence category: 4,032 entries; A1–C2, all three sentence types. Generated practice sentences are labeled as patterns, not independent lexical items; difficulty primarily refers to grammatical structure. Full independent linguistic proofreading is pending. Subtopic and content-source filters; recognized alternatives and shared-meaning answer index; balanced mixed practice. Dynamic numbers 0–9999 and dates are separate. No cross-device sync. Existing IDs and localStorage keys preserved; compact progress storage reads old schema. Offline after service worker install; closing all open tabs activates updates. JSON backup import replaces progress after confirmation.

## Run
Use any static HTTP server, e.g. python -m http.server 8000, then visit localhost:8000. No build. Test core with node tests/core.test.cjs.

## Verification
Before production: check all 28 category filters; all modes and combined filters; both directions; save/reload; export/import; generated tasks; due review; offline reload in browser after SW ready; update/cache behavior; desktop and mobile layouts; installability. Browser end-to-end testing and linguistic review pending. Keep campaign snapshot on backup/kampany.

## v0.1.1
Number answers in Spanish → Hungarian accept both digits and Hungarian number words (0–9999), including two/kettő/két variants. Existing saved results are unchanged. Cache version bumped; browser retest pending.

## v0.1.2
Spanish-inspired warm palette, semantic feedback, mobile touch targets, responsive navigation and keyboard hints. Enter submits native form; feedback focuses Next so a separate Enter advances. Choice 1–4, flashcard 1/2, native Tab and Space. Ignore repeated Enter and IME composition. Mobile and real browser focus tests pending.

## v0.2.0
Romance and compliments with masculine/feminine accepted variants, declarations, questions and exclamations. Six static content packs, offline cached. Counts verified by tests. Browser E2E and language proofreading pending; preview only. Source distribution: 2,062 individually assembled entries and 10,044 pattern-based practice entries, 12,106 total.

## v0.2.1
Numbers and quantities: sequential counting from zero up to the chosen endpoint; random generator retained; all 0–100 cardinal numbers available in the dictionary; ordinals, portions, units, fractions, percentages, arithmetic, statistics and advanced quantitative terminology. Numeric validation limited to cardinal-number entries, preserving lexical grading for quantity terms. Existing IDs retained. Browser verification pending.

## v0.2.2
30 categories; 12881 unique static learning items. Tools and everyday implements: 395 entries (365 new, 30 linked existing). Shared identifiers and progress; overlapping topics do not duplicate dictionary entries or mixed practice queue items. Knife, fork, spoon and broom reclassified A1. Advanced levels are pedagogical estimates, not official CEFR. Browser and linguistic verification pending.

## v0.3.0 – A1 foundation
30 topics, 13,297 unique static items, 416 new curated items (352 new sentences). A1: standalone word / phrase and all three sentence types with word-based or expression-based selection per topic. Explicit sentence bases; native phrase topics retain their own utterances and sentence topic retains sentences. No sentence types selected by default. Curated source default; experimental generated patterns optional. Sentence-only exercise modes require a sentence type. SRS/mistake modes retain access to all selected content when entered from review. Live count and coverage warning, disabled start for empty selection. Default session 50 tasks to cover all 30 topics when all selected. A1 content and filter logic tested; browser/mobile/offline verification and language proofreading pending. Not every vocabulary item has a dedicated sentence; curated examples establish foundation. Higher-level coverage not guaranteed for every combination.
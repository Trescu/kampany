# SpanishTrainer v0.1.2

Vanilla HTML/CSS/JS, static JSON, localStorage, PWA. No runtime dependencies. Serve over HTTPS or localhost (not file://). Vercel project kampany remains connected to this repo. Production deployment requires review and merge to main.

## Scope
28 categories; 512 static entries, including 72 sentences across all 18 level/type combinations. Dynamic numbers 0–9999 and dates. Starter content only; CEFR estimates and translations require linguistic review and expansion. No subtopic taxonomy yet. Full original 5320+ goal is not met. Alternate answers are supported by schema but not broadly authored yet. No cross-device sync. SRS per translation direction. Offline after service worker install; closing all open tabs activates updates. JSON backup import replaces progress after confirmation.

## Run
Use any static HTTP server, e.g. python -m http.server 8000, then visit localhost:8000. No build. Test core with node tests/core.test.cjs.

## Verification
Before production: check all 28 category filters; all modes and combined filters; both directions; save/reload; export/import; generated tasks; due review; offline reload in browser after SW ready; update/cache behavior; desktop and mobile layouts; installability. Browser end-to-end testing and linguistic review pending. Keep campaign snapshot on backup/kampany.

## v0.1.1
Number answers in Spanish → Hungarian accept both digits and Hungarian number words (0–9999), including two/kettő/két variants. Existing saved results are unchanged. Cache version bumped; browser retest pending.

## v0.1.2
Spanish-inspired warm palette, semantic feedback, mobile touch targets, responsive navigation and keyboard hints. Enter submits native form; feedback focuses Next so a separate Enter advances. Choice 1–4, flashcard 1/2, native Tab and Space. Ignore repeated Enter and IME composition. Mobile and real browser focus tests pending.
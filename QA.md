# V7 verification — 2026-12-06

- 33 frontend and 21 backend checks pass; app/worker syntax checks pass. New checks cover tentative classifications, crop bounds, empty alpha masks, explicit subject confirmation, per-image provenance, fixed model download destination and no credential forwarding.
- Browser actual inference on an uploaded water-bottle PNG: MobileNet returned water bottle (55% model score); U2NETP produced transparent cutout. Verified side-by-side original/result, preserved result after reload, confirmation gating, unknown specifications omission, and three rendered US assets. Viewed lifestyle material: extracted bottle composited directly onto city background with no white photo card.
- First model download took roughly 1–2 minutes in this environment. Inference is genuine browser execution; no Zhihu API requests were used for vision testing.
- Observed sticky product card overlapping new workbench; fixed by removing sticky placement and duplicate large preview when workbench is active. Screenshot confirmed separated panels and visible cutout.
- Browser session disconnected after successful asset inspection. Cancel/retry and mobile resizing were not manually verified this iteration. Full end-to-end downloaded ZIP bytes remain unverified; export structure covered by existing fixture checks.
- Current quality scope: limited ImageNet classifications and salient foreground extraction, not general multimodal product understanding or instance-specific detection. Multiple products require crop selection. Reflective/transparent/thin parts may need manual review. No claim of capacity/material/certification inferred from pixels.

# V6 verification — 2026-12-06

- 29 frontend checks and 19 fake-upstream backend checks pass; Worker syntax passes.
- New coverage: bounded signed source selection, tampered/expired receipt rejection before quota use, cited source IDs, replay API rejection, isolated case state, visual-only edits retaining fresh copy, per-image evidence snapshots.
- Live API validation: one actual Zhihu search and two actual cited briefs (US/JP) succeeded. Case file retains source excerpts and generated responses with explicitly labeled editorial revisions. No secret is in the case or client output.
- Browser on localhost: entered case from an existing reading-lamp project; source cards, citation links and three-part evidence trail displayed; reload retained the replay; six assets rendered; exit restored the original reading-lamp project. Desktop 1280 px had no horizontal overflow. One initial blank preview resolved on reload; no console error was captured, so no specific underlying defect was established.
- Export: executed exportAll against a reviewed replay fixture, independently opened ZIP with Python, checked CRCs, recorded-replay mode, recorded timestamp, and all six per-image source/insight entries. Fixture image bytes are placeholders; actual browser-downloaded archive bytes remain unverified.
- Earlier 390 px testing belongs to V4; V6 mobile layout not yet revalidated.
- Current limits: community content may be promotional; no source reliability/overseas preference validation, no live vision/image generation, no measured conversion uplift. Fluent human review remains necessary for live AI copy.

The sections below are historical verification records; the latest status above takes precedence.

# V4 verification — 2026-12-06

## Passed
- JavaScript syntax check and 19 logic checks. Three product categories generate supported plans for both markets and all three asset types.
- ZIP fixture decoded independently with Python zipfile; CRCs, JSON and multilingual text valid.
- Browser: bottle guided facts (including unknown omission), independent US/JP concepts, six generated images, scene differences, individual headline/style edit, quick scene/tone edits.
- Browser: editing one reviewed image reset only that image; five other images stayed reviewed. Batch review unlocked export and ZIP click showed the download-start notification.
- Saved browser project recovered between sessions with images and reviews.

## Limits
- Download-event instrumentation twice lost its connection. The notification alone does not verify that the browser saved the archive or PNG; actual downloaded bytes remain unverified.
- Full browser workflows for bag/lamp passed: confirmations, US/JP choices, six PNG renderings each (1080×1080 and 1080×1350).
- 390 px viewport passed: no horizontal overflow, Japanese market switching, rendered assets and project restoration after reload. No browser console errors captured.
- Production tab refreshed and visibly showed DEMO V4. Existing owner-only audience preserved.
- No live AI, vision, retrieval or image-generation API. No measured conversion uplift. Premade backgrounds and bottle photo; bag/lamp are illustrations.

# V5 verification
- 21 frontend logic tests, 12 backend tests with injected fake upstream; syntax checks.
- Mock tests cover missing key, identity/origin checks, quota fail-closed, request contract/timestamp, ignoring reasoning_content, invalid JSON, upstream errors, safe source links, payload size and rate limit.
- Browser local V5: existing project restored; connection check and Generate both report missing credentials clearly without changing materials.
- No actual Zhihu request or model-quality evaluation: user has not generated Access Secret. Non-streaming only.

## Hosted API compatibility — 2026-12-06

Live quota check identified unsupported fetch redirect:error in the hosting runtime. Changed to redirect:manual; non-2xx responses remain rejected and credentials are never forwarded to a redirect destination. Added a regression check. Real credential stays in ignored local environment and hosted secret storage.

## V5.1 live-writing repair — 2026-12-06

Observed live failure: Zhida returned product-search prose rather than JSON when creative instructions were in a separate system turn. Moving the complete writing task into the user turn yielded structured results. Sample versus merchant provenance is explicit. JSON fences/wrappers are supported; nonconforming answers stay advisory and cannot be adopted. Added basic English/Japanese script checks after observing mixed-language Japanese output; these are not a substitute for fluent human review.

16 backend checks and 23 frontend logic checks pass. Coverage includes no secret forwarding on redirects, advice fallback, language mismatch, fresh-draft confirmation, deep-copy adoption, and market-scoped invalidation. Editable drafts, quota display and collapsed source excerpts are implemented. No image-generation service was added.


## V8 image service integration
- Added reference-image OpenAI adapter, independent from Zhihu; 12 fake-provider tests cover auth, origin, explicit consent, bounded image input, prompt data, fixed upstream/model, duplicate submission, rate limits, redaction and failure without fallback. No real image key is configured; live generation, model permissions and visual fidelity are unverified.
- 39 frontend logic checks include legacy photo migration preserving facts/AI drafts, visual-only invalidation, manual-crop labeling and market brief payload. Existing 21 Zhihu/backend checks remain passing.
- Local browser: missing key disables image generation, check status reports missing configuration, setup modal opens. Existing template cards are clearly labeled.
- Legacy uploaded photos now have a processing entry point. Masks covering almost the entire input are rejected. Extraction quality on complex or reflective products still requires visual confirmation.

- Production V8 checked against the existing THERMOS promotional photo: legacy entry loaded the real image and retained 720 / 316 stainless steel / flip lid and MORI. Initial segmentation retained detached ad badges; added largest-component cleanup with a retain-all override. Cleanup regression passes; final visual check follows publication.


## Submission release
- Added `/demo`, a separately stored review project, plus a self-contained HTML download. Root project storage remains unchanged. Main workflow uses template composition; unavailable live image UI is omitted.
- Review mode rejects model API requests and supports session memory if IndexedDB is unavailable. Product and audience snapshots are fixed for reproducible replay; visual/text editing and review remain available.
- Local browser completed product → reference → JP copy → six PNG compositions. Verified recorded labels, explicit template labels, details modal, six asset records, batch review gating and export initiation toast. Actual browser-downloaded ZIP was not found in the standard Downloads folder, so byte-level validation uses the independent ZIP fixture and release archive checks instead.
- Submission materials contain no invented team identity, effect metrics or completed market validation claims.

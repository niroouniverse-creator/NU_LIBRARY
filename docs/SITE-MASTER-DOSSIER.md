# N.U Library — Unified Site Master Dossier

**Canonical product:** N.U Library  
**Canonical repository/runtime:** https://github.com/niroouniverse-creator/NU_LIBRARY  
**Canonical visitor URL:** https://niroouniverse-creator.github.io/NU_LIBRARY/  
**Status:** UNIFIED RUNTIME COMMITTED; Pages deployment pending; live acceptance pending  
**Last updated:** 2026-12-25

## Non-negotiable product rule
One website. One public profile/entry. One visitor journey. One navigation, search, translation engine, preferences, offline shell, accessibility layer, reader and JavaScript runtime. “N.U Discovery Atlas” and “Public Bulletins” are content destinations inside this site, never separate sites or parallel page experiences.

## Visitor journey
1. Enter at the root library, invited by “Discover the world of Niroo.”
2. Walk into the physical library and browse the book collection.
3. Discover the N.U Discovery Atlas as a featured map, linked to its canonical Medium publication.
4. Continue through featured notices, announcements, public works, nine public boards, policies, guides and public standards within the same root page.
5. Open bulletin Markdown documents in the same in-page reading dialog; external books and works remain at their canonical publishers.
6. Use the same language selector, reading preferences, accessibility controls and personal shelf throughout.

## Single runtime / repository boundaries
- NU_LIBRARY/index.html: only visitor-facing HTML application shell.
- NU_LIBRARY/assets/js/app.js: only application runtime; library and public-network functions live together here.
- NU_LIBRARY/assets/js/translation.js: one existing translation engine; no second bulletin translator.
- NU_LIBRARY/assets/js/experience.js: one existing preference/accessibility runtime.
- NU_LIBRARY/assets/css/: one design system; network sections use scoped styles in library.css.
- NU_LIBRARY/data/sources.json: allowlisted public-source configuration.
- NU-PUBLIC-BULLETINS/index.json, Markdown boards/banners/policies/guides and approved media: content only, fetched read-only by the root runtime. No independent HTML/CSS/JS website.
- N.U-Public-Index and N.U-Protocol-Registry: read-only canonical public catalogues/standards, presented in the same root UI.
- Private operational archive: remains private; never fetched by public runtime.

## Content integration
- Atlas: https://medium.com/@Black.Fox.writes/niroo-univere-n-u-99081528028d; featured in root page, never scraped or mirrored.
- Bulletin data: https://raw.githubusercontent.com/niroouniverse-creator/NU-PUBLIC-BULLETINS/main/index.json; renders featured notices, announcements, boards, policies and guides.
- Public works: official N.U-Public-Index.
- Protocols: official N.U-Protocol-Registry.
- Do not expose GitHub source-code navigation to visitors. Document reading links stay within the site's reader; canonical source attribution may be available unobtrusively where appropriate.
- Never invent products or public works. No private/unpublished/NUGS data.

## Runtime, privacy and offline
- Runtime reads current allowlisted public indexes on visit; new approved content becomes visible without copying records into a parallel local catalogue.
- Public Markdown is held in memory for the active session only. Do not persist article bodies, translated page content, search history, reading history or arbitrary documents.
- Service worker caches only the application shell, locale dictionaries and required static runtime assets. User preferences only are stored locally as specified by the privacy dossier.
- Offline access to previously opened remote publications is not guaranteed unless the publisher itself provides an offline file or an explicitly approved local download.

## Accessibility and localization
- English is default; supported locales: English, Chinese, Hindi, Spanish, Russian, Portuguese, Korean, French, Japanese, Persian and Arabic.
- The same locale selector and automatic translation consent/runtime apply to all root sections and dynamically opened documents.
- Persian/Arabic use RTL; other locales LTR. Translation must not alter navigation structure or cause layout overflow.
- The existing reading preferences and speech controls remain global to the root site.

## Refresh and maintenance
- Public indexes are fetched live with cache:no-cache; content updates at source are reflected on subsequent visits. No duplicate data mirror or scheduled rebuild is needed for routine content updates.
- A 15-day maintenance audit must inspect source health, Pages deployment, runtime assets, dead links, translation and accessibility regressions, privacy boundaries, and duplicate HTML/runtime files. Apply only evidence-backed minimal fixes, document each commit and never publish private data.
- Do not report the site as automatically maintained until the scheduled audit is actually created and verified.

## Explicit removal / consolidation ledger
- Retire the separate NU-PUBLIC-BULLETINS/index.html, assets/site.css and assets/site.js after the unified root implementation is committed. Preserve index.json, Markdown content, approved media, schemas, README, AGENTS, CHANGELOG and policies as the source-of-truth content repository.
- Replace NU_LIBRARY/bulletins/index.html with a minimal permanent redirect to ../#public-network; no second shell or runtime. Remove obsolete bulletin-only assets if not referenced by canonical root.
- Remove old bulletin shell assets from the service-worker precache. Bump cache version to invalidate stale cached page shells.
- Keep Git history as audit history; do not force-push or rewrite repository history.

## Validation gates
- [ ] Root Pages deployment succeeded for the exact commit.
- [ ] One root page renders collection, Atlas, notices, boards, public works and protocols.
- [ ] Clicking every bulletin document opens the shared reader, not another site.
- [ ] /bulletins/ redirects to the root network section.
- [ ] No second public index.html, stylesheet or JavaScript app remains in the bulletin data repository.
- [ ] Search, all 11 locales, RTL/LTR, speech, keyboard, screen reader and mobile layouts tested.
- [ ] Service worker contains only root app assets; no bulletin shell assets or remote article-body persistence.
- [ ] Private source audit passes; no internal routes, credentials or private content.
- [ ] Performance and human owner acceptance recorded separately.

## Rollback
Use Git revert of the exact integration commit if runtime smoke tests fail. Restore removed HTML/CSS/JS only from the repository's normal Git history and only as a temporary rollback; never restore a second live visitor experience. Do not force-push.


## Executed change record — 2026-12-25
- NU_LIBRARY unified site implementation commit: 43597da306d159a475595d9a2d82d7d2910f478a (root page sections, shared runtime, scoped visual system, service-worker shell, architecture and dossier).
- Shared reader and protocol/document routing commit: 17e6efa987b37c0ccc4e2df8de61fcd4151be7cf.
- Removed bulletin records from the book catalogue to prevent double listings: 2787b57737ebf3617ac117f2c57497725c160d10.
- Reduced startup network load by fetching bulletin Markdown on demand: a580569f2848745cea4ca33b26f4094a957f607d. The index files and announcement board are fetched at startup; other public documents load only when opened and remain in session memory.
- Compatibility route commit: 5395171d7449fce2866cf3282f79322f9c068c36; /bulletins/ redirects to the root public-network section.
- NU-PUBLIC-BULLETINS content-only conversion: README commit a97343923001b732a13ec7f95dae1433b6bbbd9d; CHANGELOG commit 67ece856414a78f35879a40e875017f8666fb13c; removed index.html (e9d4c730d8937865fba324543d62218e3e432bd7), assets/site.css (55917671e7ba420fdbc533188ce869ad2b81177f) and assets/site.js (d02d9c7ee7b8a945a2df37d00ea6592ab67235c7). Markdown, index.json, schemas, policies and media remain.
- JavaScript syntax validation passed using the JavaScript parser. This is not a browser or functional test.
- GitHub Actions run 51706611680 targets the latest commit a580569f2848745cea4ca33b26f4094a957f607d and was pending at last read. Deployment is not yet verified.
- Automated 15-day maintenance already existed as N.U Repository Watch and was updated rather than duplicated. It now includes explicit single-site, data-only bulletin repository and duplicate-runtime checks. Automation ID: 6b2da84dd0d081919c032ce2a808bf00; active; Europe/Berlin; next scheduled run returned as 2026-12-25 08:00 local.
- NOT TESTED: browser visual QA, all 11 locale layouts, screen-reader/keyboard behavior, reader routes, mobile performance, live Pages deployment and human acceptance.


---

## Consolidated reference: Content policy

# Content and rights policy

Preserve original title, source URL, language, attribution, and recorded review state. Public index listing does not imply Canon status, blanket endorsement, ownership transfer, reproduction rights, or adaptation permission. Link to original sources unless an authorized local edition is explicitly supplied. Do not scrape or mirror external pages. DOCX/PDF downloads require verified rights, reviewed edition, and stable metadata. UI translation does not mean a book translation exists. Keep independent classifications intact. No unapproved drafts, internal notes, private character files, archive records, or management data belong in the public catalog.



---

## Consolidated reference: Deployment

# Deployment and QA

GitHub Pages is configured for the `main` branch at the repository root.

Expected project URL: https://niroouniverse-creator.github.io/NU_LIBRARY/ . A repository Pages flag or a successful build alone is not proof of a completed deployment; verify the latest deployment job and open the live URL after it finishes.

The entry screen uses the single invitation “جهان نیرو را کشف کن.” The public collection remains below it and retains the book-spine display, detail view, canonical-source links, search, filters and local shelf. The interface includes 11 curated locales.

Automatic translation covers dynamic public text and the public-notices reader. It is opt-in because page text is sent to Google Translate. Selected language and translated strings are stored locally. IndexedDB caches previously fetched public text/JSON resources; the service worker caches the local application shell.

Offline scope is deliberately bounded: the app shell, public indexes/notices already retrieved and translations already generated can be reused offline. Full works that remain hosted by external publishers are not copied into this site and are not guaranteed to be available offline.

Release QA must cover desktop/mobile layout, keyboard and screen-reader access, reduced motion, locale switching and Persian/Arabic RTL, automatic translation provider availability, IndexedDB quota/failure handling, offline cold/warm starts, graceful public-index failure, search/filter/shelf interactions, canonical source links, console errors, service-worker updates, Core Web Vitals and transfer sizes. Record the exact tested commit and browser versions. Do not mark performance or human visual review complete without evidence.



---

## Consolidated reference: Security

# Security boundaries

No tokens, credentials, private API endpoints or secrets belong in client files. Only URLs explicitly listed in `data/sources.json` may be fetched. Do not add unpublished, restricted or private sources to public runtime configuration.

The personal shelf is stored in the visitor's browser and is not synchronized to an account or server. Treat remote JSON as untrusted; escape content before rendering. External links use `noopener`. The service worker caches only the public application shell and its locale files.

Public pages and documentation must not disclose internal repository routes, operational records, credentials, or unpublished content.


## Local storage and retention boundary — 2026-12-25
- Allowed persistent browser data: static app-shell assets, approved calibration/runtime configuration, and explicit user preferences (language, appearance and accessibility settings; a personal shelf only as an explicit preference).
- Forbidden persistent data: fetched article/document bodies, translated page text, search/reading history, form content, credentials, private material or arbitrary uploaded documents.
- Translation output is transient; do not write it to IndexedDB or localStorage. Consent and language selection are preferences.
- This is not cloud storage and provides no account synchronization.



---

## Consolidated reference: Translation and offline behavior

# Translation, Local Preferences and Offline Shell

## Language
- Curated interface dictionaries remain authoritative for English, Chinese, Hindi, Spanish, Russian, Portuguese, Korean, French, Japanese, Persian and Arabic.
- Persian and Arabic use RTL; other supported languages use LTR.
- Language selection is a visitor preference.

## Runtime translation
- Consent-based fallback only for uncovered public text; never override curated interface strings.
- Explain which external provider receives page text before enabling translation.
- Translation output is transient and is not persisted in IndexedDB or localStorage.
- Translation must not alter page structure, responsive geometry, navigation order or control availability.

## Offline and storage boundary
- Service worker caches the static application shell and essential public runtime assets only.
- Do not persist article bodies, translated documents, search/reading history, form values or arbitrary user files.
- Persist only explicit preferences and approved calibration configuration. External publisher works remain at their canonical host and are not promised offline.
- This is not cloud storage; no account or server sync is provided.

## Accessibility
- Native controls, keyboard focus, reduced motion, forced colors, scalable text, contrast, brightness, saturation, reading spacing, focus frame and speech synthesis are required.
- Speech synthesis is user-initiated and depends on browser/OS voices; no autoplay.



## Latest execution addendum — 2026-12-25
- Locale navigation labels were updated in all 11 dictionaries to describe one unified N.U exploration journey; no second Public Notices navigation entry remains.
- Removed obsolete bulletin-only runtime assets from NU_LIBRARY/bulletins/assets: site.css, site.js and translation.css. Exact prior contents are archived in private NU-OUTPUTS project 05_SUPERSEDED-VERSIONS.txt (archive commit a42077946bc65e582db67a5d29b8aec3e980f779).
- NU-PUBLIC-BULLETINS recursive tree audit returned no HTML, CSS or JavaScript files after retiring its separate site shell.
- NU_LIBRARY retains only the canonical root index.html plus a minimal /bulletins/ compatibility redirect; all application CSS/JS are in the canonical assets directories.
- The current GitHub Pages run after locale updates was queued at last check (run 51706872901). The latest asset-removal commits also require a subsequent deployment run check.

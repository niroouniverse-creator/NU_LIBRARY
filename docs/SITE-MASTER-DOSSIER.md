# N.U Library — Unified Site Master Dossier

**Canonical product:** N.U Library  
**Canonical repository/runtime:** https://github.com/niroouniverse-creator/NU_LIBRARY  
**Canonical visitor URL:** https://niroouniverse-creator.github.io/NU_LIBRARY/  
**Status:** IMPLEMENTATION COMMITTED; deployment and live acceptance pending  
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

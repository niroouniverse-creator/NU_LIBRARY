# N.U Public Access Architecture

**Status:** Current repository documentation  
**N.U central account:** niroouniverse-creator  
**Canonical runtime repository:** niroouniverse-creator/NU_LIBRARY  
**Public entry point:** https://niroouniverse-creator.github.io/NU_LIBRARY/

## 1. Canonical relationship

The N.U public access chain has three linked layers:

| Layer | Canonical resource | Responsibility |
|---|---|---|
| N.U central organization/account | [niroouniverse-creator](https://github.com/niroouniverse-creator) | Central N.U-owned GitHub account and repository owner |
| Website source and runtime | [NU_LIBRARY](https://github.com/niroouniverse-creator/NU_LIBRARY) | The single canonical public website implementation and GitHub Pages source |
| Published website | [N.U Library](https://niroouniverse-creator.github.io/NU_LIBRARY/) | The public visitor experience |

The project is referred to as the **N.U organization** in its own operating language. Repository ownership and project identity are represented by the central N.U account above.

## 2. What NU_LIBRARY owns

The inspected main branch contains one primary website entry point, `index.html`, with shared runtime assets:

- `assets/css/` — shared visual system, responsive layout, and reading-preferences styles.
- `assets/js/app.js` — primary application bootstrap, catalogue, public-network reader, navigation, and primary locale selection.
- `assets/js/app.js` — the single application runtime, including reading preferences (appearance, text, focus, speech) and the main locale selector.
- `locales/` — local language dictionaries used by the main application.
- `data/` — source and catalogue configuration.
- `manifest.webmanifest` and `sw.js` — installability metadata and the site's service worker.
- `assets/media/` — shared interface media.

The former `assets/js/translation.js` and `assets/css/translation.css` were removed because the script installed a second language-selection/translation path alongside the locale loader in `app.js`. The app's local dictionary loader is now the sole owner of the primary language selector. Remote automatic translation is not part of the active site runtime.

The website page loads one JavaScript application file: `assets/js/app.js`. The separate `sw.js` is the browser-required service worker, not a second page application. Do not create another app bootstrap, competing locale selector, translation engine, HTML shell, or service worker.

## 3. Content-source boundary

The website runtime reads public materials from approved indexes and source repositories. The current `assets/js/app.js` explicitly references these public sources:

- [NU-PUBLIC-BULLETINS](https://github.com/niroouniverse-creator/NU-PUBLIC-BULLETINS) — public bulletin index, featured notices, boards and related public documents.
- [N.U-Public-Index](https://github.com/niroouniverse-creator/N.U-Public-Index) — public works index.
- [N.U-Protocol-Registry](https://github.com/niroouniverse-creator/N.U-Protocol-Registry) — public protocol/standard index.

These are content-source dependencies, not alternative visitor-facing websites. Their records and documents are rendered within the NU_LIBRARY experience.

The inspected `NU-PUBLIC-BULLETINS` tree contains Markdown, JSON and repository guidance files; no HTML entry point or JavaScript runtime was found. Its README explicitly defines it as a content-only source. Keep all website-specific executable code and markup in NU_LIBRARY.

## 4. Routing and visitor experience

- The canonical public entrance is the root URL of N.U Library.
- The main collection and public-network sections are part of the same page.
- Public source documents are opened through the shared library reader where supported.
- Original public works can retain links to their original publisher/source.
- The nested `bulletins/index.html` currently acts only as a redirect to the main library's `#public-network` section; it is not a second application or independent site.

## 5. Maintenance rules

1. Keep NU_LIBRARY as the single canonical public website runtime.
2. Keep bulletins, public indexes, protocols, and other source repositories content-focused unless an explicit architecture decision changes their role.
3. Put shared interface, routing, accessibility, localization, and runtime fixes in NU_LIBRARY—not in a content repository.
4. Keep one primary locale selector and one primary localization path. Feature modules may provide their own UI only through the shared locale contract; they must not install competing language listeners or translation engines.
5. Do not duplicate HTML shells, CSS frameworks, JavaScript application entry points, translation engines, or service workers across source repositories.
6. Before removing a file, verify whether it is an entry point, a redirect, a source document, or a runtime dependency. Do not delete the bulletin redirect merely because it has an .html extension.
7. When adding a new public source, register it through the approved index/configuration path and render it through the existing library experience.
8. Keep this document synchronized when canonical ownership, source repositories, deployment, or routing changes.

## 6. NUGS collaboration boundary

NUGS is a separate N.U game/runtime workstream. Its architecture and language-engine work are useful references for review, but its application code, game assets, and runtime must not be copied into NU_LIBRARY or mixed into the public library repository.

NUGS technical consultation, if approved, is routed through the private N.U Master Gateway. No internal handoff or project work package is published from this repository.

## 7. Verification snapshot

The following facts were checked against GitHub on 2026-12-25:

- Repository: `niroouniverse-creator/NU_LIBRARY`.
- Default branch: `main`; repository visibility: public.
- GitHub Pages capability: enabled on the repository (`has_pages: true`).
- Root website entry: `index.html`.
- The public site runtime references were inspected in `assets/js/app.js`.
- `NU-PUBLIC-BULLETINS` contains no `.js` or `.html` files in its inspected recursive tree; its README declares it content-only.
- The former duplicate translation script and stylesheet were removed from NU_LIBRARY, and their references were removed from `index.html`.
- `bulletins/index.html` remains a redirect to the canonical library public-network section.

The public URL is recorded as the canonical published address. A live browser fetch was not available during this documentation pass, so this document does not claim an independent live-render or deployment-health test. Browser QA of language switching and the reading-preferences panel remains outstanding.

---
**Boundary statement:** One N.U public doorway. One canonical website runtime. Content repositories supply approved material; they do not compete with the library.

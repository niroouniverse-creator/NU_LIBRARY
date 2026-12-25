# N.U Public Access Architecture

**Status:** Current repository documentation  
**Canonical runtime repository:** niroouniverse-creator/NU_LIBRARY  
**Public entry point:** https://niroouniverse-creator.github.io/NU_LIBRARY/

## 1. Canonical relationship

The N.U public access chain has three linked layers:

| Layer | Canonical resource | Responsibility |
|---|---|---|
| Central account | [niroouniverse-creator](https://github.com/niroouniverse-creator) | GitHub account/owner used to maintain the N.U public repositories |
| Website source and runtime | [NU_LIBRARY](https://github.com/niroouniverse-creator/NU_LIBRARY) | The single canonical public website implementation and GitHub Pages source |
| Published website | [N.U Library](https://niroouniverse-creator.github.io/NU_LIBRARY/) | The public visitor experience |

The project is referred to as the **N.U organization** in its own operating language. GitHub's repository API currently reports niroouniverse-creator as account type User, not Organization. This is a technical account classification only; it does not redefine N.U's project identity.

## 2. What NU_LIBRARY owns

The inspected main branch contains one primary website entry point, index.html, with shared runtime assets:

- assets/css/ — shared visual system, responsive layout, translation and experience styles.
- assets/js/app.js — primary application behavior and public-network integration.
- assets/js/translation.js and assets/js/experience.js — shared localization and visitor-experience behavior.
- locales/ — language dictionaries.
- data/ — source and catalogue configuration.
- manifest.webmanifest and sw.js — installability metadata and the site's service worker.
- assets/media/ — shared interface media.

These paths belong to the single library runtime. Do not create a second website shell, competing navigation, duplicate translation engine, or parallel service worker in a content-source repository.

## 3. Content-source boundary

The website runtime reads public materials from approved indexes and source repositories. The current assets/js/app.js explicitly references these public sources:

- NU-PUBLIC-BULLETINS — public bulletin index, featured notices, boards and related public documents.
- N.U-Public-Index — public works index.
- N.U-Protocol-Registry — public protocol/standard index.

These are content-source dependencies, not alternative visitor-facing websites. Their records and documents are rendered within the NU_LIBRARY experience. Preserve the separation between runtime code and source content.

The current implementation also links the N.U Discovery Atlas to its published Medium article. This is a linked external reference, not a second NU_LIBRARY runtime.

## 4. Routing and visitor experience

- The canonical public entrance is the root URL of N.U Library.
- The main collection and public-network sections are part of the same page.
- Public source documents are opened through the shared library reader where supported.
- Original public works can retain links to their original publisher/source.
- The nested bulletins/index.html currently acts only as a redirect to the main library's #public-network section; it is not a second application or independent site.

## 5. Maintenance rules

1. Keep NU_LIBRARY as the single canonical public website runtime.
2. Keep bulletins, public indexes, protocols, and other source repositories content-focused unless an explicit architecture decision changes their role.
3. Put shared interface, routing, accessibility, localization, and runtime fixes in NU_LIBRARY—not in a content repository.
4. Do not duplicate HTML shells, CSS frameworks, JavaScript application entry points, translation engines, or service workers across source repositories.
5. Before removing a file, verify whether it is an entry point, a redirect, a source document, or a runtime dependency. Do not delete the bulletin redirect merely because it has an .html extension.
6. When adding a new public source, register it through the approved index/configuration path and render it through the existing library experience.
7. Keep this document synchronized when canonical ownership, source repositories, deployment, or routing changes.

## 6. Verification snapshot

The following facts were checked against the GitHub repository on 2026-12-25:

- Repository: niroouniverse-creator/NU_LIBRARY.
- Default branch: main.
- Repository visibility: public.
- GitHub Pages capability: enabled on the repository (has_pages: true).
- Root website entry: index.html.
- Runtime files and source references: inspected in assets/js/app.js.
- bulletins/index.html: a redirect to the canonical library public-network section.

The public URL is recorded as the canonical published address. A live browser fetch was not available during this documentation pass, so this document does not claim an independent live-render or deployment-health test.

---
**Boundary statement:** One N.U public doorway. One canonical website runtime. Content repositories supply approved material; they do not compete with the library.

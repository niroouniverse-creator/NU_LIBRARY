# N.U Glass Library — Project Dossier

**Project ID:** NU-GLASS-LIBRARY-001  
**Repository:** https://github.com/niroouniverse-creator/NU_LIBRARY  
**Product:** N.U · The Glass Library  
**State:** Initial implementation committed; staged development and validation ongoing  
**Visibility:** Public technical project; public content only

## Purpose
A lightweight, responsive, English-first public reading space for Niroo Universe. Visual metaphor: translucent shelves, luminous glass books, warm copper/bronze light, quiet corridors, and an immersive reading atmosphere rather than a dashboard or storefront.

## Approved experience
Browse public works; search/filter by recorded review state; open canonical source; save a personal list locally; desktop/mobile; interface languages English, Chinese, Hindi, Spanish, Russian, Portuguese, Korean, French, Japanese, Persian, Arabic. English default; Persian/Arabic RTL. Later: immersive reader, smooth page turning, bookmarks, authorized Word/PDF downloads, offline personal books.

## Engineering constraints
1. Separate HTML shell, CSS, JS, JSON, locales, docs.
2. Do not insert content or HTML from other repositories into site files.
3. Read only whitelisted public JSON indexes.
4. Never fetch private repos, archive material, internal analysis, or credentials.
5. Keep NUGS/game content outside this project.
6. Do not mirror/scrape Medium; link to original sources.
7. No downloads without rights and publication approval.
8. Preserve source review labels; public listing is not Canon or blanket rights clearance.
9. No account/server sync initially; shelf stays in browser storage.
10. Keep the application lightweight.

## Public network integration

The existing public-facing gateway from NU-PUBLIC-BULLETINS is available under `bulletins/`. Its HTML, CSS, and JavaScript are separated into `bulletins/index.html` and `bulletins/assets/`. The gateway reads its live index and public Markdown records from the canonical NU-PUBLIC-BULLETINS raw URLs; the source repository remains canonical and is not deleted. The main library catalog also reads the public bulletin index and exposes its public record links. This is read-only browser consumption: it does not write back to source repositories.

## Initial implementation boundary
Implemented: visual landing page, public-index adapter, title search, review-status filters, local personal shelf, responsive layouts, locale foundations, RTL direction, shell caching.
Not yet implemented: full-screen reader, smooth page turning, TOC, progress/bookmarks, DOCX/PDF viewer, authorized downloads, IndexedDB, complete translation coverage, verified production deployment.

## Roadmap
- Stage 1 Foundation: repo separation, static shell, design system, public source adapter.
- Stage 2 Discovery: richer metadata, filters, categories, attribution and status presentation.
- Stage 3 Reading room: accessible reader, page navigation, touch/wheel, keyboard and reduced-motion support.
- Stage 4 Editions: approved text editions and rights-cleared DOCX/PDF.
- Stage 5 Personal library: IndexedDB, bookmarks, progress, imports and selective offline availability.
- Stage 6 Localization: complete UI translations and language-aware catalog presentation.
- Stage 7 Release QA: security, accessibility, mobile, offline and Pages verification.

## Sources and governance
Public index: https://github.com/niroouniverse-creator/N.U-Public-Index  
Public bulletins: https://github.com/niroouniverse-creator/NU-PUBLIC-BULLETINS  
Public protocols: https://github.com/niroouniverse-creator/N.U-Protocol-Registry  
Private production/review: NU-OUTPUTS (not referenced by public runtime). Private archive: NU-INGEST-ARCHIVE (not referenced by public runtime).

This dossier records product intent and engineering boundaries. It does not declare Canon, rights clearance, or human publication approval.

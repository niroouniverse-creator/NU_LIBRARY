# N.U Library — Project Dossier

**Project ID:** NU-GLASS-LIBRARY-001  
**Repository:** https://github.com/niroouniverse-creator/NU_LIBRARY  
**Product:** N.U Library (temporary working name; final name not approved)  
**State:** Foundation committed; physical-library experience reset; localization and calibration pending  
**Visibility:** Public technical project; public content only

## Purpose
A lightweight, multilingual public entrance to Niroo Universe works. The intended experience is a welcoming, navigable physical library: an entrance threshold, corridors and aisles, visible shelf rows, recognizable physical books, and a clear path from choosing a book to reading it. The current landing-page/cards implementation does not yet deliver this experience. The visual redesign is a target, not a completed or approved implementation.

## Target experience (revised; implementation pending)
Browse approved public works; search/filter by recorded review state; open canonical source; save a personal list locally; desktop/mobile; interface languages English, Chinese, Hindi, Spanish, Russian, Portuguese, Korean, French, Japanese, Persian, Arabic. English default; Persian/Arabic RTL. Later: immersive reader, accessible page navigation, bookmarks, authorized Word/PDF downloads, offline personal books.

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
10. Keep the application lightweight; avoid unnecessary runtime engines, dependencies, rendering layers and duplicate infrastructure.
11. Keep internal operational records, team routing and private repository references out of the public website.

## Public network integration
The existing public-facing gateway from NU-PUBLIC-BULLETINS is available under bulletins/. Its HTML, CSS, and JavaScript are separated into bulletins/index.html and bulletins/assets/. The gateway reads its live index and public Markdown records from canonical NU-PUBLIC-BULLETINS raw URLs; the source repository remains canonical. The main library catalog also reads the public bulletin index and exposes its public record links. This is read-only browser consumption: it does not write back to source repositories.

## Initial implementation boundary
Implemented: landing page, public-index adapter, title search, review-status filters, local personal shelf, responsive layouts, partial locale foundations, RTL direction, shell caching.
Not yet implemented or fully validated: physical corridor/shelf/book experience, full-screen reader, smooth page turning, TOC, progress/bookmarks, DOCX/PDF viewer, authorized downloads, IndexedDB, complete translation coverage, verified production deployment, calibrated performance.

## Localization acceptance
All 11 locale files must have complete key parity; all visible labels, accessibility text, loading/error/empty states, filters, search and reader controls must translate. Language changes must update document language and direction, support Persian/Arabic RTL and mixed-direction text, and persist after reload. File existence alone is not translation completeness.

## Performance and release gates
Use the existing NUGS calibration tool if supplied and accepted. Calibration must run outside the visitor runtime. Do not add a competing engine or visitor-side telemetry. Record baseline and post-change metrics against exact commit SHAs. Release requires verified browser review, accessibility, localization, responsive and performance checks, and explicit owner approval.

## Sources and governance
Public index: https://github.com/niroouniverse-creator/N.U-Public-Index  
Public bulletins: https://github.com/niroouniverse-creator/NU-PUBLIC-BULLETINS  
Public protocols: https://github.com/niroouniverse-creator/N.U-Protocol-Registry  
Private production/review and operational dossier are not referenced by the public runtime. Private archive is not referenced by the public runtime.

This dossier records public product scope and engineering boundaries. It does not declare Canon, rights clearance, or human publication approval.

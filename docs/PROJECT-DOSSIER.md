# N.U Library — Project Dossier

**Project ID:** NU-GLASS-LIBRARY-001  
**Repository:** https://github.com/niroouniverse-creator/NU_LIBRARY  
**Product name:** N.U Library (temporary working name; final name not approved)  
**Implementation state:** Spatial library experience and complete interface dictionaries committed; release validation in progress  
**Visibility:** Public product; public works and approved metadata only

## Purpose
A lightweight, multilingual public entrance to Niroo Universe works. The interface is designed around a physical-library metaphor: a visible entrance threshold, a warm-lit corridor, shelf rows, selectable physical book spines, and a clear route from discovery to the original public reading source.

## Implemented in the current source
- Spatial entrance composition with corridor perspective, side shelving, floor depth and entrance frame.
- Physical-book presentation on a shelf wall; selectable books open a close-up book detail view.
- Canonical source links remain the reading destination; manuscripts are not copied or mirrored into this site.
- Search, review-status filters, local personal shelf and responsive layouts.
- Complete 54-key interface dictionaries for all 11 supported locales: en, zh, hi, es, ru, pt, ko, fr, ja, fa, ar.
- Locale persistence, document language and RTL direction for Persian and Arabic.
- Updated service-worker cache version and offline shell list for all locale files.
- Existing public index allowlist and bulletin gateway remain the only public data integrations.

## Not yet accepted as final
- Live browser review across desktop, mobile, all locales and RTL/LTR.
- Accessibility review with keyboard, screen reader and reduced-motion checks.
- Independent performance calibration (Core Web Vitals, network weight, long tasks and repeatable mobile/desktop runs).
- Verification that the current Pages deployment is serving the new commit.
- Owner's final visual review and approval.

## Engineering and privacy constraints
1. Keep HTML, CSS, JavaScript, JSON, locales and documentation separated in this repository.
2. Read only explicitly configured public indexes.
3. Do not fetch private repositories, internal archives, private analysis or credentials from the public runtime.
4. Exclude unpublished, restricted, private, or unrelated content from this public project.
5. Do not mirror or scrape external publishing platforms; link to canonical public sources.
6. Do not provide downloads without rights and publication approval.
7. Preserve source review labels; appearing in the catalogue is not Canon or blanket rights clearance.
8. Keep the personal shelf in local browser storage; no account or server sync is implied.
9. Prefer native HTML/CSS and the existing JavaScript; no added runtime dependency or 3D engine.
10. Keep operational records, team routing, private repository links and internal coordination out of public pages.

## Public data sources
- Public works index: https://github.com/niroouniverse-creator/N.U-Public-Index
- Public notices: https://github.com/niroouniverse-creator/NU-PUBLIC-BULLETINS

These sources are consumed read-only through the public allowlist. Their repositories remain canonical.

This dossier describes implementation scope and outstanding release gates. It does not declare Canon, rights clearance, final brand approval or completed human acceptance.


## Product requirements — 2026-12-25
- Public destination: an N.U entrance to discover public works, reading and approved products/resources. Public catalogue records must come from the official public index and bulletin index; never fabricate works or products.
- Repository/source-code links are not visitor navigation destinations. Visitors should encounter published works, notices, products and approved resources.
- No cloud account or server-side personal library. Show a visible notice that essential app files and explicit preferences use this device's browser.
- Persist only essential static app-shell assets, approved calibration/runtime configuration, and explicit visitor preferences. Do not persist fetched article bodies, translated page text, search/reading history, form content or arbitrary documents.
- Personalization: day/night and content atmosphere presets, text scale, contrast, brightness, saturation, reading spacing, and speech synthesis controls.
- Speech is user-initiated and depends on browser/OS voices; no autoplay or unsupported claims about therapeutic frequencies.
- Dark Apple is a content-specific ink-blue atmosphere with restrained saturation and readable text contrast.
- Runtime translation is an opt-in fallback only for uncovered public text; curated dictionaries remain authoritative and page geometry/navigation must not change.
- Accessibility includes keyboard operation, visible focus, screen-reader status, reduced-motion, forced-colors, scalable text and speech synthesis where supported.
- Source-code, repository structure, private operations and internal archives must never be exposed in the visitor experience.


## Correction — public content sources and duplicate-experience prevention — 2026-12-25
- User explicitly supplied the Black Fox writes Medium N.U directory and the existing public bulletin page as required public content inputs. Previous implementation failed to surface the Medium directory as a primary discovery entry and retained two separate visitor page experiences. This is a requirements miss.
- Decision: root `NU_LIBRARY/` is the only public website and homepage. The physical library remains the visual/reading experience; the richer public-network content (featured notices, announcements, boards, approved references and guides) is integrated as sections within that same page.
- Bulletin repository remains a data source, not a second site. `/bulletins/` becomes a compatibility redirect only after root integration is validated.
- Medium N.U directory is pinned as the featured Discovery Atlas, with its original link. It is not scraped or copied; linked publications continue to resolve to their canonical sources.
- No parallel app shells, duplicate preference systems, duplicate translation engines, extra repositories, or data mirrors are permitted.
- Acceptance gate: a visitor must be able to enter once, discover the Atlas, browse books and network notices, and open public documents within one consistent navigation and reader experience. The compatibility route must not expose a second homepage.

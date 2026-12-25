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

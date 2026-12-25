# N.U Library × NUGS — Collaboration Handoff

**Handoff ID:** NU-LIB-NUGS-HANDOFF-001  
**Date:** 2026-12-25  
**Requesting workstream:** N.U Library / public web experience  
**Reviewing workstream:** NUGS / runtime architecture  
**Canonical library repository:** https://github.com/niroouniverse-creator/NU_LIBRARY  
**Canonical library site:** https://niroouniverse-creator.github.io/NU_LIBRARY/  
**Content source under review:** https://github.com/niroouniverse-creator/NU-PUBLIC-BULLETINS  
**NUGS repository:** https://github.com/mobinabinshun-beep/NUGS

## 1. Purpose

This is a handoff copy of the N.U Library website architecture and the concrete issue found during its JavaScript review. The NUGS team is invited to review the localization/runtime boundary and recommend a clean shared-engine contract.

This handoff is a request for technical assistance, not a transfer of ownership or permission to merge the two repositories.

## 2. Current N.U Library structure

N.U Library is the one public website and visitor-facing entry point. Its website-specific HTML, CSS, JavaScript, local dictionaries, and deployment files belong in `niroouniverse-creator/NU_LIBRARY`.

The public content repositories are data/document sources only:

- `NU-PUBLIC-BULLETINS`: announcements, boards, featured notices, policies and guides.
- `N.U-Public-Index`: public works catalogue.
- `N.U-Protocol-Registry`: public protocol and standard index.

The inspected `NU-PUBLIC-BULLETINS` recursive tree contains Markdown and JSON resources, not a parallel HTML/JavaScript website. Its README expressly prohibits an app shell, site CSS/JavaScript, a second translation engine, and a competing visitor experience.

## 3. Verified issue and change already made

Before this handoff, the library loaded:

- `assets/js/app.js` — its own locale dictionary loader, language selector listener, primary application, and public-document reader.
- `assets/js/translation.js` — a second listener on the same language selector, separate locale state, and an opt-in Google Translate DOM translation layer.
- `assets/js/experience.js` — a separate reading-preferences panel for appearance, text, focus, and speech.

The first two scripts competed over language state and DOM text. This was a real duplicate translation path, not merely a preference for fewer files.

**Change executed in NU_LIBRARY:**

- Removed `assets/js/translation.js`.
- Removed its now-unused `assets/css/translation.css`.
- Removed both references from `index.html`.
- Moved the language selector width rule into the site's existing `assets/css/entry.css`.
- Kept `assets/js/app.js` as the sole owner of the primary language selector and local dictionary loading.
- Merged the reading-preferences module into `assets/js/app.js` and removed `assets/js/experience.js`.
- No files were moved into NUGS, and no NUGS source files were changed.

The remaining review item is to ensure the reading-preferences module consumes the same localization contract as the main app and does not become an independent localization authority.

## 4. NUGS references for the review

These existing NUGS resources are the intended reference set:

1. [NUGS Project Index](https://github.com/mobinabinshun-beep/NUGS/blob/main/docs/PROJECT_INDEX.md) — project boundaries, repository map, shared language-engine ownership, and handoff rules.
2. [NU-SPEC-001 — First-contact surface and localization](https://github.com/mobinabinshun-beep/NUGS/blob/main/docs/architecture/NU-SPEC-001-first-contact-and-i18n.md) — supported locale codes, English default, explicit opt-in, local dictionaries, and no required remote translation.
3. [NU-ADR-002 — Unified Runtime Calibration and Engine Governance](https://github.com/mobinabinshun-beep/NUGS/blob/main/docs/architecture/NU-ADR-002-unified-runtime-governance.md) — shared language service boundary and runtime governance.
4. [NUGS Language Engine source](https://github.com/mobinabinshun-beep/NUGS/blob/main/src/runtime/nu-language-engine.js) — built-in locale dictionaries and adapter contract for arbitrary content.
5. [NUGS language-engine tests](https://github.com/mobinabinshun-beep/NUGS/blob/main/tests/engine-hub-language.test.html) — existing browser-level language/runtime test reference.
6. [NUGS README](https://github.com/mobinabinshun-beep/NUGS/blob/main/README.md) — current project purpose and implementation status.

## 5. Requested NUGS team assistance

Please review and return recommendations or a focused patch proposal for:

- A single localization contract that the main library app and reading-preferences module can both consume.
- How to handle public Markdown documents loaded dynamically by the library: preserve source language, provide local translations when approved, or expose a clear language-availability state. Do not silently substitute or falsely label untranslated content.
- Tests for language switching, RTL/LTR direction, persisted explicit user choice, dynamically rendered content, and offline behavior.
- Whether any small, platform-neutral interface contract from NUGS can be reused conceptually without importing NUGS game/runtime code.

## 6. Non-negotiable repository boundaries

- **NU_LIBRARY owns the website.** All site HTML, CSS, JavaScript, UI, navigation, localization integration, and Pages deployment remain here.
- **NU-PUBLIC-BULLETINS owns public content.** It must not become a second site or receive website runtime code.
- **NUGS owns its game/runtime workstream.** Do not move NUGS engines, game code, assets, launcher HTML, or NUGS-only data into NU_LIBRARY.
- Do not copy entire source trees between repositories. Use documented contracts, references, and narrowly scoped patches.
- NUGS assistance must not change N.U Library's visual design or public information architecture without an explicit request.
- Human review remains required; a machine test is not final approval.

## 7. Acceptance checks for the joint review

- One language selector and one primary localization state in the library.
- The reading-preferences panel follows the same selected locale and direction.
- No competing Google Translate mutation layer or second translation bootstrap.
- Local dictionaries remain available offline; no remote translation provider is required for core navigation.
- Public source records and documents remain read-only inputs rendered by the library.
- No website HTML, CSS, or JavaScript is added to `NU-PUBLIC-BULLETINS` or NUGS.
- Changes are tested in the library repository and documented with exact paths and commit references.

## 8. Change record in NU_LIBRARY

- [Consolidated application runtime](https://github.com/niroouniverse-creator/NU_LIBRARY/commit/ca1527f35e1a843f4540475437a68eac84b527a0) — reading preferences merged into `assets/js/app.js`.
- [Single page script entry](https://github.com/niroouniverse-creator/NU_LIBRARY/commit/dec0b9575202d05be280b9f711dd5ca550252d5d) — removed the separate reading-preferences script tag.
- [Removed duplicate translation script](https://github.com/niroouniverse-creator/NU_LIBRARY/commit/171357dfd1971a0e8710bfef3ceab61a5dd0a310).
- [Removed obsolete translation stylesheet](https://github.com/niroouniverse-creator/NU_LIBRARY/commit/cf2dad6311436a0e5143a3dc630bd47850899db4).
- [Architecture documentation](https://github.com/niroouniverse-creator/NU_LIBRARY/blob/main/docs/ARCHITECTURE.md).

## 9. Current permission and execution boundary

The connected GitHub session can read the NUGS repository but currently reports no push/admin permission there. This handoff is therefore stored in NU_LIBRARY and links directly to the NUGS team's source references. No NUGS issue, pull request, branch, or file modification is claimed.

---
**Requested outcome:** NUGS team reviews the language/runtime integration and returns a bounded recommendation or patch proposal; NU_LIBRARY remains the sole owner of the public website implementation.

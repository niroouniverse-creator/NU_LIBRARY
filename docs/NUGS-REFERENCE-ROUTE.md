# N.U Library ↔ NUGS — Technical Reference Route

For a narrowly scoped review of browser-reader accessibility, localization contracts, safe document navigation, sound/atmosphere boundaries, stable UI layout, bookshelf presentation, news rights, and offline behavior, use the N.U Library requirements first, then consult the relevant NUGS references:

- [NU-LIB-SPEC-UX-001 — User Experience & NUGS Review Requirements](NU-USER-EXPERIENCE-REQUIREMENTS.md)
- [Reading Experience Contract](READING-EXPERIENCE-CONTRACT.md)

- [NUGS Project Index](https://github.com/mobinabinshun-beep/NUGS/blob/main/docs/PROJECT_INDEX.md)
- [NU-SPEC-001 — First-contact and localization](https://github.com/mobinabinshun-beep/NUGS/blob/main/docs/architecture/NU-SPEC-001-first-contact-and-i18n.md)
- [NU-ADR-002 — Runtime governance](https://github.com/mobinabinshun-beep/NUGS/blob/main/docs/architecture/NU-ADR-002-unified-runtime-governance.md)
- [Language engine reference](https://github.com/mobinabinshun-beep/NUGS/blob/main/src/runtime/nu-language-engine.js)
- [Language engine tests](https://github.com/mobinabinshun-beep/NUGS/blob/main/tests/engine-hub-language.test.html)

**Routing rule:** implementation ownership remains with NU_LIBRARY. NUGS review is advisory and must use an authorized collaboration channel for any internal work package. The prior route was only a list of NUGS references; it did not itself deliver the website's full requirements, current code snapshot, or a scoped review request. Do not copy N.U website code/content into NUGS or import NUGS game/runtime assets into NU_LIBRARY.

**Review request:** inspect the requirements above and advise specifically on (1) locale application without DOM/layout mutation, (2) content-only translation and speech synchronization, (3) atmosphere/audio adapter contracts and browser autoplay limits, (4) offline/user-owned media storage, and (5) accessible visual effects. Return findings and proposed interfaces; NU_LIBRARY retains implementation ownership.

This route is a public technical handoff index, not proof that NUGS has received or accepted a review assignment.

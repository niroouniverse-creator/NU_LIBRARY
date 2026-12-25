# N.U Library

**Discover the world of Niroo.**

The single public entrance to Niroo Universe:
https://niroouniverse-creator.github.io/NU_LIBRARY/

The library brings public works, the N.U Discovery Atlas, announcements, public boards, creator resources and standards into one continuous visitor experience.

Public content is read from approved N.U indexes and content sources. This repository is the public website implementation. Related repositories provide approved content and indexes; they are not alternate websites.

## Public repository boundaries

- Website HTML, CSS, JavaScript, localization, shared navigation, and deployment files belong in this repository.
- NU-PUBLIC-BULLETINS, N.U-Public-Index, and N.U-Protocol-Registry are public content/index sources, not parallel website runtimes.
- assets/js/app.js owns the single library runtime, including the in-page reader and primary locale selection.
- sw.js is the browser service worker.
- Do not add a second app bootstrap, translation engine, HTML shell, or service worker.

## Reading experience

See [Reading Experience Contract](docs/READING-EXPERIENCE-CONTRACT.md) for the side reader, page navigation, translation/speech behavior, accessibility preferences and per-work atmosphere metadata.

## Cross-workstream references

For public NUGS technical references relevant to browser-reader and localization review, see [NUGS Reference Route](docs/NUGS-REFERENCE-ROUTE.md).

Internal architecture, work packages, team routing, and implementation records are not published in this repository.

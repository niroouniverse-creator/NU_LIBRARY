# N.U Library

**Discover the world of Niroo.**

The single public entrance to Niroo Universe:
https://niroouniverse-creator.github.io/NU_LIBRARY/

The library brings public works, the N.U Discovery Atlas, announcements, public boards, creator resources and standards into one continuous visitor experience.

Public content is read from approved N.U indexes and content sources. This repository is the only public website runtime. Related repositories are content-only sources, not alternate websites.

## N.U public access structure

N.U's public access chain is:

1. **N.U central organization/account** — [niroouniverse-creator](https://github.com/niroouniverse-creator), the central N.U-owned GitHub account and repository owner.
2. **Website/runtime repository** — [NU_LIBRARY](https://github.com/niroouniverse-creator/NU_LIBRARY), the canonical source for the public website shell, shared interface, styles, scripts, localization, and deployment configuration.
3. **Public website** — [N.U Library](https://niroouniverse-creator.github.io/NU_LIBRARY/), the visitor-facing entry point published from this repository through GitHub Pages.

The repository is the implementation source; the website is its published public experience. They are connected, but they are not separate competing websites.

## Repository boundaries

- Website HTML, CSS, JavaScript, localization, shared navigation, and deployment files belong in this repository.
- `NU-PUBLIC-BULLETINS`, `N.U-Public-Index`, and `N.U-Protocol-Registry` are content/index sources only. They must not host a competing website shell or parallel site runtime.
- `assets/js/app.js` owns the main library experience, source reader, and primary locale selection.
- Reading preferences are part of the single `assets/js/app.js` runtime; `sw.js` remains the required service worker.
- Do not add a second translation engine, app bootstrap, HTML shell, or service worker.

See [the architecture and ownership notes](docs/ARCHITECTURE.md) for the canonical boundaries


For bounded cross-workstream technical references, see [NUGS Reference Route](docs/NUGS-REFERENCE-ROUTE.md). This page contains public source links only; internal work packages remain in the private N.U Master Gateway.

# Architecture

N.U Library is a static GitHub Pages application. HTML provides the semantic page structure; CSS, JavaScript, locale dictionaries, public-source configuration and catalog metadata remain separated.

The first screen is intentionally reduced to the invitation “جهان نیرو را کشف کن.” The collection remains directly below it: visitors can search public works, filter their status, open a book detail view and follow its canonical source. The physical shelf presentation is retained as the library experience, not as competing hero copy.

The browser reads only the public indexes explicitly listed in `data/sources.json`. Full manuscripts remain with their original publishers; external pages are not embedded, scraped or mirrored.

The interface has 11 curated locale dictionaries. A separate opt-in automatic translation layer translates dynamic public text that is not covered by curated interface strings. The visitor's selected language is retained in browser storage. Automatic translations are stored in IndexedDB and reused offline when the exact text has already been translated.

A fetch cache stores previously retrieved public text/JSON resources from the site's approved public indexes and notice repositories. The service worker caches the local application shell. Together, these provide offline access to the site shell, previously retrieved public indexes/notices and cached translations. They do not download or mirror full books hosted by external publishers.

The personal shelf remains local to the visitor's browser. The public runtime contains no private records, internal repository routes, unpublished material or unrelated project assets. The bulletin gateway remains a read-only public-source integration.

Translation is performed by Google Translate's public web endpoint. The visitor is informed and must opt in before page text is sent to that service. The translation provider is external and may impose availability or rate limits.


## Consolidation decision — 2026-12-25
- Canonical public entry point: `NU_LIBRARY/` root. It owns the single visitor experience, physical library metaphor, search, book detail, preferences and accessibility.
- `NU-PUBLIC-BULLETINS` remains a read-only public content source, not a second visitor-facing product or a competing homepage. Its notices, boards and approved guides are to be rendered as a content layer inside the root experience using the existing source adapter; do not create a second app shell, duplicate settings, duplicate navigation or parallel translation runtime.
- The old `/bulletins/` route is a compatibility route only. Once the network sections are integrated and verified at root, it must redirect to the corresponding root section; it must not maintain an independent homepage.
- The Medium article by Black Fox writes (https://medium.com/@Black.Fox.writes/niroo-univere-n-u-99081528028d) is a curated N.U content directory / Discovery Atlas, not an ordinary book buried in the general catalogue. Surface it as the first featured entry and preserve its canonical Medium URL. Its linked works remain individually discoverable through the official public index where registered; do not scrape or mirror Medium content into the site.
- `N.U-Public-Index` remains the canonical allowlisted catalogue for individual public works. No private, unpublished, NUGS, or internal operational sources may be introduced.
- Merge means one front-end experience and navigation, not merging repositories or copying source data. Keep `NU-PUBLIC-BULLETINS` as the separate public content repository and consume it read-only.


## Canonical single-site architecture — 2026-12-25
- Exactly one public website, one entry point, one navigation, one visitor profile/settings system, one translation engine, one app runtime and one reader: NU_LIBRARY/index.html + assets/js/app.js.
- N.U Discovery Atlas and Public Bulletins are content destinations inside this site, never separate sites, apps or parallel page experiences. The Medium Atlas is a featured canonical external map; bulletin notices, boards, guides and public protocol references are rendered natively inside the same page and reader.
- NU-PUBLIC-BULLETINS remains a content-only repository: machine-readable index.json and approved Markdown/media records. It must not contain a competing index.html, CSS app shell or JavaScript runtime. Its GitHub Pages product surface is retired after root deployment.
- N.U-Public-Index and N.U-Protocol-Registry remain read-only data sources, presented in the same root experience. No private, NUGS, internal or unapproved data sources.
- /bulletins/ is only a temporary compatibility redirect to /#public-network; it is not an alternate page or experience.
- All operational decisions, source mappings, change records, deletion ledger, acceptance tests and rollback instructions are consolidated in docs/SITE-MASTER-DOSSIER.md.

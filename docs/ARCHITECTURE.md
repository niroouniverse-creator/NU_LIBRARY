# Architecture

N.U Library is a static GitHub Pages application. HTML provides the semantic page structure; CSS, JavaScript, locale dictionaries, public-source configuration and catalog metadata remain separated.

The first screen is intentionally reduced to the invitation “جهان نیرو را کشف کن.” The collection remains directly below it: visitors can search public works, filter their status, open a book detail view and follow its canonical source. The physical shelf presentation is retained as the library experience, not as competing hero copy.

The browser reads only the public indexes explicitly listed in `data/sources.json`. Full manuscripts remain with their original publishers; external pages are not embedded, scraped or mirrored.

The interface has 11 curated locale dictionaries. A separate opt-in automatic translation layer translates dynamic public text that is not covered by curated interface strings. The visitor's selected language is retained in browser storage. Automatic translations are stored in IndexedDB and reused offline when the exact text has already been translated.

A fetch cache stores previously retrieved public text/JSON resources from the site's approved public indexes and notice repositories. The service worker caches the local application shell. Together, these provide offline access to the site shell, previously retrieved public indexes/notices and cached translations. They do not download or mirror full books hosted by external publishers.

The personal shelf remains local to the visitor's browser. The public runtime contains no private records, internal repository routes, unpublished material or unrelated project assets. The bulletin gateway remains a read-only public-source integration.

Translation is performed by Google Translate's public web endpoint. The visitor is informed and must opt in before page text is sent to that service. The translation provider is external and may impose availability or rate limits.

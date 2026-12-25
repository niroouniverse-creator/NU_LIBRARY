# Architecture

N.U Library is a static GitHub Pages application. HTML provides the semantic page structure; CSS, JavaScript, locale dictionaries, public-source configuration and catalog metadata remain separated.

The browser reads only the public indexes explicitly listed in `data/sources.json`. The adapter uses approved public titles, canonical source URLs and recorded review metadata. Full manuscripts remain with their original publishers; external pages are not embedded, scraped or mirrored.

The entrance corridor, shelves and book-spine presentation use native HTML and CSS. Selecting a book opens an accessible detail view and a link to its original public source. The personal shelf is stored locally in the visitor's browser.

The public runtime contains no private records, internal repository routes, unpublished material or unrelated project assets. The bulletin gateway remains a read-only public-source integration.

Future increments may include an approved full-text reader, bookmarks, reading progress and offline personal editions, subject to rights and performance review.

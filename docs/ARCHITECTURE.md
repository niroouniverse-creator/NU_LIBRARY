# Architecture

Static GitHub Pages app. HTML is a semantic shell; CSS, JavaScript, locale strings, source configuration, and catalog data are separate.

Runtime: `data/sources.json` declares allowed public indexes; the browser reads the public N.U Public Index JSON; the adapter maps public title, source URL and review metadata; full text remains at its original source. No external page is embedded, scraped, or mirrored.

Website code: NU_LIBRARY. Public records: existing public repositories. Private review/production records: NU-OUTPUTS. Private raw intake: NU-INGEST-ARCHIVE. NUGS/game content is excluded.

Future increments: immersive reader, approved editions, bookmarks/progress, IndexedDB offline books, complete localization.

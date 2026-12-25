# Deployment and QA

GitHub Pages is configured for the `main` branch at the repository root.

Expected project URL: https://niroouniverse-creator.github.io/NU_LIBRARY/ . A repository Pages flag or a successful build alone is not proof of a completed deployment; verify the latest deployment job and open the live URL after it finishes.

The entry screen uses the single invitation “جهان نیرو را کشف کن.” The public collection remains below it and retains the book-spine display, detail view, canonical-source links, search, filters and local shelf. The interface includes 11 curated locales.

Automatic translation covers dynamic public text and the public-notices reader. It is opt-in because page text is sent to Google Translate. Selected language and translated strings are stored locally. IndexedDB caches previously fetched public text/JSON resources; the service worker caches the local application shell.

Offline scope is deliberately bounded: the app shell, public indexes/notices already retrieved and translations already generated can be reused offline. Full works that remain hosted by external publishers are not copied into this site and are not guaranteed to be available offline.

Release QA must cover desktop/mobile layout, keyboard and screen-reader access, reduced motion, locale switching and Persian/Arabic RTL, automatic translation provider availability, IndexedDB quota/failure handling, offline cold/warm starts, graceful public-index failure, search/filter/shelf interactions, canonical source links, console errors, service-worker updates, Core Web Vitals and transfer sizes. Record the exact tested commit and browser versions. Do not mark performance or human visual review complete without evidence.

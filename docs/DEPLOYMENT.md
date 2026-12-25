# Deployment and QA

GitHub Pages is configured for the `main` branch at the repository root.

Expected project URL: https://niroouniverse-creator.github.io/NU_LIBRARY/ . A repository Pages flag or a successful build alone is not proof of a completed deployment; verify the latest deployment job and open the live URL after it finishes.

The current implementation includes a spatial entrance/corridor, visible shelf rows, selectable physical-book spines, a book detail view, canonical-source reading links, search, filters, a local personal shelf, responsive layouts and 11 interface locales. This is not yet a full-text book renderer. Page turning, table of contents, reading progress/bookmarks, document viewers and authorized downloads remain future work.

Release QA must cover desktop/mobile layout, keyboard and screen-reader access, reduced motion, locale switching and Persian/Arabic RTL, graceful public-index failure, search/filter/shelf interactions, canonical source links, console errors, service-worker behavior, Core Web Vitals and transfer sizes. Record the exact tested commit and tool/browser versions. Do not mark performance or human visual review complete without evidence.

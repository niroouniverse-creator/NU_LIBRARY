# Security boundaries

No tokens, credentials, private API endpoints or secrets belong in client files. Only URLs explicitly listed in `data/sources.json` may be fetched. Do not add unpublished, restricted or private sources to public runtime configuration.

The personal shelf is stored in the visitor's browser and is not synchronized to an account or server. Treat remote JSON as untrusted; escape content before rendering. External links use `noopener`. The service worker caches only the public application shell and its locale files.

Public pages and documentation must not disclose internal repository routes, operational records, credentials, or unpublished content.


## Local storage and retention boundary — 2026-12-25
- Allowed persistent browser data: static app-shell assets, approved calibration/runtime configuration, and explicit user preferences (language, appearance and accessibility settings; a personal shelf only as an explicit preference).
- Forbidden persistent data: fetched article/document bodies, translated page text, search/reading history, form content, credentials, private material or arbitrary uploaded documents.
- Translation output is transient; do not write it to IndexedDB or localStorage. Consent and language selection are preferences.
- This is not cloud storage and provides no account synchronization.

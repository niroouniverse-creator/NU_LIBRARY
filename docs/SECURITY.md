# Security boundaries

No tokens, credentials, private API endpoints or secrets belong in client files. Only URLs explicitly listed in `data/sources.json` may be fetched. Do not add unpublished, restricted or private sources to public runtime configuration.

The personal shelf is stored in the visitor's browser and is not synchronized to an account or server. Treat remote JSON as untrusted; escape content before rendering. External links use `noopener`. The service worker caches only the public application shell and its locale files.

Public pages and documentation must not disclose internal repository routes, operational records, credentials, or unpublished content.

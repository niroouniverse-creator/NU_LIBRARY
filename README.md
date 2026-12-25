# N.U Library

Lightweight multilingual public reading space for Niroo Universe.

- `index.html`: semantic shell only
- `assets/css/`: presentation
- `assets/js/`: behavior and public-index adapter
- `data/`: public source allowlist and catalog metadata
- `locales/`: interface translations
- `bulletins/`: compatibility route during consolidation; the public bulletin repository is a read-only content source, not a second visitor-facing app
- `docs/`: project and governance records

Only explicitly configured public indexes are read at runtime. Unpublished, restricted, private, or unrelated materials are not part of the public site.

Local preview: `python -m http.server 8000`; open `http://localhost:8000`.

See [Project Dossier](docs/PROJECT-DOSSIER.md), [Architecture](docs/ARCHITECTURE.md), [Content Policy](docs/CONTENT-POLICY.md), [Security](docs/SECURITY.md), [Deployment](docs/DEPLOYMENT.md).

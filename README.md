# N.U · The Glass Library

Lightweight multilingual public reading space for Niroo Universe.

- `index.html`: semantic shell only
- `assets/css/`: presentation
- `assets/js/`: behavior and public-index adapter
- `data/`: public source allowlist and catalog metadata
- `locales/`: interface translations
- `bulletins/`: migrated public network gateway page and its dedicated CSS/JS (live bulletin documents remain sourced from NU-PUBLIC-BULLETINS)
- `docs/`: project and governance records

Only explicitly configured public indexes are read at runtime. No other repository's HTML, styles, scripts, private data, or raw manuscripts are copied here. Private sources, credentials, and NUGS/game material are excluded.

Local preview: `python -m http.server 8000`; open `http://localhost:8000`.

See [Project Dossier](docs/PROJECT-DOSSIER.md), [Architecture](docs/ARCHITECTURE.md), [Content Policy](docs/CONTENT-POLICY.md), [Security](docs/SECURITY.md), [Deployment](docs/DEPLOYMENT.md).

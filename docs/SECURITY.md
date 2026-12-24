# Security boundaries

No tokens, credentials, private API endpoints, or secrets in client files. Only URLs explicitly listed in `data/sources.json` may be fetched. Never add private repositories or archive locations to public runtime config. The personal shelf is browser-local and is not synchronized. Treat remote JSON as untrusted; render text with escaping. External links use noopener. NUGS/game data is excluded.

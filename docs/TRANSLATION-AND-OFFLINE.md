# Translation and Offline Reading

## Language selection
- The main library keeps its 11 curated interface locales.
- The public-notices gateway uses the same language selector.
- The selected language is retained in browser storage and shared between the two site areas.

## Automatic translation
- Dynamic public text that is not already covered by curated locale strings is translated at runtime.
- The translation provider is Google Translate's public web endpoint.
- Before first use, the visitor sees a notice explaining that page text is sent to Google Translate and must explicitly enable the feature.
- Translated strings are stored in IndexedDB under the target language and original text. A cached exact translation can be reused without a network request.
- Provider availability, CORS behavior, rate limits and translation quality are external dependencies and require browser testing.

## Offline behavior
- The service worker caches the local site shell and application assets.
- The runtime caches previously retrieved public text and JSON resources, including public indexes and notice documents.
- The browser stores translated strings locally. Previously translated text and previously fetched public documents can therefore be displayed offline.
- Offline availability is limited to material that was fetched and cached while online, and to the storage quota and retention behavior of the browser.
- Canonical full works hosted by external publishers are not mirrored or downloaded by this library. Their offline availability is not promised.

## Privacy and boundaries
- Only visible page text/attributes are sent to the translation provider after opt-in; form values and user-entered search queries are not included by the text-node translator.
- Public source allowlists remain unchanged. No private repository, NUGS runtime, unpublished work or private dossier is included.
- Clearing browser site data may remove the language preference, cached translations, and offline public documents.

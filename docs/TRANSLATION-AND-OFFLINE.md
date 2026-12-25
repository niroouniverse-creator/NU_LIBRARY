# Translation, Local Preferences and Offline Shell

## Language
- Curated interface dictionaries remain authoritative for English, Chinese, Hindi, Spanish, Russian, Portuguese, Korean, French, Japanese, Persian and Arabic.
- Persian and Arabic use RTL; other supported languages use LTR.
- Language selection is a visitor preference.

## Runtime translation
- Consent-based fallback only for uncovered public text; never override curated interface strings.
- Explain which external provider receives page text before enabling translation.
- Translation output is transient and is not persisted in IndexedDB or localStorage.
- Translation must not alter page structure, responsive geometry, navigation order or control availability.

## Offline and storage boundary
- Service worker caches the static application shell and essential public runtime assets only.
- Do not persist article bodies, translated documents, search/reading history, form values or arbitrary user files.
- Persist only explicit preferences and approved calibration configuration. External publisher works remain at their canonical host and are not promised offline.
- This is not cloud storage; no account or server sync is provided.

## Accessibility
- Native controls, keyboard focus, reduced motion, forced colors, scalable text, contrast, brightness, saturation, reading spacing, focus frame and speech synthesis are required.
- Speech synthesis is user-initiated and depends on browser/OS voices; no autoplay.

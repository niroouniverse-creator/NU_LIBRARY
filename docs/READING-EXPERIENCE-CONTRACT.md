# N.U Library — Reading Experience Contract

## Purpose
The library is a doorway to distinct N.U works, not a single branded visual theme. The entrance may establish the physical-library metaphor, but an individual book's reading atmosphere belongs to that work and to the reader.

## Reader behavior
- The canonical site shell and runtime live only in NU_LIBRARY.
- Selecting a catalogue item opens the right-side reading drawer; it must not replace the page or open a second site shell.
- Public Markdown bulletins and protocols render in the drawer and are divided into navigable reading pages.
- Page turns update the page counter, stop speech for the previous page, and expose only the current page to read-aloud.
- External publications remain at their original publisher unless a locally hosted full-text edition is explicitly authorized. A catalogue card is metadata, not permission to republish a book.

## Translation and speech
- UI localization is owned by the one app runtime and local locale dictionaries.
- Full work text is not assumed to be translated merely because the interface language changes.
- A work may provide `translations[locale]` as a reviewed/localized text edition. When present, that edition is rendered and speech uses the same locale.
- Otherwise, preserve the original source text and its language. Speech must use `content_language` (or detected script for public Markdown), not the UI locale.
- Locale changes stop current speech. Page turns stop the prior utterance. Speech controls always target the current page only.
- Browser speech synthesis is an accessibility aid; available voices depend on the user's operating system and browser.

## Per-work atmosphere metadata
A public catalogue record may provide:

```json
{
  "reading_experience": {
    "accent": "#8f6f9d",
    "surface": "#17131d",
    "text": "#f4e9d8"
  },
  "content_language": "en",
  "translations": {
    "fa": "Reviewed Persian edition text"
  }
}
```

- `reading_experience` values describe the work's presentation, not a global N.U identity.
- No work should inherit a named character, creator, or unrelated work's personal theme.
- Reader preferences override the metadata and are saved per work on the current device.
- When metadata is absent, use the reader's own neutral/default palette; do not invent a canonical mood or claim that one has been approved.
- Reading text uses the fixed N.U warm-ivory signature (`#f4e9d8`) and cannot be recoloured by users or work metadata.
- Users can personalize eligible surfaces, shelf colours, accent, glow/shadow, brightness, saturation, warmth, sharpness, text size, contrast, line spacing, and focus mode.
- Quick profiles operate the canonical preference controls; they do not create a second runtime or preference store.
- High-contrast profiles retain warm-ivory text on a dark surface. Forced-colour mode remains controlled by the operating system/browser.

## Accessibility
- All controls are keyboard reachable and visibly focused.
- Respect reduced-motion and forced-colour preferences.
- Reader direction follows the displayed content language; the site interface direction follows the selected UI locale.
- Read-aloud supports speed, pitch, and volume where the browser exposes speech synthesis.
- No sound starts automatically.

## Boundaries
- Do not add a second HTML entrypoint, translator runtime, service worker, or script to content-only repositories.
- Do not copy NUGS runtime or assets into NU_LIBRARY. NUGS documents may be consulted as advisory references only.
- Do not use Dark Apple as a global library theme. "Dark Apple" is a work/title/creator context where it is explicitly part of the source, not the library's identity.

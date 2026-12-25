# N.U Library — User Experience & NUGS Review Requirements

**Document ID:** NU-LIB-SPEC-UX-001  
**Status:** Proposed implementation contract; owner requirements captured 2026-12-25  
**Owner:** NU_LIBRARY  
**Review partner:** NUGS (advisory; no runtime/code ownership transfer)

## 1. Repository boundaries and handoff
- NU_LIBRARY is the sole owner of the public library website shell, reader, catalogue, localization, news surface, and service worker.
- NUGS may review and advise on reusable engine contracts (localization, atmosphere, audio, accessibility, offline storage, rendering). Do not copy NUGS game runtime, assets, or engine boot sequence into NU_LIBRARY.
- NUGS technical reference links are not a complete handoff. Any review package must include this specification, the Reading Experience Contract, exact current NU_LIBRARY files/commit, requested questions, and a response checklist.
- Keep the library's existing right-side reader and book-cover reveal interaction. Do not replace the site shell or introduce a second bootstrap/runtime.

## 2. Copyright and news publication policy
- Never republish full third-party articles, full article text, or unlicensed translations.
- For every news item, store and show only: headline, a short editorial teaser/summary written for discovery (not copied beyond permitted short metadata), relevant keywords/tags, publisher/source, publication date, and canonical source URL.
- Every item must link to the original publisher. Preserve source attribution and do not proxy article content.
- News categories:
  1. Trending/high-interest topics, supported by available search trend or publisher popularity signals. Do not claim verified page views when unavailable.
  2. Contextual discovery: stories/topics related to themes, questions, disciplines, and subject matter represented in N.U works (not merely news about N.U).
  3. Creative IP and culture: books, storytelling, film, animation, cinema, music, games, AI, and technology.
  4. Public questions and shared concerns: aggregate recurring questions and themes from openly accessible public discussions. Do not collect private data, infer individual identities, or reproduce private comments. Store themes/keywords and candidate questions, not user profiles.
- News archive is chronological and continuously scrollable, with older items reachable by exploration. Provide search across headlines, teaser text, keywords, tags, category, and publisher.
- Automated collection must run without a human pressing a button. Scheduled workflow runs daily (or more frequently when reliable sources allow), deduplicates, retains the configured rolling window, and records last successful update. Manual dispatch is an additional recovery path, not the normal operation.
- Keep a clear source registry and per-item provenance. If a feed/API fails, preserve the last good archive and show its last-updated time.

## 3. Source-opening and attribution behavior
- The source link must be visible and operable on every news item and every externally published work.
- Opening a source occurs directly from an explicit user click. The site may record its own outbound-click event. It must not claim that a click equals a publisher-confirmed view.
- Do not impose a one-minute artificial delay before opening the source. Open immediately in a new tab/window with safe rel attributes. If a user wants to read on the publisher site, never block that journey. Optional return-to-library reminder may appear after one minute, but must not delay navigation or pretend to verify source loading.
- For externally hosted N.U works, preserve the source-first path requested by the rights holder. Show a clear source link before any locally authorized edition.

## 4. Reading experience and bookshelf
- Preserve the existing cover reveal: selecting a book brings its cover and title into focus before entering the reader.
- Books must sit naturally on shelves: consistent baseline, spine thickness/height constraints, perspective, spacing, shelf depth, and responsive wrapping. No floating, skewed, pinned, or spike-like appearance.
- Selecting a book opens the existing side drawer; page navigation and reading progress remain available.
- Keep book-specific atmosphere separate from global library identity.

## 5. N.U visual signature and personalization
Fixed N.U identity (not user-overridable):
- Warm white / ivory text for reading content, tuned for long reading sessions on darker surfaces.
- N.U signature on panels and frames: warm coffee/caramel-orange shadow surface, subtle transparent glow, a thin one-pixel luminous beige-gold accent on both sides of framed elements, and a restrained glass-like holographic treatment.
- The fixed signature must remain legible and consistent across themes.

User-customizable presentation:
- Shelf colors, non-signature panel/surface colors, atmosphere glow, shadow strength, bloom, sharpness, saturation, brightness, warmth/coolness, and ambient lighting.
- Per-work atmosphere may suggest settings; user preferences can override presentation effects, but cannot recolor the fixed warm-white reading text or erase the N.U signature.
- Provide accessible presets, contrast/low-vision controls, color-blind-safe cues, reduced motion, and reset-to-default.
- Avoid relying on color alone for meaning. Preserve contrast and focus visibility.

## 6. Atmosphere, sound, and audio
- A calm ambient home-library soundscape may be offered at first visit, but browsers commonly block audible autoplay. Do not attempt to bypass browser policy. Present a clear one-tap start control and remember the user's explicit preference.
- Home-library audio supports a user-uploaded personal track, stored locally with explicit storage controls. Switching to personal audio stops the default track; switching back restores the default. Clearing local data removes the upload and allows a new upload.
- Home audio must stop or yield when a work opens. Each work may define its own optional atmosphere/audio; it must not be overridden by home audio.
- Respect mute, volume, reduced-motion, data-saving, and offline settings. Do not autoplay audio inside a book without a user gesture unless browser policy permits and the user explicitly opted in.

## 7. Translation and stable interface chrome
- UI language selection changes only interface strings that have approved locale dictionary entries. It must not move, reorder, resize, replace, or mirror the fixed layout, logo, icons, controls, or visual anchors.
- Keep the site slogan/title centered and stable in every locale. Use fixed grid areas and direction-aware text containers rather than changing the whole document direction in a way that shifts layout.
- Translate only the selected reading payload (book text, news teaser, selected banner/editorial content) when the user explicitly requests it. Do not translate every DOM node or static UI chrome as an uncontrolled side effect.
- Preserve icon identity, control placement, card geometry, shelf layout, and keyboard order. Localize accessible labels/tooltips separately without replacing icons.
- If a requested translation is unavailable or unreviewed, clearly preserve the source text and language; never present untranslated text as translated.
- Reading direction follows the displayed work language; the outer site shell remains layout-stable.

## 8. User-provided text ingestion
- Offer a paste/import panel where a user may paste text they are authorized to use.
- The engine may detect language, compare against an existing public edition, segment and render text, translate on request, and prepare speech in the same target language.
- Do not publish pasted text to the public catalogue or shared index by default. Keep it local/private, show clear deletion controls, and explain storage before saving.
- If content matching is uncertain, report uncertainty rather than silently substituting another edition.

## 9. Validation and acceptance
Before release, verify:
- Shelf geometry at desktop/mobile breakpoints and book-cover reveal remains intact.
- Reader opens in the side drawer and turns pages.
- UI locale changes do not move icons, logo, slogan, or controls.
- Only requested reading content is translated; speech language matches the displayed edition.
- Text remains warm-white and fixed; user settings affect permitted atmosphere/surfaces only.
- Audio obeys user gesture, mute, source switching, work-specific atmosphere, and offline rules.
- News archive is chronological, searchable, categorized, source-linked, rights-safe, and automatically refreshed.
- Outbound clicks are logged separately from confirmed publisher views.
- No third-party article is copied or republished without explicit rights.
- Tests, commits, deployment state, and unverified behavior are reported separately.

# N.U Library — Reading Experience Contract

**Status:** Canonical implementation contract. This document governs the single public library reader and its visitor experience.

## 1. Ownership and one-runtime rule
- The only public library site/runtime is `niroouniverse-creator/NU_LIBRARY`.
- One page shell, one catalogue, one search, one reader, one localization pipeline, one speech controller/queue, one accessibility/preference layer, one Reading Experience Director and one service worker.
- Extend existing owners in place. Never create parallel translators, readers, TTS queues, calendars, weather clients, audio engines, preference stores, bootstraps or service workers.
- NUGS supplies/reviews technical engine adapters and engineering support. NU_LIBRARY owns and integrates the public website. Do not copy NUGS game runtime, launcher, engine hub, renderer or unrelated assets into the library.

## 2. Library environment and shelves
- The library's shared environment is warm, welcoming, intimate and quietly futuristic: a comfortable place to stay and read, not a cold dashboard or a noisy connection to the outside world.
- Design the bookshelf background, room depth, lighting, materials and decorative elements to feel like a warm N.U library, with subtle future-facing details and content-aware atmosphere.
- Keep the library's recognizable N.U visual signature: warm ivory reading text (`#f4e9d8`), warm coffee/caramel/copper/gold accents, restrained soft-blue holographic glass, readable translucent surfaces and gentle localized glow.
- Book objects must be arranged as physical books, not floating labels or a pile of overlapping cards. Every book has a stable baseline, realistic height/thickness/depth, visible cover/spine/title, consistent spacing and responsive placement.
- Calculate each shelf row's height from its tallest book, then align all books to the shelf baseline. No clipping, overlap, spike-like scaling, collision, arbitrary rotation or excessive unused space. Test wide and narrow layouts.
- Keep each title legible on the book itself. Do not replace the book presentation with a generic card grid.

## 3. Book-opening interaction — centered book presentation
- Clicking a book opens a centered modal/dialog in the middle of the viewport, not a right-side drawer.
- The opening presentation is a single elegant, book-shaped object with a refined leather cover. The book title is visibly typeset on that cover. This is the user's explicitly preferred opening interaction and must be preserved.
- The cover presentation is the first visual focus. It must not be reduced to a plain text dialog or an ordinary catalogue card.
- After the cover/title presentation, show the work's translated or original-language summary. Then ask whether the reader wants to continue.
- The summary/cover dialog is one state of the existing reader, not a second reader or a separate website.
- On continue, preserve the rights/source route:
  - N.U-owned works: show the approved source/support explanation and source interaction in the agreed order, then display the locally hosted full text only where the relevant rights/approval allow it.
  - External works and other creators' publications: link directly to the original publication/article/news page. Do not copy or republish full text or an unlicensed translation.
- Dialog placement, title, cover and text must remain correctly centered and readable in Persian/Arabic RTL, mixed-script text, zoom and mobile layouts. Closing returns the reader to the same shelf position.

## 4. Catalogue and discovery
- Present sections, categories, headings, subheadings, titles, keywords, tags, concise curiosity-building summaries, author/creator, original language, publication/source, rights status and translation availability in an organized, searchable way.
- Every book/item has stable identity and canonical source URL. Deduplicate records from public indexes; do not make duplicate cards for the same work.
- A catalogue record is metadata and does not imply permission to host a full text.
- The book cover/title, author, summary and discovery metadata must use the same selected approved locale where a reviewed translation exists.
- Clearly label original language, translation status, review status and missing translations. Never silently present source text as translated.

## 5. Translation — one complete, faithful pipeline
- Translate all relevant visitor-facing material into the site's supported languages: page headings, section labels, subheadings, titles, summaries, metadata, keywords, tags, controls, accessibility labels, event descriptions and authorized full work text.
- Preserve the original meaning, tone, names, structure and literary voice. Never invent or abridge content to make a translation appear complete.
- Interface translation and work translation are distinct data layers but must be coordinated by the same locale/edition resolver; do not create a second translator runtime.
- Resolve the selected language in this order: explicit saved user choice, first-party preference/cookie, then supported browser language; otherwise use the site's default. An explicit choice always wins.
- For each work, render one resolved edition: approved translation for the selected locale, otherwise the original text with its actual language identified. Do not silently substitute an unreviewed machine translation.
- Keep original source and edition provenance. Translation completion is measured against the full source text and all metadata, not just the first page or UI chrome.
- Translation data must be structured by locale and work identity; support human review and clear statuses such as missing, draft, review-required and approved.
- Do not claim all site content is translated until a coverage audit proves every visible UI string, catalogue field and eligible work section is covered.
- Respect copyright: translate or host full text only with explicit permission/licence or N.U ownership. External works default to summary/metadata and canonical source link.

## 6. One reader-to-speech pipeline
- The existing reader renders the resolved edition; its existing speech controller reads that exact visible edition, not a parallel translated copy.
- One active speech queue only. Page/edition/locale changes and reader close cancel stale speech before new speech begins.
- Speech must support long texts through bounded chunks/paragraph queueing, avoiding browser utterance length limits. Pause/resume/stop and progress must apply to the same queue.
- Titles, headings, summaries, metadata, controls and full reader content must be exposed semantically and be available to read aloud on demand. No autoplay.
- Requested voice identity: one original synthetic androgynous/gender-neutral machine persona, consistent across verified languages. It may adapt restrained pace, phrasing, pauses and emphasis to passage context without changing words, adding unsupported emotion or imitating a real person.
- Browser SpeechSynthesis voices are provided by the operating system/browser; they are not a bespoke N.U voice. A real custom multilingual voice requires a reviewed model/provider adapter behind this existing controller, language-by-language QA, rights/privacy/latency/offline review and honest fallback disclosure.
- NUGS ambient/spatial audio is not TTS. Keep spoken narration and ambient sound independently controllable within the existing reader.

## 7. Accessibility
- Offer user-selected Standard, Low Vision and Screen Reader Support profiles; never infer disability from browser, location or device data.
- Semantic landmarks/headings, accessible names, keyboard navigation, visible focus, screen-reader announcements, zoom/reflow, contrast and reduced motion are baseline requirements.
- All visible text, including cover titles, catalogue metadata, notices, event motifs and controls, must have meaningful accessible equivalents.
- Do not communicate information through colour, image or sound alone. Decorative images must be hidden from assistive technology; informative images require useful alt text.
- The user controls speech start, voice, language, speed and stop. No automatic narration or sound.

## 8. World context, celebrations and visual occasions
- Use local time and IANA timezone from the approved shared context adapter. Device time must not be described as network-synchronized.
- Weather may be used only when supplied by a verified provider with a clear source timestamp/freshness and either explicit location permission or a user-selected city. If no valid weather exists, do not invent it.
- Occasion themes are limited to joyful, celebratory, hopeful, cultural and positive public occasions. Include international occasions, Iranian occasions and one relevant local/regional celebration selected from reputable, current internet sources and the reader's chosen location/calendar preferences.
- Sad, mourning, memorial, disaster, conflict, tragedy and grief-related public observances are explicitly excluded from the library's global occasion theme. The library should remain calm, welcoming and restorative rather than pulling readers into distressing external events.
- Do not infer religion, ethnicity, identity or beliefs from language or location. Use optional calendar/observance preferences and reputable event sources. Location selection must be consent-based; user-selected city is acceptable.
- On a verified eligible occasion, the existing Reading Experience Director may apply a coordinated, attractive visual treatment to shelves, room background, lighting, small illustrations and event details. It should communicate the positive feeling without overwhelming reading or changing the book-cover identity.
- Sound is optional and user-initiated. No autoplay, flashing, strobing, disruptive overlays or forced animation. Respect reduced motion, mute, volume, data-saving and accessibility settings.
- Event records require source, date/time, timezone, locale, recurrence/expiry, provenance and confidence. Stale or unverified events must not be shown as current.
- Content-specific book atmosphere remains separate from the shared occasion layer. A sad passage may have a quiet reading profile when appropriate, but must never trigger a public mourning/tragic occasion theme.

## 9. Atmosphere and sensory control
- The shared home-library atmosphere is warm and welcoming; individual works may subtly influence light, palette, glass tint, ambient sound and transitions according to verified metadata or the actual available passage.
- The default UI material remains soft-blue holographic glass blended with warm ivory, coffee, caramel, copper and gold. Keep the N.U signature recognizable.
- Every sensory channel (light, palette, glow, motion, ambience) has independent user control and a master immersion switch. Accessibility and user preferences override content suggestions.
- Sound is opt-in and starts only after user gesture. Home ambience yields/stops when a work opens; work-specific ambience can start only through an explicit control.
- Use only original, licensed, public-domain or authorized N.U media. Missing media must never block reading.

## 10. Offline use
- Offline reading is opt-in per work and per asset class: text/authorized edition, cover/images, soundscape and experience profile.
- Cache only same-origin or explicitly allowlisted/licensed content. Never cache an external publisher's full text without permission.
- Show download progress, success/failure, storage use and removal controls. Missing offline audio must leave the book readable and silent.
- Offline behavior must extend the existing service worker/storage implementation, not create a second cache runtime or preference store.

## 11. Acceptance gates and cleanup rule
- Verify shelf geometry, row height, baseline, spacing and non-overlap at desktop/tablet/mobile sizes.
- Verify centered leather-book cover dialog, title on cover, summary-first flow, continue prompt, correct rights/source path and RTL behavior.
- Audit locale completeness across every visible string, catalogue metadata, summary and authorized full text; test each published locale.
- Verify reader and speech always use the same edition/language; long text queue, pause/resume/stop, page transitions and no overlapping voices.
- Verify positive occasion sources, local timezone/date boundaries, event expiry, regional selection, no sad/mourning themes, and safe fallback if location/weather is unavailable.
- Verify accessibility, keyboard/screen-reader, reduced motion, forced colours, audio gesture/mute, Chrome 109 fallback, offline/cache and rollback.
- A documentation task is not implementation. A code commit is not deployment. A deployment is not validation. Mark a requirement complete only with evidence from code, tests and live behavior.
- **Documentation cleanup rule:** keep this contract and the consolidated master specification until every applicable requirement has been implemented and validated. Do not delete, archive or remove a requirement document merely because it has been read or handed to NUGS. After all gates pass, retain this one canonical contract and remove only superseded duplicate working notes/handoffs, with links and history preserved where required.


## 12. Single settings surface and translation-stable layout
- The only settings entry point is the existing Reading Preferences panel (#nu-panel / #nu-settings). Reading appearance, immersion, sound, accessibility profiles, speech voice, speech rate, and read-aloud actions must live inside that same panel.
- Do not create or retain a separate accessibility/settings drawer, second settings button, duplicate preference store, or second speech queue. The accessibility shortcut, if ever retained, must open the same panel and never render another surface.
- Persist global preferences in the existing reading-preferences store. Per-work overrides may remain in the existing per-work preference map; global accessibility choices must not be silently written as per-work settings.
- Interface-language changes may replace text and update direction, but must not change the physical anchor, grid track, alignment container, or position of the hero slogan. RTL text direction is applied inside the stable hero-copy region; the outer hero grid remains direction-stable.
- The leather-bound cover and typeset title in the existing book-opening presentation are part of the required book identity. Preserve this interaction and the shelf's physical-book presentation; do not replace it with generic cards.
- Chrome 109 compatibility is a release gate: avoid newer CSS features without fallbacks, and test language switching, the unified panel, reader opening, keyboard focus, and responsive layouts.


## 13. Original-source engagement, book completion and 15-day news cycle
- The book and external-news publication paths are separate. A book/work that passes the staged provenance, ownership/authority, authorship/contributor, permission/licence, limitation, third-party-rights and publication-approval checks may be hosted as a full-text edition inside the N.U reader. Only records explicitly marked `rights_status: approved` may enter that path. Missing or disputed evidence remains `LEGAL REVIEW REQUIRED`; do not infer permission.
- For an approved internal edition, keep an explicit **Open original source** link available throughout the reading session. This is a source-traffic handoff, not a forced redirect; the reader remains inside the N.U book reader unless they choose the link.
- When a reader reaches the final page, provide a clear finish action. When speech narration completes on the final page, show the same completion prompt automatically. The prompt thanks the reader, explains that the survival of N.U content depends on reader attention, likes and comments, and invites them to like the author and publisher and comment at the original source. Use author/publisher profile URLs when verified; otherwise use the work's canonical source URL. Never claim that N.U has registered an external like or comment, and never fabricate on-site engagement.
- External news and news articles outside the N.U atmosphere remain source-led: publish only the headline, a concise introductory summary, keywords/tags, publisher/date and a clear **Read at original source** link. Do not host full article text or scraped long excerpts. Prefer direct publisher feeds/URLs; do not present aggregator URLs as the original publisher.
- The news digest is a rolling 15-day window. The scheduled workflow checks daily but writes a new digest only when 15 days have elapsed since `generated_at`; a manual workflow dispatch may force a refresh. A refresh updates `data/news.json` and deploys as part of the same NU_LIBRARY site build. Keep the news section visible and searchable; each item must expose its original-source link clearly.
- Approved book editions, reader completion prompts and source links must work with keyboard and screen readers, in all supported locales, without blocking reading or opening source pages automatically.

# N.U Library — Content-driven Reading Experience Engine

**Document status:** Engineering specification / proposed behavior. Not an approved N.U canon or release standard.

## 1. Engine responsibility

The reading engine is the **Reading Experience Director**. Its job is not to decorate a page with a fixed theme. It reads the available work metadata and the current passage, estimates the emotional and sensory character of the material, and composes a restrained reading atmosphere around the text.

The engine must never rewrite, censor, summarize, or change the meaning of the work. The text remains primary; atmosphere is a supporting layer. The reader always keeps control and can disable every sensory channel independently. N.U reading text is fixed warm ivory (`#f4e9d8`): adaptive profiles may adjust surrounding surfaces, contrast, and brightness, but never recolour the reading text.

## 2. Analysis pipeline

1. **Acquire:** use an explicitly supplied editorial profile when present; otherwise analyze the currently available text. Do not pretend to have read a remote full book when only a catalogue description or excerpt is available.
2. **Segment:** analyze the work summary, chapter, scene, and current passage separately. A chapter can contain a warm memory inside a sad story; scene-level signals take precedence for the current page.
3. **Classify:** estimate emotional dimensions rather than assigning one simplistic genre label.
4. **Compose:** map the estimates to light, palette, glass/hologram tint, motion, and optional soundscape.
5. **Adapt:** transition gradually between scenes. Avoid abrupt flashing, sudden loudness, or automatic playback.
6. **Explain and override:** store the inferred profile with confidence and evidence tags; allow a human editor to replace it and a reader to override it.

## 3. Classification dimensions

Each dimension is a normalized value from 0 to 1:
- warmth: cold ↔ warm
- valence: sorrowful/heavy ↔ joyful/hopeful
- arousal: quiet/still ↔ energetic/lively
- luminance: dim/concealed ↔ bright/open
- saturation: muted ↔ vivid
- softness: hard/harsh ↔ soft/gentle
- freedom/openness: enclosed ↔ expansive
- tension: safe/settled ↔ threatened/tense
- nature affinity: fire, water, wind, birds, fields, snow/ice, forest, sea
- intimacy: inward/close ↔ communal/celebratory

The output also includes a confidence score, evidence phrases or tags, analysis scope (book/chapter/scene/page), and whether values were authored or inferred. Low confidence must fall back toward the neutral library atmosphere.

## 4. Sensory direction map

| Narrative character | Light and colour | Surface and hologram | Sound direction |
|---|---|---|---|
| Joyful, harvest, friendship, abundance | warm light, higher brightness and saturation, soft highlights | honey, amber, leaf green, warm cream; gentle golden glow | gentle pastoral folk, light strings, plucked instruments, birds at morning; never a direct imitation of a named game soundtrack |
| Grief, loss, winter, isolation | lower brightness, reduced saturation, cool blue-grey, restrained contrast | misted glass, frost, desaturated blue, soft shadow | sparse Nordic/Scottish-inspired atmosphere, wind, distant strings, restrained drone; avoid melodramatic loops |
| Fire, shelter, warmth | amber/copper light, local warm highlights | ember orange, copper, translucent warm glass | soft crackle and low warm musical texture, only when licensed/available |
| River, calm, reflection | cool or neutral soft light, low contrast | clear blue/teal glass, flowing gradients | quiet water and delicate natural textures |
| Morning, delight, small life | bright but diffused light, lively warm accents | pale gold, sky blue, fresh green | small birdsong and light rhythmic textures |
| Freedom, open land, journey | broad light, spacious gradients, moderate saturation | sky blue, grass green, airy transparent layers | open-air wind, gentle strings, spacious folk textures |
| Threat, conflict, dread | lower or directional light, restrained saturation, carefully controlled contrast | deep charcoal, cold metal, narrow accent glow | sparse tension texture; no jump scares or sudden volume spikes |

The references to pastoral games and Nordic/Scottish music are mood references only. The engine must use original, licensed, public-domain, or user-provided audio assets, not copied game scores or recordings.

## 5. Glass / holographic UI language

- Default translucent paper, glass cards, and holographic chips: soft blue, low opacity, subtle blur, fine edge highlight.
- When a work profile is available, tint these surfaces toward the current scene palette while preserving the blue base as a recognizable interface material.
- Glass must remain legible: text contrast is measured against the actual composited surface; blur and glow must not reduce readability.
- Glow is localized and soft. No rapid pulses, strobing, or high-frequency animation.
- Reduced-motion and forced-colour settings take precedence over decorative effects.

## 6. Proposed machine-readable profile

```json
{
  "schema": "nu-reading-experience/1",
  "scope": "scene",
  "authored": false,
  "confidence": 0.78,
  "mood": ["melancholy", "winter", "solitude"],
  "dimensions": {
    "warmth": 0.12,
    "valence": 0.18,
    "arousal": 0.16,
    "luminance": 0.24,
    "saturation": 0.20,
    "softness": 0.82,
    "openness": 0.28,
    "tension": 0.42
  },
  "palette": {
    "light": "#8299ad",
    "surface": "#18232d",
    "ink": "#f4e9d8",
    "accent": "#91aabd",
    "glass": "#8bbbd0",
    "glow": "#9abed0"
  },
  "sound": {
    "mood": "quiet-cold-folk",
    "asset": null,
    "autoplay": false,
    "volume": 0.22
  },
  "transition_ms": 1400
}
```

The example is illustrative, not a preset for a real N.U work. A profile may contain a sound asset only when its rights and source are verified.

## 7. Reader controls

Each channel is independently switchable:
- adaptive light and brightness
- adaptive palette and saturation
- glass tint and glow
- soundscape
- automatic scene adaptation

Provide quick low-vision profiles that only call existing N.U preference controls; they must not create another runtime or preference store. High-contrast retains fixed warm-ivory text on a sufficiently dark surface. Also provide a master **Immersion** switch. Turning it off restores the reader's chosen base appearance and stops sound immediately. Accessibility preferences (reduced motion, forced colours, browser contrast, and reader overrides) always win over the engine.

## 8. Offline model

Offline reading must be opt-in and explicit. Add separate controls for:
- save current work text for offline reading
- save current work images/cover
- save current soundscape
- save the current experience profile and palette
- save all eligible assets for this work

When enabled while online:
1. fetch only same-origin or explicitly allowlisted HTTPS assets;
2. verify successful responses and reasonable content types/sizes;
3. store assets in a versioned Cache Storage namespace;
4. record a per-work manifest and downloaded byte totals;
5. show progress, completion, failure, and storage usage;
6. allow the user to remove one asset or all offline data for a work.

When offline, use only successfully cached assets and cached text. If a soundscape is missing, keep the page readable and silent; never block opening a work. Never cache an external publisher's full book unless its licence and explicit local-edition permission allow it. Do not promise offline access to a remote Medium publication from a metadata card.

## 9. Persian, Arabic, and mixed-script layout

- Keep the reader shell's physical position independent of UI locale.
- Apply direction to the reading content based on the displayed edition, not the navigation language.
- Use `dir="auto"` or equivalent bidi-safe behavior for user-authored headings and mixed-script blocks.
- Never force a Persian heading into `white-space: nowrap`.
- Use logical CSS properties (inline-start/end) and allow long words, URLs, and mixed Latin/Persian strings to wrap.
- Changing interface language must not move the reader drawer to another viewport corner.

## 10. Current implementation boundary

The current site already has a reader settings panel, per-work preference storage, CSS variables for brightness/saturation/contrast, a service worker shell cache, and optional catalogue soundscape metadata. Three additive quick reading profiles are now installed alongside these foundations; this is not yet a completed content-driven adaptive engine.

Still required before claiming this specification is implemented:
- content classifier and scene-level profiles;
- explicit channel toggles and master immersion control;
- asset rights/allowlist and offline download manager;
- per-work offline manifests, progress, quota/error handling, and removal;
- cache strategy for eligible remote content and media;
- verified Persian/Arabic browser testing at narrow and wide widths;
- accessibility checks for contrast, keyboard use, and reduced motion.

## 11. Acceptance checks

- A joyful harvest scene produces warm, bright, soft light and lively but gentle sound direction.
- A grief/winter scene produces cool, dimmer, muted light and quiet cold sound direction.
- A scene transition blends smoothly without changing the text or causing flashes.
- Blue glass is the default; scene palette can tint it without sacrificing contrast.
- Disabling sound stops playback immediately; disabling all immersion restores the reader base.
- A user can select eligible assets online and reopen the same saved work and atmosphere offline.
- Missing audio never prevents reading.
- Persian text stays in the intended reading column; the drawer does not jump to the opposite edge when locale changes.
- No external full text or unlicensed audio is cached.


---

## 12. Canonical integration addendum — one runtime, no parallel engines
**Recorded:** 2026-12-26  
**Status:** OWNER REQUIREMENT / implementation staged; NUGS interface review requested.

### 12.1 Non-duplication rule (mandatory)
This document extends the existing Reading Experience Director. It does not authorize a second reader, translator, speech engine, accessibility runtime, locale store, calendar runtime, weather runtime, audio engine, service worker, bootstrap, or independent preference store.

- Translation and speech are one reader pipeline: resolve the displayed edition first; the speech layer reads that exact resolved edition and its content language.
- Translation must not create a parallel speech copy, separate text tree, hidden translated DOM, or second narration queue.
- One active speech queue only. Page changes, locale/edition changes, closing the reader, or stopping narration cancel the current queue before the next starts.
- Existing app.js reader, locale dictionaries, speech controls, reader settings, and service worker remain canonical. Enhance them in place.
- NUGS remains the owner of its own engine implementations. NU_LIBRARY consumes only a reviewed, documented adapter/event contract; it must not copy the NUGS launcher, game kernel, Engine Hub, native runtime, or a second boot sequence into the public site.
- Any proposed new capability must first be mapped to an existing owner. If an equivalent exists, extend it; do not create another path.
- Before any code change, record the existing canonical file/API to be extended and the duplicate being explicitly avoided. Reject PRs that introduce a second implementation.

### 12.2 Unified language → translation → speech pipeline
1. Determine the actual source language of the work/section.
2. Resolve one display edition: approved translation for the selected locale, otherwise the original edition with its real language clearly identified.
3. Render that edition in the existing reader. Keep original and translation provenance; never label an unreviewed machine translation as approved.
4. Send the exact rendered reader text, content language, paragraph boundaries, and stable work/page identity to the existing speech controller.
5. The same speech controller selects the best supported voice for that language and queues bounded text chunks. It must not speak a different edition from the one on screen.
6. Locale/edition/page changes invalidate the old queue; no overlapping voices or stale callbacks.
7. Accessibility labels, headings, titles, metadata, summaries, controls, and reader content must be exposed through semantic markup and the same read-aloud controls. No autoplay.

### 12.3 Voice identity and expressive direction
The requested voice identity is one consistent, synthetic, androgynous / gender-neutral machine persona (not a rotating set of gendered voices). Its identity remains recognizable across all supported languages.

- The voice is language-capable, not language-agnostic: use a verified voice/model for each displayed content locale. Never claim support for a language until its pronunciation, script, punctuation, and long-text behavior pass QA.
- Preserve one persona across languages where a single multilingual voice model supports it. If a language requires a different provider voice, disclose the fallback and retain the same neutral persona/prosody policy; do not silently substitute an unrelated voice.
- Prosody may adapt to the current passage's authored or confidently inferred reading profile: restrained pace, phrasing, pauses, emphasis, and a bounded pitch/energy envelope. It must not alter words, add emotional interpretation to factual text, exaggerate distress, or stereotype gender/emotion.
- Text emotion and narration are separate channels. A reader can disable expressive adaptation and choose neutral delivery, rate, volume, and pitch where supported.
- The current browser SpeechSynthesis implementation uses voices supplied by the operating system/browser; it does not create or own a bespoke N.U voice. NUGS Audio Engine is environmental/spatial audio, not a TTS engine. A bespoke multilingual persona therefore requires a separately reviewed TTS provider/model or a verified local model, integrated as a provider adapter behind the existing reader speech controller—not a second reader or speech runtime.
- No voice cloning or imitation of a real person. Use an original N.U synthetic voice identity with documented language coverage, rights, privacy, latency, offline behavior, and fallback policy.

### 12.4 Shared world context: clock, calendar, weather, atmosphere
The library should respond to the reader's actual local context and curated N.U dates without inventing environmental facts.

**NUGS source inspection (2026-12-26):**
- `src/world/nu-time-engine.js` v1.1.0 exists. It emits device-local time and IANA timezone; it is not a network-synchronized clock.
- `src/world/nu-earth-engine.js` v1.2.0 exists. It derives a simple local-clock dawn/day/dusk/night presentation proxy; it explicitly does not provide latitude/season-aware solar ephemeris or weather.
- `src/engines/nu-audio-engine.js` v2.0.0 exists. It consumes environment descriptors including weather and day phase and produces spatial/ambient playback policy. It does not itself fetch weather or provide TTS.
- NUGS `ENGINE-REGISTRY.md` and `NU-SPEC-008-spatial-audio-and-environmental-soundscape.md` document these boundaries.
- No calendar observance/event engine or weather-provider/feed implementation was found in the inspected NUGS paths/search. Treat those capabilities as REQUESTED / UNVERIFIED until NUGS supplies a source, code path, API and tests.

**Required shared adapter contract:**
- NUGS to propose one versioned, browser-safe World Context adapter over its existing time/earth/audio owners, plus calendar and weather capability status. No game runtime import.
- Context fields should include timestamp, IANA timezone, locale/calendar preference, day phase, weather condition, temperature/precipitation/wind when actually sourced, source timestamp, freshness, location precision, event IDs, and confidence/provenance.
- Clock defaults to device-local time and timezone. User-selected timezone override may be offered. Never represent the device clock as a trusted network time source.
- Calendar events are selected from a maintained, rights-safe N.U/site event registry and locale-aware public observances. Do not infer religion, identity, or personal beliefs from language or location. Let users choose calendar/observance display preferences.
- Weather requires an explicit location permission or a user-selected city. If no permission/provider is available, show a neutral/local-time-only state; do not infer weather from clock, IP, or the NUGS Earth day-phase proxy.
- Weather and event records must carry source, timestamp, expiry/freshness, locale and fallback metadata. Stale or missing feeds must preserve the last valid display with a clear stale label, or omit the widget safely.
- The existing Reading Experience Director consumes the context and selects restrained visual motifs for time of day, verified weather and relevant dates. It must not add another global atmosphere controller.
- NUGS Audio Engine may supply ambient sound descriptors/assets only through a reviewed bridge. Audio is opt-in, starts only after user gesture, yields to work-specific sound, and obeys mute, volume, reduced-motion/data-saving and accessibility settings. Speech narration and ambience remain separately controllable channels.

### 12.5 Event and occasion presentation
For a verified N.U occasion, public observance or relevant calendar event, the existing page may show a coordinated visual accent and optional soundscape: header/shelf illustration, subtle background motif, event card, and accessible text description. These are content assets, not a new theme engine.

- Use the event's verified date, locale and timezone; define all-day and timed-event behavior explicitly.
- Respect the user's local date and timezone. Avoid a global event being displayed as locally current when date boundaries differ.
- Use original, licensed, public-domain or authorized N.U media only. Every decorative image has meaningful alt text when informative; purely decorative imagery is hidden from assistive technology.
- Provide text-first equivalent and accessible names for every visual/audio cue. Never communicate an event using sound or colour alone.
- No autoplay sound, flashing, strobing, forced animation, or disruptive overlays. Respect reduced motion, contrast and reader focus.
- Event treatment must not displace book covers, shelf geometry, title placement, or reading controls.

### 12.6 Staged implementation and acceptance gates
**Stage A — documented / current:** preserve the existing reader, locale and speech controller; record this non-duplication contract; request NUGS source/API handoff for shared clock, world phase, calendar, weather and ambient audio. No parallel runtime is authorized.

**Stage B — NUGS response and adapter review:** inspect exact source, license/ownership, browser compatibility, lifecycle, APIs, data freshness, location/privacy, and tests. Accept only the smallest adapter over existing NUGS owners. Calendar/weather are not considered delivered until code, source and test evidence exist.

**Stage C — integrate into existing NU_LIBRARY runtime:** connect the approved context adapter to the current Reading Experience Director and existing speech controller. Add one event registry/manifest and locale-aware event rendering within the current page. Update the existing service-worker cache version only when canonical assets change.

**Stage D — voice/provider qualification:** evaluate one original multilingual androgynous synthetic persona through a provider adapter behind the current speech controller. Test all published translation locales; maintain an honest per-language support matrix and safe browser-voice fallback. Do not claim a custom voice until a real model/provider and sample QA are available.

**Stage E — validation:** test one queue/no overlap; same edition on screen and in speech; long passages; Persian/Arabic/RTL and mixed scripts; locale switching; timezone boundaries; calendar dates; weather source/freshness and denied location; audio user gesture/mute; keyboard/screen-reader; reduced motion/forced colours; Chrome 109 fallback; cache update and rollback.

**Release rule:** documentation or a GitHub commit is not deployment or QA. Mark each stage PROPOSED, EXECUTED, or VALIDATED only with evidence. The 15-day site watch must monitor this single canonical implementation and report missing evidence without creating duplicate tasks or runtimes.


---

## 13. Consolidated owner direction — bookshelf, book-opening, complete translation and positive occasions
**Recorded:** 2026-12-26  
**Authority:** latest explicit owner direction; this section resolves any older conflicting presentation notes.  
**Canonical implementation contract:** `docs/READING-EXPERIENCE-CONTRACT.md`.

### 13.1 Resolve prior UI conflict
Older implementation notes described a right-side reader drawer. The owner's latest explicit preference supersedes that presentation: selecting a book opens a centered modal/dialog showing one elegant book object with a refined leather cover and the title visibly printed on the cover. The summary follows the cover and the reader is asked whether to continue. Keep one reader/runtime and one stateful dialog; do not build a parallel reader. RTL, Persian/Arabic, mixed-script, narrow-screen and zoom layouts must keep the book and its title centered and legible.

### 13.2 Shelf and room design
The catalogue must look and behave like a real, carefully arranged library rather than overlapping book-spine cards:
- Books stand on a common baseline within each shelf row.
- Each row's height is calculated from the tallest book in that row.
- Use consistent scale, spine thickness, cover visibility, depth, spacing and stable perspective.
- Prevent collisions, clipping, overlap, floating, excessive gaps and arbitrary decorative rotation.
- Reflow intentionally at desktop/tablet/mobile widths.
- The room and shelf background is warm, intimate, welcoming and quietly futuristic, recognizably N.U. Use coffee, caramel, copper, gold and warm ivory, with the established restrained soft-blue holographic glass. It should feel like a comfortable place to remain and read, not a cold dashboard or a news feed.
- The shared room atmosphere may be subtly content-aware through the existing Reading Experience Director. Book-specific treatment must not damage the shared library identity, cover legibility or shelf geometry.

### 13.3 Translation coverage is an implementation defect until audited
The owner's report that content remains incompletely translated is an unresolved user-facing defect, not a request for another translation subsystem.
- Audit the existing locale dictionaries and catalogue/source records against every visible UI string and every metadata field.
- Audit work editions separately: titles, section/chapter headings, summaries, author/source metadata, keywords, tags and complete authorized text.
- The one existing locale/edition resolver must return one approved display edition. The same resolved edition and content language feed the one existing speech controller.
- Missing or unreviewed translation must be identified honestly and the original source retained; never display a source-language passage as if it were translated.
- Translation completeness is not established by UI dictionaries passing key validation. It requires a source-to-target content coverage report and human review of literary/semantic fidelity.
- Do not claim completion until every published locale has a measured coverage result and the supported edition has been validated.

### 13.4 Positive global occasion layer only
The shared library occasion layer is intentionally celebratory and restorative:
- Eligible: joyful international celebrations, Iranian cultural/national celebrations, and one relevant local/regional positive celebration based on a user-selected location and reputable current internet sources.
- Ineligible: mourning, memorials, tragedies, disasters, conflicts, grief-related and other sad observances. Do not apply a sad or mourning theme to the shared library for these events.
- Use the approved time/calendar/world-context adapter. Verify event date, locale, timezone, recurrence, source, freshness and location relevance. No inferred identity, religion or belief.
- On eligible dates, use attractive but calm coordinated visuals in the existing shelf/room background, lighting, small illustrations and event details. Optional sound remains user-initiated. Never autoplay, flash, strobe or interrupt reading.
- If source data, weather or location is missing or stale, fall back to the neutral warm library atmosphere. Do not invent a local event or weather condition.
- This rule applies to public/global occasion decoration. It does not erase the separate ability of an individual book passage to request a quiet, restrained content-aware reading profile.

### 13.5 Responsibility split and operational order
- The owner communicates product intent and team feedback; the assistant is responsible for translating that intent into site implementation, maintaining one coherent requirement set, verifying actual behavior, and keeping progress visible in the canonical repository.
- NUGS is the technical engineering partner: send it concise implementation questions and source/API requests where specialist engine work is needed. Do not burden the owner with implementation jargon or ask them to design technical interfaces.
- NU_LIBRARY remains the sole owner of its website and integrates reviewed NUGS deliverables into its existing runtime.
- The assistant must not report a requirement as complete merely because it was documented, handed to NUGS, committed, or deployed. Completion requires functional evidence.
- The owner has explicitly instructed that consumed documentation must not be deleted early. Keep the canonical contract/spec and handoff records while implementation is in progress. Only after every relevant requirement has been implemented and validated may obsolete duplicate working documents be removed; preserve the canonical contract and audit/history links.

### 13.6 Immediate unresolved work
1. Inspect and repair the current bookshelf layout and its responsive row-height algorithm.
2. Replace the current reader-drawer presentation with the centered leather-book cover dialog, preserving the existing single reader flow and rights rules.
3. Audit and complete translation coverage across UI, metadata and authorized full-text editions.
4. Obtain NUGS' reviewed shared world-context/occasion adapter; calendar and weather remain unverified until implementation evidence is supplied.
5. Implement positive-only occasion visuals for international, Iranian and selected regional celebrations.
6. Integrate the requested stable multilingual synthetic androgynous voice behind the existing speech controller only after a real provider/model and language QA are available.
7. Validate the entire experience and only then clean superseded duplicate notes.


---

## 14. Implementation log — 2026-12-26
This is an evidence log, not a claim that the full specification is complete.

### Executed in the canonical NU_LIBRARY repository
- Consolidated the owner's latest product direction into this specification and `docs/READING-EXPERIENCE-CONTRACT.md`.
- Reconnected the existing centered book-preview dialog to the real catalogue click path. The existing book-shaped leather-cover treatment and cover title are now used for the preview; an approved local edition exposes the localized continue-reading action, while an external work retains its original-source action.
- Reworked the existing bookshelf renderer to group books into responsive shelf rows. Row count adapts to viewport width and each CSS grid row takes its natural height from its tallest book item. Added warmer shelf-room surfaces and a more tactile leather-cover treatment.
- Added the continue-reading label to all 11 existing locale dictionaries: en, fa, ar, es, fr, hi, ja, ko, pt, ru, zh.
- Changed the existing reader speech button to delegate to the shared accessibility narration controller, avoiding the previous separate single-utterance path. Page-turn stop also delegates to the shared stop control.
- Added approved localized title/summary/description/metadata-field resolution to shelf search and book preview when such reviewed translation fields actually exist.
- Bumped the existing service-worker cache namespace from v19 to v20 so the changed shell is not held behind the previous cache.
- Opened NUGS engineering issue #39, linked to the detailed private handoff in Box-Internal_Fund-.

### Validation evidence
- GitHub Actions run 119, `N.U Library validation`, completed successfully on commit `7d40f1d4dbd35262f27376847311233de910fe8f`.
- JavaScript syntax validation passed.
- Site structure, required assets, locale-key completeness and service-worker shell validation passed.
- This automated validation does not test the rendered visual result in a real browser, verify the live Pages deployment, or certify translation fidelity/content completeness.

### Still open — do not mark complete
- The public index currently supplies titles, source URLs and review statuses for its works, but does not supply complete summaries, keywords, tags, category/author/language metadata and reviewed translations for every work. The local curated catalogue is empty. Do not invent missing metadata; enrich the authoritative source records after source review and rights checks.
- Full translations of the 11 locale UI surfaces and authorized book texts have not been audited or completed. Some reader, accessibility, offline and news controls remain hard-coded or not fully localized.
- The book preview summary is only as complete as the metadata supplied for that work; missing summaries remain a content-ingestion task.
- N.U-owned source/support consent sequence is not yet fully implemented.
- Calendar/occasion and verified weather adapter remain pending NUGS response. Only positive celebrations are eligible for global occasion theming; mourning/sad events are excluded.
- Custom multilingual androgynous synthetic TTS persona is not implemented. Browser voices remain OS/browser supplied; only one existing narration queue is used by the current UI controls.
- Full sensory adaptation, occasion assets, sound bridge, offline per-work download management, screen-reader/low-vision QA, Chrome 109 manual testing and live Pages verification remain open.

### Documentation retention
Keep this canonical specification, the Reading Experience Contract and the linked NUGS handoff while implementation is open. Do not delete consumed requirements yet. After every applicable requirement passes functional and live validation, remove only superseded duplicate working notes; preserve this contract and the audit trail.

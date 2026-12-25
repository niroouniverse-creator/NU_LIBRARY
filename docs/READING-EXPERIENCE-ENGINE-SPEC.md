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

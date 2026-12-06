# Design System Specification — Sahra Raditiya Fadillah Portfolio (V5 Editorial Engineering Studio)

## 1. Aesthetic Direction & Chromatic Pacing
V5 is a theatrical, multi-chapter editorial engineering studio inspired by the architectural pacing, tactile print grain, cutout depth sandwich, living bento tiles, pop-up project folders, proportional metro timeline, sticky stacking workbench deck, and Mad-Libs letter composer of modern studio portfolios — engineered from scratch in an original Tri-Tone palette for Sahra Raditiya Fadillah:

1. **Warm Lab Stone (`#E5E3DC` / `#F3F1EA`)** — Home, Research, Credentials
2. **Royal Signal Cobalt (`#0F3CC9` / `#092687`)** — Capabilities, Contact
3. **Anechoic Obsidian (`#090C11` / `#111722`)** — Work, About, Slide-Over Navigation Drawer

Supporting accents (all contrast-verified WCAG AA/AAA via `contrast-check.py`):
- Signal Sky `#6DA3FF` / Ice Sky `#DCE8FF`
- Mustard Gold `#F2C84B` (paired strictly with `#0B0F17` obsidian ink)
- Vermilion Signal `#FF785A` / `#C42F16`

## 2. Typography
- **Display**: `Bricolage Grotesque` (700–800, tight negative tracking `-0.04em` to `-0.055em`)
- **Body**: `Instrument Sans` (400–700)
- **Editorial Contrast Serif**: `Instrument Serif` (italic/regular for About hero & Contact live Mad-Libs quote)
- **Technical Mono**: `JetBrains Mono` (telemetry labels, VSWR readouts, DOI identifiers, Credential IDs, WIB clock)

## 3. Chapter Architecture (7 Chapters)
- `01 HOME` (Warm Lab Stone): Crisp typewriter boot intro, RF wavefront canvas, 4-layer B&W cutout portrait depth sandwich (`portrait-cutout.png`), Braille-scrambling engineering roles.
- `02 CAPABILITIES` (Royal Signal Cobalt): Dot-field canvas, spinning metallic chrome asterisk SVG, seamless marquee, 6-tile curated multi-tone animated living bento, 4-step method + clickable documentary lab/PkM photos.
- `03 WORK` (Anechoic Obsidian): 5 interactive pop-up opening folders with per-project chromatic morphing stage cards (RBM Bimbel real Desktop + Mobile captures, 40 cm draggable aluminum Slotted Line + oscilloscope SVG, JAIC live Wireless TCP simulator, PkM SMKN 1 Cibatu & HKI, Deep Learning & ICDSG 2026) + double criss-crossing diagonal X-ribbon.
- `04 RESEARCH` (Warm Lab Stone): Filterable & searchable 6-item publications & HKI ledger with 1-click IEEE citation copy, slanted velocity band, exclusive FAQ accordion.
- `05 ABOUT` (Anechoic Obsidian): Topographic contour canvas, serif/sans editorial header, 3D holographic tilt `3:4` portrait card, live WIB clock, proportional 2021–2026 metro timeline, sticky stacking 3-card color-coded workbench deck.
- `06 CREDENTIALS` (Warm Lab Stone): 3-frame museum certificate exhibition wall with native `<dialog>` Lightbox + searchable 11-item verified credentials ledger.
- `07 CONTACT` (Royal Signal Cobalt): Act I monolithic `SAHRA` signal aperture chamber + Act II live editorial Mad-Libs letter composer (WhatsApp/Email dispatch, Copy Email, CV EN/ID & Monograph PDF downloads).

## 4. Navigation & Hosting
- Minimal 58px adaptive top chrome switching ink/surface dynamically via `html[data-nav-tone]`, paired with a 600px obsidian slide-over drawer offering `Chapter Mode` (with scroll-pull tension transitions & stepper rail) and `Full Scroll` mode (auto-enabled below 960px).
- Built with Vite (`base: './'`) for portable relative-path deployment on GitHub Pages.

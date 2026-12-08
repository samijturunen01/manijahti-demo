# PROJECT STATUS – Manijahti Oy

_Keep this file current at every milestone (Master Prompt §20). A new session must be able to
continue from this file alone._

| | |
|---|---|
| Target company | Manijahti Oy (Y-tunnus 1892792-0), Joensuu |
| Original website | https://www.manijahti.fi/ (frameset, updated 4.4.2023) |
| Package | apollo |
| Languages | fi |
| Mode | demo |
| Repository | https://github.com/samijturunen01/manijahti-demo |
| Live demo | https://samijturunen01.github.io/manijahti-demo/ |
| Starter | Hades Design Technical Starter v2.4.1, initialised 2026-12-08 |

## Project-specific requirements and user instructions

- Build the standard Apollo package (Prompt.md, no module). No extra user instructions.
- Local test port: another project's preview server occupied 4351 during this session, so tests were
  run with `E2E_PORT=4461 npm run validate` and the preview with `node scripts/serve-dist.mjs --port 4460`.

## Conversion strategy

Primary goal: a phone call to Jussi Tahvanainen (0500 182 281) – the company sells by phone.
Secondary: quote/order form (service preselected per page), e-mail, directions; drivers by phone.
Segments: asphalt contractors, construction companies & municipalities, private gravel buyers,
drivers. Details: `docs/CONVERSION_STRATEGY.md`, measurement: `docs/CONVERSION_MEASUREMENT.md`.

## Brand kit

- **Logo colours** (measured with `npm run brand:colors` from `source-assets/original/brand/manijahti-header-logo.jpg`, cropped to the letters): gold **#D6BB55** (letters), letter-edge silver **#C2B7A1** / #CDC19D, background black **#050506**, gradient grey **#565656**. The logo was designed for a black background → dark base site.
- **Colour tokens** (`src/styles/index.css`): `coal #0c0b08` (logo black warmed toward gold), `coal-2 #17150f`, `coal-3 #2a2720` (derived), `gold #d6bb55` (logo), `gold-hi #e6d07a` (derived hover), `gold-deep #6b5714` (derived, gold text on light 6.2:1), `silver #c2b7a1` (logo edge, muted text on coal 9.9:1), `ash #8e8573` (derived), `bone #f5f1e6` / `bone-2 #ebe5d4` / `line #d6cdb8` (neutrals tinted toward gold), `steel #5c574b` (logo grey warmed, 6.4:1 on bone), `signal #e0262b` (red of the warning stripes on the fleet's grilles – decorative only).
- **Fonts**: Jost (display, upper case, 600–700) echoes the geometric Century-Gothic-like wordmark (round O, pointed A with low bar, splayed M); Archivo (body) – a sturdy grotesque with good Finnish glyphs.
- **Motif**: the lean of the M's outer legs (8.9°, tan ≈ 0.157, measured from the traced logo) → photo frames, buttons and gold rules cut at that angle ("lean"); the A's legs (20.6°) → the A-chevron list marker. Warning stripe (red/gold) from the grilles as section dividers.
- **Brand in the wild**: black Scanias with "MANIJAHTI OY" on the door/visor, red-yellow chevron stripes on the grilles, amber beacons; black caps with a gold embroidered MANIJAHTI (a newer oblique variant of the wordmark); yellow Volvo machines with MANIJAHTI on the counterweight; an old green advert with a pig mascot (not used).
- **Voice**: Facebook posts in relaxed North Karelian/Savo dialect, first person, "sie"; humour; slogans "Savussa ei saa olla katkoja" (profile bio) and "Mis sie tarviit sorroo soita jussille". The site uses standard Finnish, "sinä", the company as "me"/"Manijahti", and keeps the owner's phrases in the gravel section and the closing bands.

## Creative direction

Concept **"Kultakonvoi"** – the black-and-gold fleet as a convoy.

- **Hero composition**: inventory ≈ 25 usable own phone photos (mostly 1536 × 2048 portrait, three 2048 px landscapes); the proof is the volume and variety of the fleet (trucks, excavator, crane, low-loader, winter trucks). Candidates: (A) full-bleed `scania-yhdistelma-talvi` (2048 × 1152, name on the door) with text over – lost: a single photo cannot show the variety, the truck fills the side where text would go, and it would need 2× enlargement; (B) **oversized headline + lead/CTAs, then a band of five leaning portrait frames ("convoy")** – **chosen**: shows variety, uses the portrait photos at their native resolution, keeps H1/CTA first; (C) text left, one photo right – lost: single photo, generic. No photo was enlarged.
- **Signature moment**: on a fresh home load the five convoy frames roll in from the left (clip-path along the M-lean, staggered 95 ms, photo slides inside) and the gold dashed road line draws itself – ≈1.1–1.4 s, once; H1, lead, buttons and nav are never animated. `endIntro()` after 1.5 s. Reduced motion: final state.
- **Scroll reveals**: photos wipe open from the left along the lean (no vertical motion); text is never faded.
- **Logo in hero**: the logo is in the header only (no logo/frame in the hero); a test checks it stays fully inside the header at all sizes.

## Current phase

Phase 13–14: deployed; handover.

## Completed

- Research (website, PRH, Google profile, Facebook 2 years + 216 photos), brand kit, traced SVG logo, favicon, OG image, theme colour.
- Pages: Etusivu, Palvelut, 4 service pages, Kalusto (list + gallery with viewer), Yritys, Yhteystiedot (form first, map click-to-load), Tietosuojaseloste, 404.
- Service selector with equal height and mouse hover preview; quote form with conditional fields and `?palvelu=` preselection; mobile call bar.
- Docs: CONTENT_SOURCES, ASSET_PROVENANCE, IMAGE_REPLACEMENT_LIST, CONVERSION_STRATEGY, CONVERSION_MEASUREMENT, REDESIGN_IMPROVEMENTS (.md + .pdf, visually inspected).

## Remaining / production

- Customer confirmations listed in `docs/CONTENT_SOURCES.md` (fleet list, customer names, RALA/Luotettava Kumppani, address type, landline, quarry, Manitaksi, retention period).
- Production: domain/DNS, HTTPS, Apps Script + invisible Turnstile (`npm run turnstile -- create`), privacy notice approval, analytics with consent, refresh Google rating/review.

## Known issues

- None blocking. The fleet totals come from the old site (4/2023) and need confirmation.

## Asset permissions

Logo and all photos are the company's own (website, Facebook profile) – covered by the user's authorisation. Plates, cab codes and drivers' names blurred. No stock, no AI images, no third-party logos.

## Testing status

`E2E_PORT=4461 npm run validate`: lint, typecheck, 141 unit tests, build, check-dist (0 errors/warnings), check-secrets, 156 browser tests – all pass (8.12.2026).

## Next recommended action

Present the demo and the PDF report to the customer; collect the confirmations above.

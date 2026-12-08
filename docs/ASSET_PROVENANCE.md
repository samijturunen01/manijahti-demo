# Asset provenance – Manijahti Oy

Internal document. Checked 8.12.2026. The user has confirmed permission to use and publish the
company's logo, branding and authorised company photographs for this demo (Master Prompt §8).

## Logo and brand

| Local file | Source | Platform | Description | Rights |
|---|---|---|---|---|
| `public/brand/logo.svg` | https://www.manijahti.fi/top_back.jpg (760 × 140, letters ≈ 50 px tall) | Company website | Gold wordmark "MANIJAHTI OY". Denoised (upscaled, smoothed, thresholded on the red channel) and traced with `npm run brand:trace` (potrace); compared with the original – counters open, proportions kept. Not redrawn. | Company logo – authorised |
| `public/favicon.svg` | from `logo.svg` (letter M) | `npm run brand:assets` | Gold M on coal | Company logo |
| `public/brand/og.jpg` | `logo.svg` + crop of `scania-yhdistelma-talvi.jpg` | `npm run brand:assets` | Share image 1200 × 630 | Company material |
| `source-assets/original/brand/manijahti-header-logo.jpg` | https://www.manijahti.fi/top_back.jpg | Company website | Original header (reference for the trace and the brand check) | Company logo |
| `source-assets/original/brand/manijahti-old-ad.jpg` | https://www.manijahti.fi/ilmo.jpg | Company website | Old advert (green logo, pig mascot, Pyhäselkä) – reference only, not published | Company material |

No third-party brand logos are used. Customer names (Savon Kuljetus, NCC, …) appear as text only.

## Photographs

All photos were posted by the company's own Facebook profile https://www.facebook.com/manijahti.oy
(authorised company photographs, §2/§8). Collected 8.12.2026 with the starter's photo collector
(bundles `manijahti-facebook-1/2.fbbundle`, unpacked to the git-ignored `source-assets/facebook-raw/`).
Licence plates, cab registration codes, a machine registration code and a driver's first name on
windscreens were blurred with `npm run photos:prepare` (regions in `photos.config.mjs`) and checked
visually at 100 %. No photo was enlarged (no Real-ESRGAN). People in the photos are small and not
identifiable. Usage: see `images.config.mjs` and the page components.

| Local file (`source-assets/original/facebook/`) | Raw file (size) | Facebook photo | Personal data |
|---|---|---|---|
| `scania-r730-ovi-auki.jpg` | manijahti-fb2-143.jpg (1536×2048) | https://www.facebook.com/photo/?fbid=1404757646614664 | 1 region(s) blurred |
| `scania-lavetti-uusi-asfaltti.jpg` | manijahti-fb-002.jpg (1536×2048) | https://www.facebook.com/photo/?fbid=2563689984054752 | 1 region(s) blurred |
| `kaivinkone-volvo-ew160d.jpg` | manijahti-fb-057.jpg (1536×2048) | https://www.facebook.com/photo/?fbid=1862531700837254 | 1 region(s) blurred |
| `nosturi-mastonpystytys.jpg` | manijahti-fb-094.jpg (1374×2048) | https://www.facebook.com/photo/?fbid=1709047759518983 | 1 region(s) blurred |
| `scania-r730-kesa.jpg` | manijahti-fb-099.jpg (1536×2048) | https://www.facebook.com/photo/?fbid=1689140964842996 | 3 region(s) blurred |
| `scania-yhdistelma-talvi.jpg` | manijahti-fb2-151.jpg (2048×1152) | https://www.facebook.com/photo/?fbid=1343500772740352 | 2 region(s) blurred |
| `turvekuormaus-aamu.jpg` | manijahti-fb-111.jpg (2048×1536) | https://www.facebook.com/photo/?fbid=1616393392117754 | 2 region(s) blurred |
| `nosturiauto-asfalttiasema.jpg` | manijahti-fb2-146.jpg (1296×1920) | https://www.facebook.com/photo/?fbid=1390317368058692 | none needed |
| `nosturiauto-asfalttiasema-2.jpg` | manijahti-fb2-166.jpg (960×720) | https://www.facebook.com/photo/?fbid=1195134904243607 | none needed |
| `lavetti-soramonttu.jpg` | manijahti-fb-087.jpg (1536×2048) | https://www.facebook.com/photo/?fbid=1712507782506314 | 1 region(s) blurred |
| `murskaus-yolla.jpg` | manijahti-fb-029.jpg (1536×2048) | https://www.facebook.com/photo/?fbid=2010432529380503 | none needed |
| `murskaus-talvella.jpg` | manijahti-fb-068.jpg (1536×2048) | https://www.facebook.com/photo/?fbid=1797084910715267 | none needed |
| `soramonttu-kasat.jpg` | manijahti-fb2-210.jpg (1072×1440) | https://www.facebook.com/photo/?fbid=984823971941369 | none needed |
| `kuormaus-pyorakuormaajasta.jpg` | manijahti-fb-018.jpg (736×1000) | https://www.facebook.com/photo/?fbid=2124609691296119 | none needed |
| `kaivinkone-volvo-tela.jpg` | manijahti-fb-055.jpg (1536×2048) | https://www.facebook.com/photo/?fbid=1862531807503910 | none needed |
| `tiehoyla-soratie.jpg` | manijahti-fb-038.jpg (1536×2048) | https://www.facebook.com/photo/?fbid=1959469664476790 | none needed |
| `scania-harja-hiekoitin.jpg` | manijahti-fb-060.jpg (1536×2048) | https://www.facebook.com/photo/?fbid=1852831258473965 | 1 region(s) blurred |
| `scania-aura-hiekoitin.jpg` | manijahti-fb-088.jpg (1536×2048) | https://www.facebook.com/photo/?fbid=1712501192506973 | 2 region(s) blurred |
| `manijahti-lippikset.jpg` | manijahti-fb-004.jpg (1536×2048) | https://www.facebook.com/photo/?fbid=2470070223416729 | none needed |
| `scania-r730-lavetti-tiehoyla.jpg` | manijahti-fb2-140.jpg (1536×2048) | https://www.facebook.com/photo/?fbid=1417905348633227 | 2 region(s) blurred |
| `scania-r730-piha.jpg` | manijahti-fb-019.jpg (736×1000) | https://www.facebook.com/photo/?fbid=2113429669080788 | 3 region(s) blurred |
| `nosturiauto-puomi-ylhaalla.jpg` | manijahti-fb2-185.jpg (1096×1600) | https://www.facebook.com/photo/?fbid=1149365098820588 | 1 region(s) blurred |
| `tiehoyla-talvi.jpg` | manijahti-fb2-193.jpg (1072×1440) | https://www.facebook.com/photo/?fbid=1105523863204712 | none needed |
| `scania-r580-talvi-ilta.jpg` | manijahti-fb2-152.jpg (1536×2048) | https://www.facebook.com/photo/?fbid=1330078954082534 | 1 region(s) blurred |

`nosturiauto-asfalttiasema.jpg` is cropped 80 px from the left in `images.config.mjs` (a finger in the original).

## Not used

- Photos from the old website (≈300 px wide) – too small; the same subjects are covered by larger Facebook photos.
- Facebook photos of other companies' vehicles, private life, screenshots, vehicles for sale and accident photos.
- Photos posted by other people (comments, tags) – none used.

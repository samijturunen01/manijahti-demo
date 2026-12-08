/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 *
 * Every photo is the company's own, posted on its Facebook profile; plates and personal data were
 * blurred with `npm run photos:prepare` (photos.config.mjs). Sources: docs/ASSET_PROVENANCE.md.
 * Most are 1536 × 2048 phone photos, so the widths stop at the original size (never upscaled).
 */
const portrait = [360, 540, 760, 1080, 1536]
const landscape = [640, 960, 1400, 2048]
const f = (name) => `source-assets/original/facebook/${name}.jpg`

export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  /** Phone photos with fine texture (gravel, asphalt, snow) keep their detail at 82. */
  quality: 82,
  images: {
    'scania-r730-ovi-auki': { file: f('scania-r730-ovi-auki'), widths: portrait },
    'scania-lavetti-uusi-asfaltti': { file: f('scania-lavetti-uusi-asfaltti'), widths: portrait },
    'kaivinkone-volvo-ew160d': { file: f('kaivinkone-volvo-ew160d'), widths: portrait },
    'nosturi-mastonpystytys': { file: f('nosturi-mastonpystytys'), widths: [360, 540, 760, 1080, 1374] },
    'scania-r730-kesa': { file: f('scania-r730-kesa'), widths: portrait },
    'scania-yhdistelma-talvi': { file: f('scania-yhdistelma-talvi'), widths: landscape },
    'turvekuormaus-aamu': { file: f('turvekuormaus-aamu'), widths: landscape },
    // A finger covers the left edge of the original: cropped out.
    'nosturiauto-asfalttiasema': { file: f('nosturiauto-asfalttiasema'), widths: [360, 540, 760, 1080], crop: [80, 0, 1216, 1920] },
    'nosturiauto-asfalttiasema-2': { file: f('nosturiauto-asfalttiasema-2'), widths: [480, 720, 960] },
    'lavetti-soramonttu': { file: f('lavetti-soramonttu'), widths: portrait },
    'murskaus-yolla': { file: f('murskaus-yolla'), widths: portrait },
    'murskaus-talvella': { file: f('murskaus-talvella'), widths: portrait },
    'soramonttu-kasat': { file: f('soramonttu-kasat'), widths: [360, 540, 760, 1072] },
    'kuormaus-pyorakuormaajasta': { file: f('kuormaus-pyorakuormaajasta'), widths: [360, 540, 736] },
    'kaivinkone-volvo-tela': { file: f('kaivinkone-volvo-tela'), widths: portrait },
    'tiehoyla-soratie': { file: f('tiehoyla-soratie'), widths: portrait },
    'scania-harja-hiekoitin': { file: f('scania-harja-hiekoitin'), widths: portrait },
    'scania-aura-hiekoitin': { file: f('scania-aura-hiekoitin'), widths: portrait },
    'manijahti-lippikset': { file: f('manijahti-lippikset'), widths: portrait },
    'scania-r730-lavetti-tiehoyla': { file: f('scania-r730-lavetti-tiehoyla'), widths: portrait },
    'scania-r730-piha': { file: f('scania-r730-piha'), widths: [360, 540, 736] },
    'nosturiauto-puomi-ylhaalla': { file: f('nosturiauto-puomi-ylhaalla'), widths: [360, 540, 760, 1096] },
    'tiehoyla-talvi': { file: f('tiehoyla-talvi'), widths: [360, 540, 760, 1072] },
    'scania-r580-talvi-ilta': { file: f('scania-r580-talvi-ilta'), widths: portrait },
  },
}

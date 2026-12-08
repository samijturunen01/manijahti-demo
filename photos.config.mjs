/**
 * Photos to prepare (npm run photos:prepare): copies the chosen raw photos from the git-ignored
 * source-assets/facebook-raw/ to source-assets/original/ with descriptive names, blurring licence
 * plates, machine registration codes and drivers' names first (Prompt.md §2 and §8).
 *
 * All photos were posted by the company's own Facebook profile (facebook.com/manijahti.oy);
 * sources in docs/ASSET_PROVENANCE.md. Regions are [x0, y0, x1, y1] in source pixels.
 */
export default {
  from: 'source-assets/facebook-raw',
  to: 'source-assets/original',
  photos: [
    // Black Scania R730 with "Kuljetusliike MANIJAHTI OY" on the door – plate KUM-… blurred.
    { from: 'manijahti-fb2-143.jpg', to: 'facebook/scania-r730-ovi-auki.jpg', blur: [[1070, 1290, 1290, 1405]] },
    // Black Scania + low-loader with a road roller on freshly paved asphalt.
    { from: 'manijahti-fb-002.jpg', to: 'facebook/scania-lavetti-uusi-asfaltti.jpg', blur: [[255, 1010, 335, 1052]] },
    // Volvo EW160D wheeled excavator with MANIJAHTI on the counterweight – machine code blurred.
    { from: 'manijahti-fb-057.jpg', to: 'facebook/kaivinkone-volvo-ew160d.jpg', blur: [[680, 565, 815, 625]] },
    // Crane truck erecting a lattice mast.
    { from: 'manijahti-fb-094.jpg', to: 'facebook/nosturi-mastonpystytys.jpg', blur: [[1125, 1765, 1200, 1810]] },
    // Black Scania R730 tipper in summer – plate, cab code and driver's name blurred.
    { from: 'manijahti-fb-099.jpg', to: 'facebook/scania-r730-kesa.jpg', blur: [[490, 1260, 625, 1330], [975, 560, 1060, 625], [700, 790, 800, 840]] },
    // Black Scania 164 "MANIJAHTI OY" with full trailer in winter (landscape).
    { from: 'manijahti-fb2-151.jpg', to: 'facebook/scania-yhdistelma-talvi.jpg', blur: [[125, 730, 210, 785], [515, 300, 605, 345]] },
    // Peat loading at dawn: truck-trailer and wheel loader (landscape).
    { from: 'manijahti-fb-111.jpg', to: 'facebook/turvekuormaus-aamu.jpg', blur: [[460, 1050, 525, 1085], [1020, 920, 1085, 960]] },
    // White "MANIJAHTI OY" crane tractor at an asphalt plant (no plate visible).
    { from: 'manijahti-fb2-146.jpg', to: 'facebook/nosturiauto-asfalttiasema.jpg' },
    // Crane truck at an asphalt plant (no plate visible).
    { from: 'manijahti-fb2-166.jpg', to: 'facebook/nosturiauto-asfalttiasema-2.jpg' },
    // Red low-bed trailer in a gravel pit – side marking blurred to be safe.
    { from: 'manijahti-fb-087.jpg', to: 'facebook/lavetti-soramonttu.jpg', blur: [[890, 980, 970, 1015]] },
    // Crushing at night: crushed rock pile under work lights.
    { from: 'manijahti-fb-029.jpg', to: 'facebook/murskaus-yolla.jpg' },
    // Mobile crushing plant in winter.
    { from: 'manijahti-fb-068.jpg', to: 'facebook/murskaus-talvella.jpg' },
    // Gravel pit with stockpiles and a dumper.
    { from: 'manijahti-fb2-210.jpg', to: 'facebook/soramonttu-kasat.jpg' },
    // Loading a truck from the wheel loader cab.
    { from: 'manijahti-fb-018.jpg', to: 'facebook/kuormaus-pyorakuormaajasta.jpg' },
    // Volvo tracked excavator on a building site.
    { from: 'manijahti-fb-055.jpg', to: 'facebook/kaivinkone-volvo-tela.jpg' },
    // Road grader on a gravel road.
    { from: 'manijahti-fb-038.jpg', to: 'facebook/tiehoyla-soratie.jpg' },
    // Black Scania with front sweeper and sander.
    { from: 'manijahti-fb-060.jpg', to: 'facebook/scania-harja-hiekoitin.jpg', blur: [[695, 985, 790, 1035]] },
    // Black Scania with V-plough and sander, white crane Scania behind.
    { from: 'manijahti-fb-088.jpg', to: 'facebook/scania-aura-hiekoitin.jpg', blur: [[635, 945, 735, 995], [240, 895, 325, 940]] },
    // Black caps with the gold MANIJAHTI embroidery (brand in the wild).
    { from: 'manijahti-fb-004.jpg', to: 'facebook/manijahti-lippikset.jpg' },
    // Black Scania R730 + low-loader carrying a grader – plate and driver's name blurred.
    { from: 'manijahti-fb2-140.jpg', to: 'facebook/scania-r730-lavetti-tiehoyla.jpg', blur: [[320, 1298, 460, 1360], [500, 875, 610, 925]] },
    // Black Scania R730 with bull bar and trailer in the yard.
    { from: 'manijahti-fb-019.jpg', to: 'facebook/scania-r730-piha.jpg', blur: [[88, 618, 150, 650], [312, 325, 352, 350], [175, 415, 222, 440]] },
    // White Scania with a long-reach crane.
    { from: 'manijahti-fb2-185.jpg', to: 'facebook/nosturiauto-puomi-ylhaalla.jpg', blur: [[200, 1385, 285, 1430]] },
    // Road grader in snow.
    { from: 'manijahti-fb2-193.jpg', to: 'facebook/tiehoyla-talvi.jpg' },
    // Scania R580 "MANIJAHTI OY" at dusk on a snowy road.
    { from: 'manijahti-fb2-152.jpg', to: 'facebook/scania-r580-talvi-ilta.jpg', blur: [[970, 1235, 1115, 1295]] },
  ],
}

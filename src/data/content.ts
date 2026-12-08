/**
 * MANIJAHTI – verified content in one place. Every fact here has a source in
 * docs/CONTENT_SOURCES.md (old website 4.4.2023, PRH/YTJ, Google Business Profile, the company's
 * own Facebook posts 2025–2026). Pure data: src/routes.ts imports it, so keep it free of build
 * constants and React.
 */

export const PLACE_ID = 'ChIJC9W6a-iOm0YRe6CZC9FKUmA'

export const links = {
  facebook: 'https://www.facebook.com/manijahti.oy',
  maps: `https://www.google.com/maps/search/?api=1&query=Manijahti%20Oy&query_place_id=${PLACE_ID}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=Manijahti%20Oy&destination_place_id=${PLACE_ID}`,
  reviews: `https://search.google.com/local/reviews?placeid=${PLACE_ID}`,
  mapEmbed: 'https://www.google.com/maps?q=Manijahti%20Oy,%20Koposenniemenkuja%202,%2082220%20Niittylahti&z=13&output=embed',
} as const

/** Owner and contact person (old website, Facebook profile). */
export const owner = { name: 'Jussi Tahvanainen', firstName: 'Jussi' } as const

/** Google Business Profile, checked 8.12.2026. Only 4–5 star reviews with text are quoted. */
export const google = {
  rating: '5,0',
  count: 3,
  checked: '8.12.2026',
  quotes: [{ text: 'Hyvä rehti paikka.', author: 'Pentti K.', stars: 5, when: '5/2022' }],
} as const

/** Main customers named on the company's own website (updated 4.4.2023). */
export const customers = [
  'Savon Kuljetus Oy',
  'Pielisen Betoni Oy',
  'NCC Industry',
  'Peab Oy',
  'Neova Oy',
  'Joensuun kaupunki',
  'Asfalttikallio Oy',
  'YIT',
  'Agco Suomi Oy',
] as const

export type ServiceId = 'asfaltti' | 'murske' | 'maanrakennus' | 'talvi'

export interface Service {
  id: ServiceId
  route: string
  path: string
  /** Short name for navigation, tabs and the form. */
  name: string
  /** Service-page H1. */
  title: string
  /** One-line customer benefit. */
  promise: string
  summary: string
  who: string
  jobs: readonly string[]
  image: string
  imageAlt: string
  /** Form preselection value (src/forms.ts serviceOptions). */
  formValue: string
}

export const services: readonly Service[] = [
  {
    id: 'asfaltti',
    route: 'service-asfaltti',
    path: '/palvelut/asfalttikuljetukset',
    name: 'Asfalttikuljetukset',
    title: 'Asfalttikuljetukset ja asfalttikoneiden siirrot',
    promise: 'Massa liikkuu asemalta levittimelle tasaisesti, vuoro toisensa perään.',
    summary:
      'Kesäisin Manijahdin kuorma-autot ajavat pääasiassa asfaltointityömailla. Kourulava- ja automaattikasettiautot pitävät levittimen syötössä, ja omilla lavettiyhdistelmillä siirrämme asfalttikoneet ja jyrät työmaalta toiselle.',
    who: 'Asfalttiurakoitsijoille, tienrakentajille ja kunnille – yksittäisestä työmaasta koko kauden ajoihin.',
    jobs: [
      'Asfalttimassan ajo kourulava-automaattikaseteilla',
      'Eristetyt kourulavat massan lämmön pitämiseen',
      'Asfalttikoneiden ja jyrien siirrot lavetilla',
      'Jyrsintäkuormien ajo',
      'Ajot tarvittaessa kahdessa vuorossa',
      'Työmaat Joensuussa ja muualla Suomessa',
    ],
    image: 'scania-lavetti-uusi-asfaltti',
    imageAlt: 'Musta Scania ja lavetilla kuljetettava jyrä vasta asfaltoidulla kadulla syksyllä',
    formValue: 'asfaltti',
  },
  {
    id: 'murske',
    route: 'service-murske',
    path: '/palvelut/sora-ja-murske',
    name: 'Sora ja murske',
    title: 'Sora, sepeli ja kalliomurske perille toimitettuna',
    promise: 'CE-merkittyä kalliomursketta omalta louhokselta – ja kuorma suoraan sinne, minne sitä tarvitaan.',
    summary:
      'Toimitamme CE-merkittyä kalliomursketta omalta louhokseltamme sekä sorat ja sepelit kuorma-autolla perille. Samalla kalustolla hoituvat myös maansiirrot: maa-ainekset pois työmaalta ja täytöt tilalle.',
    who: 'Yksityisille pihan, ajotien ja pohjien tekijöille sekä rakennusliikkeille ja urakoitsijoille.',
    jobs: [
      'CE-merkitty kalliomurske omalta louhokselta',
      'Sorat ja sepelit kotipihaan tai työmaalle',
      'Maansiirto- ja maa-aineskuljetukset',
      'Täyttömaat ja kaivumaiden poisajo',
      'Kuormaus pyöräkuormaajalla',
      'Toimitus Joensuun seudulla ja kauempanakin',
    ],
    image: 'murskaus-yolla',
    imageAlt: 'Murskauslaitos valaistuna talviyönä ja korkea kasa tummaa kalliomursketta',
    formValue: 'murske',
  },
  {
    id: 'maanrakennus',
    route: 'service-maanrakennus',
    path: '/palvelut/maanrakennus-ja-nosturityot',
    name: 'Maanrakennus ja nosturityöt',
    title: 'Maanrakennus, kaivinkone- ja nosturityöt',
    promise: 'Kaivinkone, kuormaaja, tiehöylä ja nosturiauto samasta numerosta.',
    summary:
      'Maanrakennustöihin meillä on kaivinkoneet, pyöräkuormaajat ja tiehöylä, nostoihin nosturiautot ja koneiden siirtoihin omat lavetit. Kesäisin traktorit tekevät kunnallisteknisiä töitä vesikärryjen, harjojen ja puominiittomurskaimen kanssa.',
    who: 'Rakennuttajille, kunnille, urakoitsijoille ja yksityisille, joiden työmaalla tarvitaan konetta ja kuljettajaa.',
    jobs: [
      'Kaivinkonetyöt tela- ja pyöräalustaisella koneella',
      'Pyöräkuormaaja- ja tiehöylätyöt',
      'Nosturiautotyöt ja nostot työmaalla',
      'Koneiden ja laitteiden siirrot lavetilla',
      'Traktorityöt: harjaus, vedenajo, tienvarsien niitto',
      'Kunnallistekniset työt',
    ],
    image: 'kaivinkone-volvo-ew160d',
    imageAlt: 'Keltainen Volvo EW160D -pyöräkaivinkone, jonka vastapainossa lukee Manijahti Oy',
    formValue: 'maanrakennus',
  },
  {
    id: 'talvi',
    route: 'service-talvi',
    path: '/palvelut/talvikunnossapito',
    name: 'Talvikunnossapito',
    title: 'Talvikunnossapito sekä turve- ja hakekuljetukset',
    promise: 'Kun lunta tulee, kalusto ei jää talliin.',
    summary:
      'Talvisin Manijahdin kalusto liikkuu tienhoitotehtävissä sekä turpeen ja metsähakkeen kuljetuksissa. Autoissa on aura- ja tienhoitovarustus, ja apuna ovat tiehöylä, hiekoittimet ja harjat.',
    who: 'Tienpitäjille, kunnille ja urakoitsijoille sekä energialaitosten turve- ja hakeajoihin.',
    jobs: [
      'Tienhoito ja auraus kuorma-autoilla',
      'Hiekoitus ja harjaus',
      'Tiehöylä lumi- ja jäätöihin',
      'Turvekuljetukset',
      'Metsähakkeen kuljetukset hakekonteilla',
      'Kalustoa myös kiireellisiin lisäajoihin',
    ],
    image: 'scania-aura-hiekoitin',
    imageAlt: 'Musta Scania aura- ja hiekoitusvarustuksessa, taustalla valkoinen nosturiauto',
    formValue: 'talvi',
  },
]

export const serviceById = (id: ServiceId) => services.find((s) => s.id === id)!

/** Fleet as listed on the company's own website (updated 4.4.2023) – to be confirmed. */
export const fleetTotals = [
  { value: '40', label: 'kuorma-autoa' },
  { value: '7', label: 'pyöräkuormaajaa' },
  { value: '8', label: 'asfalttikoneiden lavettia' },
  { value: '2', label: 'kaivinkonetta' },
] as const

export type FleetGroup = 'autot' | 'koneet' | 'laitteet'

export const fleetGroups: ReadonlyArray<{ id: FleetGroup | 'kaikki'; label: string }> = [
  { id: 'kaikki', label: 'Kaikki' },
  { id: 'autot', label: 'Kuorma-autot ja lavetit' },
  { id: 'koneet', label: 'Työkoneet' },
  { id: 'laitteet', label: 'Lisälaitteet' },
]

export const fleet: ReadonlyArray<{ group: FleetGroup; name: string; notes?: readonly string[] }> = [
  { group: 'autot', name: 'Scania 8x4', notes: ['Lava ja vetopöytä', 'Palfinger-nosturi'] },
  { group: 'autot', name: 'Scania R 500 6x2 -12' },
  { group: 'autot', name: 'Scania R 560 8x4/4 -16', notes: ['Automaattikasetti eristetyillä kourulavoilla'] },
  { group: 'autot', name: 'Scania R 480 8x4/4', notes: ['Vaihtolavalaitteet', 'Aurausvarustus', 'RKP-automaattikasetti kourulavoilla'] },
  {
    group: 'autot',
    name: 'Scania R 580 8x4',
    notes: ['Kourulava-automaattikasetti, vaijerilaitteet ja asfalttikoneen kuljetuslavetti', 'Talvisin hakekontit'],
  },
  { group: 'autot', name: 'Scania 164 8x2', notes: ['SLP-kourulava-automaattikasettiyhdistelmä'] },
  { group: 'autot', name: '2 × Scania T124 8x2', notes: ['Kourulavat, tienhoitovarustus'] },
  { group: 'autot', name: '8 asfalttikoneiden kuljetuslavettia' },
  { group: 'autot', name: 'Nissan King Cab' },
  { group: 'koneet', name: 'Volvo EC220D LC -16 kaivinkone', notes: ['Engcon-pyörittäjä'] },
  { group: 'koneet', name: 'Volvo 120F -10 pyöräkuormaaja' },
  { group: 'koneet', name: 'Volvo 60F -12 pyöräkuormaaja' },
  { group: 'koneet', name: '2 × Volvo 180C pyöräkuormaaja' },
  { group: 'koneet', name: 'Volvo 150E -07 pyöräkuormaaja' },
  { group: 'koneet', name: 'Volvo 160D -12 pyöräkuormaaja', notes: ['Indexator-pyörittäjä pihdeillä'] },
  { group: 'koneet', name: 'Tiehöylä' },
  { group: 'koneet', name: 'Valtra N145 -23 traktori' },
  { group: 'laitteet', name: 'Vesikärrit' },
  { group: 'laitteet', name: 'Elho-puominiittomurskain' },
  { group: 'laitteet', name: 'Wille-avoharja' },
  { group: 'laitteet', name: 'Stark-kerääväharja' },
  { group: 'laitteet', name: 'Manihalli – oma halli kaluston huoltoon ja säilytykseen' },
]

export interface FaqItem {
  question: string
  answer: string
}

export const faqOrder: FaqItem = {
  question: 'Miten tilaan soraa tai mursketta?',
  answer:
    'Soita Jussille numeroon 0500 182 281 tai jätä tarjouspyyntö lomakkeella. Kerro toimitusosoite, mihin materiaalia käytetään ja arvio määrästä, niin saat sopivan lajikkeen ja hinnan.',
}
export const faqPrice: FaqItem = {
  question: 'Mitä kuljetus tai konetyö maksaa?',
  answer:
    'Hinta riippuu työstä: matkasta, määrästä, kalustosta ja työn kestosta. Kiinteää hinnastoa ei siksi ole – kerro tarpeesi, niin saat hinnan juuri siihen työhön.',
}
export const faqArea: FaqItem = {
  question: 'Millä alueella toimitte?',
  answer:
    'Manijahti sijaitsee Joensuussa, ja toimialueena on koko Suomi. Asfaltti- ja maansiirtoajoja on tehty Pohjois-Karjalan lisäksi muun muassa Savossa ja Etelä-Savossa.',
}
export const faqPrivate: FaqItem = {
  question: 'Teettekö töitä myös yksityisille?',
  answer:
    'Teemme. Suurin osa ajoista on urakoitsijoille ja kunnille, mutta asiakkaissa on aina ollut myös paljon yksityisiä – esimerkiksi sora- ja mursketoimituksia pihoihin ja pohjiin.',
}
export const faqLong: FaqItem = {
  question: 'Voiko kalustoa sopia koko kaudeksi?',
  answer:
    'Voi. Suurin osa kesän asfalttiajoista ja talven tienhoitotöistä sovitaan koko kaudeksi. Kerro työmaan kesto ja tarvittavien autojen määrä, niin katsotaan, mitä voidaan tarjota.',
}
export const faqDrivers: FaqItem = {
  question: 'Haetteko kuljettajia?',
  answer:
    'Kuljettajia kysytään usein etenkin asfaltti- ja maansiirtoajoihin. Jos sinulla on C- tai CE-kortti ja kiinnostusta, soita Jussille 0500 182 281.',
}

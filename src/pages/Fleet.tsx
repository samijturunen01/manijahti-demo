/**
 * Kalusto – the fleet as the company lists it (old website), grouped, plus a gallery of the
 * company's own photos. The fleet is the main proof for contractors comparing capacity.
 */
import { CallButton, QuoteLink, SectionHeading } from '../components/brand'
import { CallBand, PageHero } from '../components/blocks'
import { Gallery, type GalleryPhoto } from '../components/Gallery'
import { fleet, fleetGroups, fleetTotals } from '../data/content'

const photos: GalleryPhoto[] = [
  { name: 'scania-r730-kesa', alt: 'Musta Scania R730 -sora-auto kesäpäivänä', caption: 'Scania R730 sora-autona', position: '45% 55%' },
  { name: 'kaivinkone-volvo-ew160d', alt: 'Volvo EW160D -pyöräkaivinkone Manijahti Oy -tekstillä', caption: 'Volvo EW160D -pyöräkaivinkone' },
  { name: 'nosturi-mastonpystytys', alt: 'Nosturiauto pystyttää ristikkomastoa', caption: 'Nosturiauto mastonpystytyksessä' },
  { name: 'scania-r730-piha', alt: 'Musta Scania R730 ja lavetti pihalla keväällä', caption: 'Scania R730 ja lavetti' },
  { name: 'scania-aura-hiekoitin', alt: 'Musta Scania aura- ja hiekoitusvarustuksessa', caption: 'Talvivarustuksessa: aura ja hiekoitin' },
  { name: 'tiehoyla-soratie', alt: 'Tiehöylä tasaamassa soratietä', caption: 'Tiehöylä soratiellä' },
  { name: 'nosturiauto-puomi-ylhaalla', alt: 'Valkoinen Scania-nosturiauto puomi ylhäällä', caption: 'Nosturiauto' },
  { name: 'scania-lavetti-uusi-asfaltti', alt: 'Musta Scania ja lavetilla jyrä uudella asfaltilla', caption: 'Jyrän siirto lavetilla asfalttityömaalla' },
  { name: 'kaivinkone-volvo-tela', alt: 'Volvo-telakaivinkone rakennustyömaalla', caption: 'Volvo-telakaivinkone' },
  { name: 'scania-r580-talvi-ilta', alt: 'Scania R580 talvi-illassa lumisella tiellä', caption: 'Scania R580 talvikeleillä' },
  { name: 'lavetti-soramonttu', alt: 'Punainen konelavetti soramontussa', caption: 'Lavetti koneiden siirtoihin' },
  { name: 'tiehoyla-talvi', alt: 'Tiehöylä lumisella pihalla', caption: 'Tiehöylä talvitöissä' },
  { name: 'scania-harja-hiekoitin', alt: 'Scania etuharjalla ja hiekoittimella', caption: 'Harja ja hiekoitin' },
  { name: 'scania-r730-lavetti-tiehoyla', alt: 'Scania R730 kuljettaa työkonetta lavetilla', caption: 'Työkoneen siirto lavetilla' },
  { name: 'nosturiauto-asfalttiasema-2', alt: 'Nosturiauto asfalttiasemalla', caption: 'Nosturiauto asfalttiasemalla' },
]

export function FleetPage() {
  return (
    <>
      <PageHero
        eyebrow="Kalusto"
        title={
          <>
            Kalusto, jolla <span className="text-gold">työ liikkuu</span>
          </>
        }
        lead={
          <p>
            Kuorma-autot asfaltti-, maansiirto- ja hakeajoihin, lavetit koneiden siirtoihin, nosturiautot sekä pyöräkuormaajat, kaivinkoneet ja tiehöylä. Kaikelle on
            oma halli, Manihalli.
          </p>
        }
        photo={{ name: 'scania-r730-piha', alt: 'Musta Scania R730 ja lavetti Manijahdin pihalla keväällä', position: '35% 50%' }}
      >
        <CallButton location="fleet_hero" label="Kysy vapaata kalustoa" />
      </PageHero>

      <section aria-label="Kalusto lukuina" className="border-b border-coal-3 bg-coal-2">
        <dl className="wrap grid grid-cols-2 gap-px py-10 md:grid-cols-4">
          {fleetTotals.map((f) => (
            <div key={f.label} className="py-3 md:px-6 md:first:pl-0">
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="display block text-[clamp(2.6rem,8vw,4rem)] text-gold">{f.value}</span>
                <span className="mt-1 block font-display text-[0.9rem] font-semibold uppercase tracking-[0.03em] text-bone sm:text-base sm:tracking-[0.06em]">{f.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="luettelo-otsikko" className="bg-bone py-20 text-coal lg:py-24">
        <div className="wrap">
          <SectionHeading id="luettelo-otsikko" tone="light" eyebrow="Kalustoluettelo" title="Mitä pihalta löytyy">
            <p>Poimintoja kalustosta varusteineen. Kysy tarkemmin, jos työhön tarvitaan tietynlaista autoa tai konetta.</p>
          </SectionHeading>
          <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-10">
            {fleetGroups
              .filter((g) => g.id !== 'kaikki')
              .map((g) => (
                <div key={g.id}>
                  <h3 className="display-sm border-b-2 border-coal pb-3 text-[1.45rem]">{g.label}</h3>
                  <ul className="divide-y divide-line">
                    {fleet
                      .filter((f) => f.group === g.id)
                      .map((f) => (
                        <li key={f.name} className="py-3.5">
                          <span className="font-semibold">{f.name}</span>
                          {f.notes ? <span className="mt-0.5 block text-steel">{f.notes.join(' · ')}</span> : null}
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="galleria-otsikko" className="bg-coal py-20 lg:py-24">
        <div className="wrap">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading id="galleria-otsikko" eyebrow="Kuvagalleria" title="Kalusto töissä">
              <p>Kuvat ovat Manijahdin omia. Avaa kuva isommaksi napauttamalla.</p>
            </SectionHeading>
            <QuoteLink location="fleet_gallery" />
          </div>
          <div className="mt-12">
            <Gallery photos={photos} />
          </div>
        </div>
      </section>

      <CallBand location="fleet_cta" title="Tarvitaanko lisää autoja?" />
    </>
  )
}

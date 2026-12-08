/**
 * Service pages – one template, distinct content per service: the customer's need, what is
 * included, how ordering goes, the company's own photos of that work, FAQ and the call.
 */
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { CallButton, QuoteLink, SectionHeading } from '../components/brand'
import { CallBand, FaqList, LeanPhoto, PageHero } from '../components/blocks'
import { serviceById, services, type ServiceId } from '../data/content'
import { serviceFaq } from '../routes'

interface Extra {
  need: { title: string; text: ReactNode }
  steps: Array<{ title: string; text: string }>
  photos: Array<{ name: string; alt: string; position?: string }>
  ctaTitle: string
  heroPhoto: { name: string; alt: string; position?: string }
  fleetNote: string
}

const extras: Record<ServiceId, Extra> = {
  asfaltti: {
    heroPhoto: { name: 'scania-r730-ovi-auki', alt: 'Musta Scania R730 -kasettiauto, ovessa Kuljetusliike Manijahti Oy', position: '60% 45%' },
    need: {
      title: 'Levitin ei saa jäädä odottamaan massaa',
      text: (
        <p>
          Asfaltointityömaalla ajoitus ratkaisee: massan pitää tulla asemalta tasaisena virtana ja lämpimänä. Manijahdilla on kasettiautoja eristetyillä kourulavoilla,
          ja omilla lavettiyhdistelmillä siirretään myös asfalttikoneet ja jyrät seuraavalle työmaalle.
        </p>
      ),
    },
    steps: [
      { title: 'Kerro työmaa ja kesto', text: 'Missä, milloin ja kuinka monta autoa tarvitaan – yksittäisestä päivästä koko kauteen.' },
      { title: 'Kalusto sovitaan', text: 'Kasettiautot, kourulavat ja lavetit sovitetaan työmaan ja aseman tahtiin.' },
      { title: 'Ajot käyntiin', text: 'Tarvittaessa ajetaan kahdessa vuorossa, ja koneet siirretään lavetilla eteenpäin.' },
    ],
    photos: [
      { name: 'nosturiauto-asfalttiasema', alt: 'Manijahti Oy:n nosturiauto asfalttiaseman siilojen edessä', position: '55% 60%' },
      { name: 'scania-r730-lavetti-tiehoyla', alt: 'Musta Scania R730 ja lavetilla kuljetettava keltainen työkone kesäisellä tiellä', position: '40% 50%' },
      { name: 'lavetti-soramonttu', alt: 'Punainen lavetti työkoneiden siirtoon soramontun reunalla', position: '45% 55%' },
    ],
    ctaTitle: 'Massa-autoja seuraavalle työmaalle?',
    fleetNote: 'Kalustossa kourulava-automaattikasetteja ja kahdeksan asfalttikoneiden kuljetuslavettia.',
  },
  murske: {
    heroPhoto: { name: 'murskaus-yolla', alt: 'Murskauslaitos valaistuna talviyönä ja kasa tummaa kalliomursketta', position: '50% 55%' },
    need: {
      title: 'Oikea lajike, oikea määrä, oikeaan paikkaan',
      text: (
        <p>
          Pihan, ajotien tai talon pohjan tekijä tarvitsee kerralla oikean materiaalin – ja kuorman, joka tulee perille sovittuna päivänä. Manijahti toimittaa CE-merkittyä
          kalliomursketta omalta louhokseltaan sekä sorat ja sepelit, ja samalla kalustolla hoituvat maansiirrot ja kaivumaiden poisajo.
        </p>
      ),
    },
    steps: [
      { title: 'Soita tai jätä tilaus', text: 'Kerro toimitusosoite, mihin materiaalia käytetään ja arvio määrästä.' },
      { title: 'Lajike ja hinta', text: 'Saat ehdotuksen sopivasta lajikkeesta ja hinnan perille toimitettuna.' },
      { title: 'Kuorma perille', text: 'Kuorma ajetaan sovittuna päivänä ja kipataan sinne, mihin se halutaan.' },
    ],
    photos: [
      { name: 'murskaus-talvella', alt: 'Siirrettävä murskauslaitos ja kaivinkone talvisella louhosalueella', position: '45% 50%' },
      { name: 'kuormaus-pyorakuormaajasta', alt: 'Sora-autoa kuormataan pyöräkuormaajan ohjaamosta kuvattuna murskekasojen keskellä', position: '50% 40%' },
      { name: 'soramonttu-kasat', alt: 'Murske- ja sorakasoja kesäisellä ottoalueella', position: '50% 60%' },
    ],
    ctaTitle: 'Mis sie tarviit sorroo?',
    fleetNote: 'Kuormaus omilla pyöräkuormaajilla, toimitus omilla sora-autoilla.',
  },
  maanrakennus: {
    heroPhoto: { name: 'kaivinkone-volvo-ew160d', alt: 'Volvo EW160D -pyöräkaivinkone, jonka vastapainossa lukee Manijahti Oy', position: '55% 50%' },
    need: {
      title: 'Kone ja kuljettaja silloin, kun työmaa on valmis',
      text: (
        <p>
          Kaivuu, kuormaus, tasaus, nostot ja koneiden siirrot – Manijahdilta saa samalla soitolla kaivinkoneen, pyöräkuormaajan, tiehöylän, nosturiauton ja
          lavetin. Kesäisin traktorit tekevät kunnallisteknisiä töitä vesikärryjen, harjojen ja puominiittomurskaimen kanssa.
        </p>
      ),
    },
    steps: [
      { title: 'Kerro työ', text: 'Mitä tehdään, missä ja milloin – kuva tai piirustus auttaa.' },
      { title: 'Kone valitaan', text: 'Valitaan työhön sopiva kone ja tarvittaessa kuljetus tai siirto lavetilla.' },
      { title: 'Työ tehdään', text: 'Kone ja kuljettaja tulevat sovittuna päivänä, ja kuljetukset hoituvat samalla.' },
    ],
    photos: [
      { name: 'kaivinkone-volvo-tela', alt: 'Volvo-telakaivinkone rakennustyömaalla murskepohjan vieressä', position: '50% 50%' },
      { name: 'nosturiauto-puomi-ylhaalla', alt: 'Valkoinen Scania-nosturiauto puomi korkealla pihalla', position: '50% 45%' },
      { name: 'tiehoyla-soratie', alt: 'Keltainen tiehöylä tasaamassa soratietä peltojen keskellä', position: '35% 50%' },
    ],
    ctaTitle: 'Kone ja kuski työmaalle?',
    fleetNote: 'Volvon kaivinkoneet ja pyöräkuormaajat, tiehöylä, nosturiautot, lavetit ja Valtra-traktori lisälaitteineen.',
  },
  talvi: {
    heroPhoto: { name: 'scania-harja-hiekoitin', alt: 'Musta Scania etuharjalla ja hiekoittimella märällä talvitiellä', position: '50% 50%' },
    need: {
      title: 'Tie auki ja liukkaus kurissa – joka aamu',
      text: (
        <p>
          Talvikunnossapidossa kalusto ja kuljettajat on oltava valmiina silloin, kun keli muuttuu. Manijahdin autoissa on aura- ja tienhoitovarustus, apuna tiehöylä,
          hiekoittimet ja harjat. Talvella samat autot ajavat myös turvetta ja metsähaketta hakekonteilla.
        </p>
      ),
    },
    steps: [
      { title: 'Kohde ja kausi', text: 'Kerro hoidettavat tiet tai alueet ja kauden pituus – tai yksittäinen tarve.' },
      { title: 'Kalusto varustetaan', text: 'Aura-, hiekoitus- ja harjavarustus sekä tiehöylä sovitetaan kohteeseen.' },
      { title: 'Valmiina kelin mukaan', text: 'Autot lähtevät liikkeelle, kun lunta tulee – myös lisäautoina kiireeseen.' },
    ],
    photos: [
      { name: 'tiehoyla-talvi', alt: 'Keltainen tiehöylä lumisella pihalla talvella', position: '50% 55%' },
      { name: 'scania-r580-talvi-ilta', alt: 'Scania R580 lumisella tiellä talvi-illan sinisessä valossa', position: '60% 45%' },
      { name: 'turvekuormaus-aamu', alt: 'Turvetta kuormataan pyöräkuormaajalla rekkaan aamuauringossa', position: '35% 60%' },
    ],
    ctaTitle: 'Lisää autoja talveksi?',
    fleetNote: 'Aurausvarustetut Scaniat, hiekoittimet, harjat, tiehöylä ja hakekontit.',
  },
}

function ServiceDetail({ id }: { id: ServiceId }) {
  const s = serviceById(id)
  const x = extras[id]
  const others = services.filter((o) => o.id !== id)
  return (
    <>
      <PageHero
        crumbs={[{ to: '/', label: 'Etusivu' }, { to: '/palvelut', label: 'Palvelut' }, { label: s.name }]}
        eyebrow={s.name}
        title={s.title}
        titleClass="text-[clamp(1.85rem,7.6vw,2.6rem)] sm:text-[clamp(2.4rem,4.8vw,4rem)]"
        lead={<p>{s.promise}</p>}
        photo={x.heroPhoto}
      >
        <CallButton location={`service_${id}_hero`} />
        <QuoteLink location={`service_${id}_hero`} service={s.formValue} />
      </PageHero>

      <section aria-labelledby="tarve-otsikko" className="bg-bone py-20 text-coal lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <SectionHeading id="tarve-otsikko" tone="light" eyebrow="Kenelle" title={x.need.title}>
            {x.need.text}
            <p className="mt-4">{s.who}</p>
          </SectionHeading>
          <div>
            <h3 className="eyebrow text-gold-deep">Palveluun kuuluu</h3>
            <ul className="chev-list mt-5 grid gap-3 border-t border-line pt-6 text-lg text-coal [&>li]:before:bg-gold-deep">
              {s.jobs.map((j) => (
                <li key={j}>{j}</li>
              ))}
            </ul>
            <p className="mt-8 border-l-4 border-gold pl-4 text-steel">{x.fleetNote}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="kulku-otsikko" className="bg-coal py-20 lg:py-24">
        <div className="wrap">
          <SectionHeading id="kulku-otsikko" eyebrow="Näin tilaat" title="Kolme askelta, yksi puhelu" />
          <ol className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
            {x.steps.map((st, i) => (
              <li key={st.title} className="border-t-2 border-gold pt-6">
                <span className="display text-[3rem] text-gold">{i + 1}</span>
                <h3 className="display-sm mt-3 text-[1.4rem] text-bone">{st.title}</h3>
                <p className="mt-2 text-silver">{st.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap gap-3">
            <CallButton location={`service_${id}_steps`} />
            <QuoteLink location={`service_${id}_steps`} service={s.formValue} />
          </div>
        </div>
      </section>

      <section aria-labelledby="kuvat-otsikko" className="border-y border-coal-3 bg-coal-2 py-20 lg:py-24">
        <div className="wrap">
          <SectionHeading id="kuvat-otsikko" eyebrow="Kuvia töistä" title="Manijahdin kalustoa töissä" />
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {x.photos.map((p, i) => (
              <LeanPhoto
                key={p.name}
                name={p.name}
                alt={p.alt}
                position={p.position}
                aspect="aspect-[4/5]"
                className={i === 1 ? 'sm:mt-14' : ''}
                sizes="(min-width: 1344px) 400px, (min-width: 640px) 30vw, calc(100vw - 2.5rem)"
              />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="ukk-otsikko" className="bg-coal py-20 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <SectionHeading id="ukk-otsikko" eyebrow="Kysyttyä" title="Usein kysytyt kysymykset" />
          <FaqList items={serviceFaq[id]} />
        </div>
      </section>

      <section aria-labelledby="muut-otsikko" className="bg-bone py-16 text-coal">
        <div className="wrap">
          <h2 id="muut-otsikko" className="eyebrow text-gold-deep">
            Muut palvelut
          </h2>
          <ul className="mt-5 grid border-t border-line sm:grid-cols-3">
            {others.map((o) => (
              <li key={o.id} className="border-b border-line sm:border-r sm:last:border-r-0">
                <Link to={o.path} className="group flex min-h-20 items-center justify-between gap-4 py-5 pr-4 font-display text-[1.25rem] font-semibold uppercase text-coal sm:px-5 sm:first:pl-0">
                  {o.name}
                  <ArrowRight aria-hidden="true" className="size-5 flex-none text-gold-deep transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CallBand location={`service_${id}_cta`} title={x.ctaTitle} service={s.formValue} />
    </>
  )
}

export const AsphaltPage = () => <ServiceDetail id="asfaltti" />
export const GravelPage = () => <ServiceDetail id="murske" />
export const EarthworksPage = () => <ServiceDetail id="maanrakennus" />
export const WinterPage = () => <ServiceDetail id="talvi" />

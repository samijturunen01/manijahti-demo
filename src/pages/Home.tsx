/**
 * Etusivu – "Kultakonvoi". Hero: oversized headline and the call to Jussi first, then the convoy:
 * five photos of the company's own fleet in frames that lean like the M of the wordmark. On a
 * fresh load they roll in one after another and the gold road line draws itself (≈1.4 s, once).
 * Then: services (selector), fleet, the year's rhythm, gravel for private customers, trust,
 * drivers wanted and the closing call.
 */
import { useEffect, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Star } from 'lucide-react'
import { endIntro, hasIntro } from '../core/intro'
import { ExternalLink, PhoneLink } from '../core/media/links'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { site } from '../core/runtime'
import { CallButton, QuoteLink, SectionHeading } from '../components/brand'
import { CallBand, GoogleReview, LeanPhoto } from '../components/blocks'
import { ServiceSelector } from '../components/ServiceSelector'
import { customers, fleetTotals, google, links, owner } from '../data/content'

const convoy: Array<{ name: string; alt: string; position?: string; phone?: boolean }> = [
  { name: 'scania-r730-ovi-auki', alt: 'Musta Scania R730, jonka avoimessa ovessa lukee Kuljetusliike Manijahti Oy', position: '62% 45%', phone: true },
  { name: 'kaivinkone-volvo-ew160d', alt: 'Volvo EW160D -pyöräkaivinkone, vastapainossa Manijahti Oy -teksti', position: '60% 50%', phone: true },
  { name: 'scania-lavetti-uusi-asfaltti', alt: 'Musta Scania ja lavetilla jyrä vasta asfaltoidulla kadulla', position: '30% 42%', phone: true },
  { name: 'nosturi-mastonpystytys', alt: 'Nosturiauto pystyttää korkeaa ristikkomastoa työmaalla', position: '50% 30%' },
  { name: 'scania-r580-talvi-ilta', alt: 'Valot päällä ajava Scania R580 lumisella tiellä talvi-illassa', position: '62% 45%' },
]

function Hero() {
  useEffect(() => {
    if (!hasIntro()) return
    const t = window.setTimeout(endIntro, 1500)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-coal pb-8 lg:pb-10">
      <div className="wrap pt-6 sm:pt-9 lg:pt-11">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-14">
          <div>
            <p className="eyebrow text-gold">Joensuu · vuodesta 2004 · koko Suomi</p>
            <h1
              id="hero-title"
              className="display mt-3 text-[clamp(2rem,9.4vw,2.9rem)] text-bone sm:mt-4 sm:text-[min(7.4vw,10svh)] lg:text-[min(5.4vw,10.6svh)]"
            >
              Kuorma-autot ja koneet <span className="text-gold">työmaallesi</span>
            </h1>
          </div>
          <div className="lg:pb-1">
            <p className="text-silver sm:text-lg">
              <span className="sm:hidden">Asfaltti- ja maansiirtokuljetukset, kalliomurske, maanrakennus ja talvikunnossapito.</span>
              <span className="hidden sm:inline">
                Asfaltti- ja maansiirtokuljetukset, CE-merkitty kalliomurske omalta louhokselta, maanrakennus- ja nosturityöt sekä talvikunnossapito –
                isolla kalustolla, yhdellä soitolla.
              </span>
            </p>
            <div className="mt-5 grid gap-3 min-[420px]:flex min-[420px]:flex-wrap">
              <CallButton location="hero" />
              <QuoteLink location="hero" />
            </div>
            <ExternalLink href={links.reviews} className="mt-4 hidden items-center gap-2 text-sm text-silver hover:text-bone sm:inline-flex">
              <span className="inline-flex gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className="size-3.5 fill-gold text-gold" />
                ))}
              </span>
              Google {google.rating} · {google.count} arvostelua
            </ExternalLink>
          </div>
        </div>
      </div>

      <div className="wrap mt-6 sm:mt-9">
        <ul
          className="flex [--band-h:9.25rem] [--lean:calc(var(--band-h)*0.157)] min-[390px]:[--band-h:10.5rem] sm:[--band-h:clamp(10rem,30svh,19rem)] lg:[--band-h:clamp(9rem,calc(100svh-30.5rem),23rem)]"
          aria-label="Manijahdin kalustoa töissä"
        >
          {convoy.map((c, i) => (
            <li
              key={c.name}
              data-convoy-frame
              className={`lean relative h-[var(--band-h)] min-w-0 flex-1 overflow-hidden bg-coal-2 ${i > 0 ? 'ml-[calc(0.55rem-var(--lean))]' : ''} ${c.phone ? '' : 'hidden sm:block'} ${
                i > 2 ? 'sm:max-lg:hidden' : ''
              }`}
              style={{ '--i': i } as CSSProperties}
            >
              <ResponsiveImage
                name={c.name as ImageName}
                alt={c.alt}
                priority={i === 0}
                fill
                sizes="(min-width: 1344px) 280px, (min-width: 1024px) 22vw, (min-width: 640px) 34vw, 40vw"
                imgClassName="h-full w-full object-cover"
                imgStyle={c.position ? { objectPosition: c.position } : undefined}
              />
            </li>
          ))}
        </ul>
        <div
          data-road
          aria-hidden="true"
          className="mt-4 h-1.5 origin-left"
          style={{ background: 'repeating-linear-gradient(90deg, var(--color-gold) 0 3.2rem, transparent 3.2rem 4.6rem)' }}
        />
      </div>
    </section>
  )
}

function FleetProof() {
  return (
    <section aria-labelledby="kalusto-otsikko" className="bg-bone py-20 text-coal lg:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-20">
        <div>
          <SectionHeading id="kalusto-otsikko" tone="light" eyebrow="Kalusto" title="Autoja ja koneita isoonkin urakkaan">
            <p>
              Kun työmaalle tarvitaan kerralla monta autoa – tai kesken kauden lisää – kalusto löytyy omasta takaa. Suurin osa autoista on Scanioita, koneet
              Volvoja, ja kaikelle on oma halli.
            </p>
          </SectionHeading>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8">
            {fleetTotals.map((f) => (
              <div key={f.label} className="border-t-2 border-coal pt-4">
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="display block text-[clamp(3rem,10vw,4.6rem)] text-gold-deep">{f.value}</span>
                  <span className="mt-1 block font-display text-[0.9rem] font-semibold uppercase tracking-[0.03em] text-coal sm:text-[1.05rem] sm:tracking-[0.06em]">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>
          <Link to="/kalusto" className="btn btn-coal mt-10">
            Katso koko kalusto <ArrowRight aria-hidden="true" className="size-5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          <LeanPhoto
            name="scania-r730-kesa"
            alt="Kiiltävän musta Scania R730 -sora-auto, jonka tuulilasin yläpuolella lukee Manijahti Oy"
            aspect="aspect-[3/4]"
            position="45% 55%"
            sizes="(min-width: 1344px) 300px, (min-width: 1024px) 22vw, calc(50vw - 2rem)"
          />
          <LeanPhoto
            name="nosturiauto-asfalttiasema"
            alt="Valkoinen Manijahti Oy:n nosturiauto asfalttiaseman edessä aurinkoisena päivänä"
            aspect="aspect-[3/4]"
            className="mt-12 sm:mt-20"
            position="60% 60%"
            sizes="(min-width: 1344px) 300px, (min-width: 1024px) 22vw, calc(50vw - 2rem)"
          />
        </div>
      </div>
    </section>
  )
}

function Seasons() {
  const seasons = [
    {
      key: 'Kesä',
      title: 'Asfalttityömailla ja kunnallistekniikassa',
      text: 'Kesäisin kuorma-autot ovat pääasiassa asfaltointityömailla, ja traktorit tekevät kunnallisteknisiä töitä. Ajoja tehdään tarvittaessa kahdessa vuorossa.',
      image: 'nosturiauto-asfalttiasema-2',
      alt: 'Manijahdin valkoinen nosturiauto asfalttiasemalla, taustalla aseman siilot',
      to: '/palvelut/asfalttikuljetukset',
      link: 'Asfalttikuljetukset',
    },
    {
      key: 'Talvi',
      title: 'Tienhoidossa, turve- ja hakeajoissa',
      text: 'Talvisin kalusto liikkuu tienhoitotehtävissä sekä turpeen ja metsähakkeen kuljetuksissa. Autoissa on aura- ja tienhoitovarustus.',
      image: 'turvekuormaus-aamu',
      alt: 'Turvetta kuormataan pyöräkuormaajalla rekkaan aamuauringossa turvekentällä',
      to: '/palvelut/talvikunnossapito',
      link: 'Talvikunnossapito',
    },
  ]
  return (
    <section aria-labelledby="vuosi-otsikko" className="border-y border-coal-3 bg-coal py-20 lg:py-28">
      <div className="wrap">
        <SectionHeading id="vuosi-otsikko" eyebrow="Ympäri vuoden" title="Kalusto ei seiso – kesällä asfaltti, talvella tiet">
          <p>Manijahdin vuosi kulkee kahdessa vuorossa: kesän asfalttikausi ja talven tienhoito. Siksi autot ja kuljettajat ovat töissä silloinkin, kun muut odottavat kevättä.</p>
        </SectionHeading>
        <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-8 lg:gap-12">
          {seasons.map((s, i) => (
            <article key={s.key} className={i === 1 ? 'md:mt-24' : ''}>
              <div className="lean relative aspect-[4/3] overflow-hidden bg-coal-2" style={{ '--lean': '2rem' } as CSSProperties} data-reveal="">
                <ResponsiveImage name={s.image as ImageName} alt={s.alt} fill sizes="(min-width: 1344px) 600px, (min-width: 768px) 46vw, calc(100vw - 2.5rem)" imgClassName="h-full w-full object-cover" />
                <span className="display absolute top-4 left-10 bg-coal px-3 py-1.5 text-[1.05rem] tracking-[0.14em] text-gold">{s.key}</span>
              </div>
              <h3 className="display-sm mt-7 text-[1.6rem] text-bone sm:text-[1.9rem]">{s.title}</h3>
              <p className="mt-3 max-w-xl text-lg text-silver">{s.text}</p>
              <Link to={s.to} className="mt-5 inline-flex items-center gap-2 font-display font-semibold uppercase tracking-[0.08em] text-gold hover:text-gold-hi">
                {s.link} <ArrowRight aria-hidden="true" className="size-5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Gravel() {
  return (
    <section aria-labelledby="sora-otsikko" className="bg-bone-2 py-20 text-coal lg:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-20">
        <LeanPhoto
          name="soramonttu-kasat"
          alt="Murske- ja sorakasoja kesäisellä ottoalueella, keskellä vihreä dumpperi"
          aspect="aspect-[4/5]"
          position="50% 60%"
          className="order-2 lg:order-1"
          sizes="(min-width: 1344px) 520px, (min-width: 1024px) 40vw, calc(100vw - 2.5rem)"
        />
        <div className="order-1 lg:order-2">
          <SectionHeading id="sora-otsikko" tone="light" eyebrow="Sora, sepeli ja murske" title="Mis sie tarviit sorroo? Soita Jussille.">
            <p>
              Pihaan, ajotielle, talon pohjaan tai työmaalle: Manijahti toimittaa CE-merkittyä kalliomursketta omalta louhokseltaan sekä sorat ja sepelit kuorma-autolla
              perille.
            </p>
            <p className="mt-4">Kerro osoite, käyttötarkoitus ja suunnilleen määrä, niin saat sopivan lajikkeen ja hinnan samalla puhelulla.</p>
          </SectionHeading>
          <div className="mt-9 flex flex-wrap gap-3">
            <PhoneLink phone={site.business.phone} location="home_gravel" className="btn btn-coal">
              Tilaa soraa <span className="nowrap">{site.business.phone}</span>
            </PhoneLink>
            <QuoteLink location="home_gravel" service="murske" className="btn btn-line text-coal">
              Tilaa lomakkeella
            </QuoteLink>
          </div>
        </div>
      </div>
    </section>
  )
}

function Trust() {
  return (
    <section aria-labelledby="luotto-otsikko" className="bg-coal py-20 lg:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-20">
        <div>
          <SectionHeading id="luotto-otsikko" eyebrow="Vuodesta 2004" title="Rehtiä työtä urakoitsijoille, kunnille ja yksityisille">
            <p>
              {owner.name} perusti Manijahdin keväällä 2004. Asfaltin ajoa hänellä on takanaan jo lähes kolme vuosikymmentä – keväällä 2026 alkoi hänen 29.
              kautensa.
            </p>
          </SectionHeading>
          <h3 className="eyebrow mt-12 text-gold">Asiakkaitamme ovat olleet muun muassa</h3>
          <ul className="mt-5 flex flex-wrap gap-x-2 gap-y-3">
            {customers.map((c) => (
              <li key={c} className="border border-coal-3 px-3.5 py-2 font-display text-[1.02rem] font-medium text-bone">
                {c}
              </li>
            ))}
            <li className="px-1 py-2 text-silver">… ja monet yksityisasiakkaat.</li>
          </ul>
        </div>
        <div className="grid content-start gap-6">
          <GoogleReview />
          <Link to="/yritys" className="inline-flex items-center gap-2 font-display font-semibold uppercase tracking-[0.08em] text-gold hover:text-gold-hi">
            Lue lisää yrityksestä <ArrowRight aria-hidden="true" className="size-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function Drivers() {
  return (
    <section aria-labelledby="kuskit-otsikko" className="bg-gold text-coal">
      <div className="wrap flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between lg:py-14">
        <div>
          <h2 id="kuskit-otsikko" className="display text-[clamp(1.8rem,6.5vw,2.6rem)]">
            Kuskiksi Manijahdille?
          </h2>
          <p className="mt-3 max-w-2xl text-lg">Kuljettajia tarvitaan usein asfaltti- ja maansiirtoajoihin – myös lyhyemmiksi jaksoiksi. Soita ja kysy, mitä on tarjolla.</p>
        </div>
        <PhoneLink phone={site.business.phone} location="home_drivers" className="btn btn-coal flex-none">
          Soita <span className="nowrap">{site.business.phone}</span>
        </PhoneLink>
      </div>
    </section>
  )
}

export function HomePage() {
  return (
    <>
      <Hero />
      <section aria-labelledby="palvelut-otsikko" className="bg-coal-2 py-20 lg:py-28">
        <div className="wrap">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading id="palvelut-otsikko" eyebrow="Palvelut" title="Mitä työmaallasi pitää saada liikkeelle?" />
            <Link to="/palvelut" className="inline-flex items-center gap-2 font-display font-semibold uppercase tracking-[0.08em] text-gold hover:text-gold-hi lg:mb-2">
              Kaikki palvelut <ArrowRight aria-hidden="true" className="size-5" />
            </Link>
          </div>
          <div className="mt-12 lg:mt-16">
            <ServiceSelector />
          </div>
        </div>
      </section>
      <FleetProof />
      <Seasons />
      <Gravel />
      <Trust />
      <Drivers />
      <CallBand location="home_cta" title="Tarvitaanko huomenna autoja?">
        <p>Soita Jussille ja kerro mitä, mistä ja minne. Isommat työt ja koko kauden ajot sovitaan mieluiten ajoissa – mutta kysyä kannattaa aina.</p>
      </CallBand>
    </>
  )
}

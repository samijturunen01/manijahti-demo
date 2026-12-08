/**
 * Yritys – Jussi Tahvanainen's company since 2004: the story, how the year runs, customers, the
 * Google review, drivers wanted and the company details.
 */
import { PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { CallButton, SectionHeading } from '../components/brand'
import { CallBand, GoogleReview, LeanPhoto, PageHero } from '../components/blocks'
import { customers, owner } from '../data/content'

const facts = [
  { k: 'Perustettu', v: 'Keväällä 2004' },
  { k: 'Kotipaikka', v: 'Joensuu' },
  { k: 'Toimialue', v: 'Koko Suomi' },
  { k: 'Yhteyshenkilö', v: owner.name },
]

export function CompanyPage() {
  return (
    <>
      <PageHero
        eyebrow="Yritys"
        title={
          <>
            Joensuulainen kuljetusliike <span className="text-gold">vuodesta 2004</span>
          </>
        }
        lead={
          <p>
            Manijahti Oy on Jussi Tahvanaisen kuljetus- ja maanrakennusyritys. Autoja ja koneita on kymmeniä, mutta asioista
            sovitaan edelleen yhdellä puhelulla Jussin kanssa.
          </p>
        }
        photo={{ name: 'manijahti-lippikset', alt: 'Kaksi mustaa lippalakkia, joihin on kirjailtu kultainen MANIJAHTI-teksti', position: '52% 62%' }}
      >
        <CallButton location="company_hero" />
      </PageHero>

      <section aria-labelledby="tarina-otsikko" className="bg-bone py-20 text-coal lg:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
          <div>
            <SectionHeading id="tarina-otsikko" tone="light" eyebrow="Tarina" title="Asfaltin ajosta koko ketjuun">
              <p>
                Manijahti perustettiin keväällä 2004. Toimialoiksi tulivat maansiirto- ja asfalttikuljetukset, maanrakennustyöt, koneiden siirrot ja
                traktoriurakointi. Lisäksi Manijahti toimittaa CE-merkittyä kalliomursketta omalta louhokseltaan.
              </p>
              <p className="mt-4">
                Jussille asfaltti on tuttua jo ajalta ennen yritystä: keväällä 2026 alkoi hänen 29. kautensa asfaltin ajossa. Sama kokemus näkyy siinä, miten
                kalusto on varusteltu – kasettiautot eristetyillä kourulavoilla ja omat lavetit asfalttikoneiden siirtoihin.
              </p>
            </SectionHeading>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8">
              {facts.map((f) => (
                <div key={f.k}>
                  <dt className="eyebrow text-gold-deep">{f.k}</dt>
                  <dd className="mt-1 font-display text-[1.3rem] font-semibold">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <LeanPhoto
            name="scania-yhdistelma-talvi"
            alt="Musta Scania-yhdistelmä, jonka ovessa lukee Manijahti Oy, lumisella pihalla mäntymetsän reunassa"
            aspect="aspect-[4/5]"
            lean="2rem"
            position="18% 50%"
            sizes="(min-width: 1344px) 520px, (min-width: 1024px) 40vw, calc(100vw - 2.5rem)"
          />
        </div>
      </section>

      <section aria-labelledby="asiakkaat-otsikko" className="bg-coal py-20 lg:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <SectionHeading id="asiakkaat-otsikko" eyebrow="Asiakkaat" title="Urakoitsijoille, kunnille ja yksityisille">
              <p>Manijahdin pääasiallisia asiakkaita ovat olleet muun muassa nämä yritykset ja yhteisöt – ja lisäksi monet yksityisasiakkaat.</p>
            </SectionHeading>
            <ul className="mt-10 grid border-t border-coal-3 sm:grid-cols-2">
              {customers.map((c) => (
                <li key={c} className="border-b border-coal-3 py-3.5 font-display text-[1.2rem] font-medium text-bone sm:odd:pr-6">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid content-start gap-6">
            <GoogleReview />
          </div>
        </div>
      </section>

      <section aria-labelledby="tyo-otsikko" className="bg-coal-2 py-20 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-20">
          <LeanPhoto
            name="scania-r730-lavetti-tiehoyla"
            alt="Musta Scania R730 ja lavetilla kuljetettava työkone kesäisellä tiellä"
            aspect="aspect-[4/3]"
            position="40% 55%"
            sizes="(min-width: 1344px) 600px, (min-width: 1024px) 45vw, calc(100vw - 2.5rem)"
          />
          <div>
            <SectionHeading id="tyo-otsikko" eyebrow="Töihin" title="Kuskiksi Manijahdille?">
              <p>
                Kuljettajia tarvitaan usein etenkin asfaltti- ja maansiirtoajoihin, välillä myös lyhyemmiksi jaksoiksi tai iltavuoroon. Jos ajaminen kiinnostaa,
                soita Jussille ja kysy, mitä on tarjolla.
              </p>
            </SectionHeading>
            <PhoneLink phone={site.business.phone} location="company_drivers" className="btn btn-gold mt-9">
              Soita <span className="nowrap">{site.business.phone}</span>
            </PhoneLink>
          </div>
        </div>
      </section>

      <section aria-labelledby="tiedot-otsikko" className="bg-bone py-16 text-coal">
        <div className="wrap grid gap-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <h2 id="tiedot-otsikko" className="display-sm text-[1.6rem]">
            Yritystiedot
          </h2>
          <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            <div>
              <dt className="eyebrow text-gold-deep">Virallinen nimi</dt>
              <dd className="mt-1">{site.business.legalName}</dd>
            </div>
            <div>
              <dt className="eyebrow text-gold-deep">Y-tunnus</dt>
              <dd className="mt-1">{site.business.businessId}</dd>
            </div>
            <div>
              <dt className="eyebrow text-gold-deep">Osoite</dt>
              <dd className="mt-1">
                {site.business.address.street}, {site.business.address.postalCode} {site.business.address.city}
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-gold-deep">Toimiala</dt>
              <dd className="mt-1">Rakennuspaikan valmistelutyöt, kuljetukset</dd>
            </div>
          </dl>
        </div>
      </section>

      <CallBand location="company_cta" title="Soita Jussille – sovitaan loput puhelimessa">
        <p>Kuljetus, murske, konetyö tai talven tienhoito: kerro mitä tarvitset, niin Jussi kertoo, mitä kalustoa on vapaana.</p>
      </CallBand>
    </>
  )
}

/**
 * Palvelut – the four service areas as large alternating rows (photo + what you get), then the
 * pricing principle, FAQ and the closing call.
 */
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { CallButton, QuoteLink, SectionHeading } from '../components/brand'
import { CallBand, FaqList, LeanPhoto, PageHero } from '../components/blocks'
import { services } from '../data/content'
import { servicesFaq } from '../routes'

export function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Palvelut"
        title={
          <>
            Kuljetukset, murske <span className="text-gold">ja konetyöt</span>
          </>
        }
        lead={
          <p>
            Asfalttimassa levittimelle, murske pihaan, kaivinkone työmaalle tai aura tielle – Manijahdin kalustolla hoituu koko ketju. Valitse palvelu tai soita
            suoraan Jussille, niin selvitetään mitä työhön tarvitaan.
          </p>
        }
      >
        <CallButton location="services_hero" />
        <QuoteLink location="services_hero" />
      </PageHero>

      <section aria-label="Palvelualueet" className="bg-coal py-16 lg:py-24">
        <div className="wrap grid gap-20 lg:gap-28">
          {services.map((s, i) => (
            <article key={s.id} aria-labelledby={`palvelu-${s.id}`} className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
              <LeanPhoto
                name={s.image}
                alt={s.imageAlt}
                aspect="aspect-[4/3]"
                lean="2.2rem"
                className={i % 2 ? 'lg:order-2' : ''}
                sizes="(min-width: 1344px) 600px, (min-width: 1024px) 45vw, calc(100vw - 2.5rem)"
              />
              <div>
                <p className="eyebrow text-gold">0{i + 1}</p>
                <h2 id={`palvelu-${s.id}`} className="display mt-3 text-[clamp(1.8rem,7vw,2.4rem)] text-bone sm:text-[clamp(2.2rem,3.6vw,3rem)]">
                  {s.name}
                </h2>
                <p className="mt-5 text-xl font-medium text-gold">{s.promise}</p>
                <p className="mt-4 text-lg text-silver">{s.summary}</p>
                <ul className="chev-list mt-6 grid gap-2 text-bone sm:grid-cols-2 sm:gap-x-6">
                  {s.jobs.map((j) => (
                    <li key={j}>{j}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to={s.path} className="btn btn-gold">
                    Lue lisää <ArrowRight aria-hidden="true" className="size-5" />
                  </Link>
                  <QuoteLink location={`services_${s.id}`} service={s.formValue} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="hinta-otsikko" className="bg-bone py-20 text-coal lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <SectionHeading id="hinta-otsikko" tone="light" eyebrow="Hinnoittelu" title="Hinta tehdään työn mukaan">
            <p>
              Kiinteää hinnastoa ei ole, koska jokainen ajo ja työmaa on erilainen. Kerro työstä, niin saat hinnan juuri siihen – puhelimessa tai lomakkeella.
            </p>
          </SectionHeading>
          <div>
            <h3 className="eyebrow text-gold-deep">Hintaan vaikuttavat</h3>
            <ul className="mt-5 grid gap-4 border-t border-line pt-5 text-lg text-steel">
              <li>
                <strong className="text-coal">Matka ja paikka</strong> – mistä ja minne ajetaan, millainen työmaa on.
              </li>
              <li>
                <strong className="text-coal">Määrä ja materiaali</strong> – kuinka monta kuormaa ja mitä lajiketta.
              </li>
              <li>
                <strong className="text-coal">Kalusto</strong> – tarvitaanko kasettiautoa, lavettia, nosturia vai työkonetta kuljettajineen.
              </li>
              <li>
                <strong className="text-coal">Kesto ja aikataulu</strong> – yksittäinen keikka, viikkojen urakka vai koko kausi.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="ukk-otsikko" className="bg-coal py-20 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <SectionHeading id="ukk-otsikko" eyebrow="Kysyttyä" title="Ennen kuin soitat" />
          <FaqList items={servicesFaq} />
        </div>
      </section>

      <CallBand location="services_cta" title="Kerro työ – kalusto järjestyy" />
    </>
  )
}

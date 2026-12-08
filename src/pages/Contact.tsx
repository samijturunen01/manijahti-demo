/**
 * Yhteystiedot – the quote form is the first content after the page heading; then the contact
 * channels, the click-to-load map, company details and FAQ. Preselection: ?palvelu=<service>.
 * No opening hours are published, so there is no live open status.
 */
import { useMemo } from 'react'
import { useLocation } from 'react-router'
import { ArrowDown, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import type { FormValues } from '../core/forms/types'
import { useIsClient } from '../core/hooks/useIsClient'
import { ClickToLoadEmbed } from '../core/media/ClickToLoadEmbed'
import { EmailLink, ExternalLink, PhoneLink, ctaClick } from '../core/media/links'
import { SectionLink } from '../core/routing/links'
import { site } from '../core/runtime'
import { CallButton, SectionHeading } from '../components/brand'
import { FaqList, PageHero } from '../components/blocks'
import { InquiryForm } from '../components/InquiryForm'
import { links, owner } from '../data/content'
import { serviceOptions } from '../forms'
import { contactFaq } from '../routes'

/** Reads the preselection from the URL once hydrated (the prerendered HTML has none). */
function usePreset(): Partial<FormValues> | undefined {
  const isClient = useIsClient()
  const { search } = useLocation()
  return useMemo(() => {
    if (!isClient) return undefined
    const service = new URLSearchParams(search).get('palvelu') ?? ''
    return serviceOptions.some((o) => o.value === service) ? { service } : undefined
  }, [isClient, search])
}

const card = 'flex h-full flex-col gap-2 border border-coal-3 bg-coal-2 p-6 transition-colors hover:border-gold'

export function ContactPage() {
  const preset = usePreset()
  const a = site.business.address
  return (
    <>
      <PageHero
        eyebrow="Yhteystiedot"
        title={
          <>
            Soita Jussille <span className="text-gold">tai jätä tarjouspyyntö</span>
          </>
        }
        lead={<p>Nopeimmin asiat hoituvat puhelimella. Jos haluat kertoa työstä kirjallisesti, täytä lomake – Jussi palaa asiaan.</p>}
      >
        <CallButton location="contact_hero" />
        <SectionLink to="/yhteystiedot#lomake" className="btn btn-line text-bone" onClick={ctaClick('contact_hero', 'lomake')}>
          Täytä lomake <ArrowDown aria-hidden="true" className="size-5" />
        </SectionLink>
      </PageHero>

      <section id="lomake" aria-labelledby="form-title" tabIndex={-1} className="bg-bone py-14 text-coal focus:outline-none lg:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20">
          <SectionHeading id="form-title" tone="light" eyebrow="Tarjouspyyntö" title="Kerro, mitä pitää liikuttaa">
            <p>Kuljetus, sora tai murske, konetyö tai talvikunnossapito: kerro mitä, missä ja milloin. Mitä tarkemmin kerrot, sitä nopeammin saat hinnan.</p>
            <p className="mt-4">
              Mieluummin puhelimessa?{' '}
              <PhoneLink phone={site.business.phone} location="contact_form_side" className="link nowrap text-coal">
                Soita {site.business.phone}
              </PhoneLink>
            </p>
          </SectionHeading>
          <div className="bg-white p-6 sm:p-10">
            <InquiryForm key={preset?.service ?? 'none'} initialValues={preset} />
          </div>
        </div>
      </section>

      <section aria-labelledby="kanavat-otsikko" className="bg-coal py-16 lg:py-20">
        <div className="wrap">
          <h2 id="kanavat-otsikko" className="eyebrow text-gold">
            Yhteystiedot
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <li>
              <PhoneLink phone={site.business.phone} location="contact_card" className={card}>
                <Phone aria-hidden="true" className="size-6 text-gold" />
                <span className="font-display text-[1.6rem] font-semibold text-bone">{site.business.phone}</span>
                <span className="text-silver">{owner.name} – tilaukset, tarjoukset ja kalustokyselyt</span>
              </PhoneLink>
            </li>
            <li>
              <EmailLink email={site.business.email} location="contact_card" className={card}>
                <Mail aria-hidden="true" className="size-6 text-gold" />
                <span className="font-display text-[1.25rem] font-semibold break-all text-bone">{site.business.email}</span>
                <span className="text-silver">Kun haluat lähettää liitteitä, kuten piirustuksia tai kuvia</span>
              </EmailLink>
            </li>
            <li>
              <ExternalLink href={links.directions} className={card} onClick={ctaClick('contact_card', 'reittiohjeet', 'directions_click')}>
                <MapPin aria-hidden="true" className="size-6 text-gold" />
                <span className="font-display text-[1.25rem] font-semibold text-bone">
                  {a.street}, {a.postalCode} {a.city}
                </span>
                <span className="text-silver">Joensuu · katso reittiohjeet</span>
              </ExternalLink>
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="kartta-otsikko" className="border-y border-coal-3 bg-coal-2 py-16 lg:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <SectionHeading id="kartta-otsikko" eyebrow="Sijainti" title="Niittylahdessa, Joensuussa">
              <p>Manijahti Oy, {a.street}, {a.postalCode} {a.city}. Toimialueena on koko Suomi.</p>
            </SectionHeading>
            <div className="mt-8 flex flex-wrap gap-3">
              <ExternalLink href={links.directions} className="btn btn-gold" onClick={ctaClick('contact_map', 'reittiohjeet', 'directions_click')}>
                <Navigation aria-hidden="true" className="size-5" /> Katso reittiohjeet
              </ExternalLink>
              <ExternalLink href={links.maps} className="btn btn-line text-bone">
                Avaa Google Mapsissa
              </ExternalLink>
            </div>
          </div>
          <ClickToLoadEmbed
            title="Kartta: Manijahti Oy, Koposenniemenkuja 2, Niittylahti"
            src={links.mapEmbed}
            buttonLabel="Näytä kartta"
            className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border border-coal-3 bg-coal sm:aspect-[16/10]"
            frameClassName="absolute inset-0 h-full w-full border-0"
            buttonClassName="btn btn-gold"
          >
            <div className="grid max-w-sm justify-items-center gap-3 p-6 text-center text-silver">
              <MapPin aria-hidden="true" className="size-8 text-gold" />
              <p>Kartta ladataan Google Mapsista vasta, kun avaat sen.</p>
            </div>
          </ClickToLoadEmbed>
        </div>
      </section>

      <section aria-labelledby="ukk-otsikko" className="bg-coal py-16 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div>
            <SectionHeading id="ukk-otsikko" eyebrow="Kysyttyä" title="Usein kysytyt kysymykset" />
            <dl className="mt-10 grid gap-4 text-silver">
              <div>
                <dt className="eyebrow text-gold">Yritys</dt>
                <dd className="mt-1 text-bone">
                  {site.business.legalName} · Y-tunnus {site.business.businessId}
                </dd>
              </div>
            </dl>
          </div>
          <FaqList items={contactFaq} />
        </div>
      </section>
    </>
  )
}

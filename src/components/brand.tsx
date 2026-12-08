/**
 * Brand primitives: the authentic gold wordmark (traced from the company's website header),
 * section headings with the gold M-lean rule, the warning stripe and the two conversion buttons
 * (call Jussi / ask for a quote) used everywhere.
 */
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Phone } from 'lucide-react'
import { PhoneLink, ctaClick } from '../core/media/links'
import { asset, site } from '../core/runtime'

/** Logo viewBox 4467 × 498 (public/brand/logo.svg). */
export const LOGO_W = 4467
export const LOGO_H = 498

export function Logo({ className, alt = 'Manijahti Oy', eager }: { className?: string; alt?: string; eager?: boolean }) {
  return <img src={asset('brand/logo.svg')} alt={alt} width={LOGO_W} height={LOGO_H} className={className} loading={eager ? 'eager' : 'lazy'} decoding="async" />
}

export function GoldRule({ className = '' }: { className?: string }) {
  return <span aria-hidden="true" className={`gold-rule block ${className}`} />
}

export function Stripe({ className = '' }: { className?: string }) {
  return <span aria-hidden="true" className={`stripe block ${className}`} />
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
  tone = 'dark',
  className = '',
  as: H = 'h2',
}: {
  id?: string
  eyebrow?: string
  title: ReactNode
  children?: ReactNode
  tone?: 'dark' | 'light'
  className?: string
  as?: 'h1' | 'h2'
}) {
  const dark = tone === 'dark'
  return (
    <div className={className}>
      {eyebrow ? <p className={`eyebrow ${dark ? 'text-gold' : 'text-gold-deep'}`}>{eyebrow}</p> : null}
      <H id={id} className={`display mt-3 text-[clamp(1.85rem,7.4vw,2.6rem)] sm:text-[clamp(2.4rem,4.6vw,3.6rem)] ${dark ? 'text-bone' : 'text-coal'}`}>
        {title}
      </H>
      <GoldRule className="mt-6 w-20" />
      {children ? <div className={`mt-6 max-w-2xl text-lg ${dark ? 'text-silver' : 'text-steel'}`}>{children}</div> : null}
    </div>
  )
}

/** Primary CTA: call Jussi. The phone number is always visible in the label. */
export function CallButton({ location, className = '', label = 'Soita Jussille' }: { location: string; className?: string; label?: string }) {
  return (
    <PhoneLink phone={site.business.phone} location={location} className={`btn btn-gold ${className}`}>
      <Phone aria-hidden="true" className="size-5 flex-none" strokeWidth={2.4} />
      <span>
        {label} <span className="nowrap">{site.business.phone}</span>
      </span>
    </PhoneLink>
  )
}

/** Secondary CTA: the quote form, optionally with the service preselected. */
export function QuoteLink({
  location,
  service,
  className = 'btn btn-line text-bone',
  children = 'Pyydä tarjous',
}: {
  location: string
  service?: string
  className?: string
  children?: ReactNode
}) {
  const to = `/yhteystiedot${service ? `?palvelu=${service}` : ''}#lomake`
  return (
    <Link to={to} className={className} onClick={ctaClick(location, service ? `tarjous_${service}` : 'tarjous')}>
      <span>{children}</span>
      <ArrowRight aria-hidden="true" className="size-5 flex-none" />
    </Link>
  )
}

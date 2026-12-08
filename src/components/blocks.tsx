/**
 * Reusable page blocks: page hero, leaning photo frame, FAQ, Google review card, breadcrumbs and
 * the closing call band. All on the coal/bone palette of the brand kit.
 */
import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router'
import { ChevronRight, Star } from 'lucide-react'
import { ExternalLink } from '../core/media/links'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { google, links, type FaqItem } from '../data/content'
import { CallButton, GoldRule, QuoteLink, Stripe } from './brand'

/** A photo in a frame cut at the M-lean, revealed along the same angle when scrolled into view. */
export function LeanPhoto({
  name,
  alt,
  sizes,
  aspect = 'aspect-[4/5]',
  lean = '1.6rem',
  className = '',
  caption,
  position,
  priority,
}: {
  name: string
  alt: string
  sizes: string
  aspect?: string
  lean?: string
  className?: string
  caption?: ReactNode
  position?: string
  priority?: boolean
}) {
  return (
    <figure className={className}>
      <div
        className={`lean relative overflow-hidden bg-coal-2 ${aspect}`}
        style={{ '--lean': lean } as CSSProperties}
        data-reveal={priority ? undefined : ""}
      >
        <ResponsiveImage
          name={name as ImageName}
          alt={alt}
          sizes={sizes}
          fill
          priority={priority}
          imgClassName="h-full w-full object-cover"
          imgStyle={position ? { objectPosition: position } : undefined}
        />
      </div>
      {caption ? <figcaption className="mt-3 pl-1 text-sm text-ash">{caption}</figcaption> : null}
    </figure>
  )
}

export function Breadcrumbs({ items }: { items: Array<{ to?: string; label: string }> }) {
  return (
    <nav aria-label="Murupolku" className="text-sm text-silver">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {i > 0 ? <ChevronRight aria-hidden="true" className="size-3.5 text-ash" /> : null}
            {item.to ? (
              <Link to={item.to} className="link text-silver hover:text-bone">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-bone">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** Sub-page hero: coal, oversized title, lead and actions; optional photo on the right. */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  photo,
  crumbs,
  titleClass = 'text-[clamp(2.05rem,9vw,3rem)] sm:text-[clamp(2.8rem,6vw,4.9rem)]',
}: {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  children?: ReactNode
  photo?: { name: string; alt: string; position?: string }
  crumbs?: Array<{ to?: string; label: string }>
  titleClass?: string
}) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden border-b border-coal-3 bg-coal">
      <div className={`wrap grid gap-10 pt-10 pb-14 lg:pt-14 lg:pb-20 ${photo ? 'lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-14' : ''}`}>
        <div>
          {crumbs ? <Breadcrumbs items={crumbs} /> : null}
          <p className={`eyebrow text-gold ${crumbs ? 'mt-8' : ''}`}>{eyebrow}</p>
          <h1 id="page-title" className={`display mt-4 text-bone ${titleClass}`}>
            {title}
          </h1>
          <GoldRule className="mt-7 w-24" />
          {lead ? <div className="mt-7 max-w-2xl text-lg text-silver sm:text-xl">{lead}</div> : null}
          {children ? <div className="mt-9 flex flex-wrap items-center gap-3">{children}</div> : null}
        </div>
        {photo ? (
          <LeanPhoto
            name={photo.name}
            alt={photo.alt}
            position={photo.position}
            priority
            aspect="aspect-[5/4] lg:aspect-[4/5]"
            sizes="(min-width: 1344px) 440px, (min-width: 1024px) 33vw, calc(100vw - 2.5rem)"
          />
        ) : null}
      </div>
    </section>
  )
}

export function FaqList({ items, tone = 'dark' }: { items: readonly FaqItem[]; tone?: 'dark' | 'light' }) {
  const dark = tone === 'dark'
  return (
    <div className={`border-t ${dark ? 'border-coal-3' : 'border-line'}`}>
      {items.map((f) => (
        <details key={f.question} className={`group border-b ${dark ? 'border-coal-3' : 'border-line'}`}>
          <summary
            className={`flex min-h-16 list-none items-center justify-between gap-6 py-5 font-display text-[1.2rem] font-semibold sm:text-[1.35rem] [&::-webkit-details-marker]:hidden ${
              dark ? 'text-bone hover:text-gold' : 'text-coal hover:text-gold-deep'
            }`}
          >
            {f.question}
            <span aria-hidden="true" className={`relative size-5 flex-none ${dark ? 'text-gold' : 'text-gold-deep'}`}>
              <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-current" />
              <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-current transition-transform group-open:scale-y-0" />
            </span>
          </summary>
          <p className={`max-w-3xl pb-6 text-lg ${dark ? 'text-silver' : 'text-steel'}`}>{f.answer}</p>
        </details>
      ))}
    </div>
  )
}

function Stars({ n, className = '' }: { n: number; className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`size-4 ${i < n ? 'fill-gold text-gold' : 'text-ash'}`} />
      ))}
    </span>
  )
}

/** Google rating + the only review with text, quoted verbatim, with the source and the link. */
export function GoogleReview({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const dark = tone === 'dark'
  const q = google.quotes[0]
  return (
    <figure className={`relative p-7 sm:p-9 ${dark ? 'bg-coal-2' : 'bg-white'}`}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <Stars n={q.stars} />
        <span className={`text-sm ${dark ? 'text-silver' : 'text-steel'}`}>Google-arvostelu · {q.when}</span>
      </div>
      <blockquote className={`display mt-5 text-[clamp(2rem,6vw,3rem)] normal-case ${dark ? 'text-bone' : 'text-coal'}`}>
        <p>”{q.text}”</p>
      </blockquote>
      <figcaption className={`mt-4 font-semibold ${dark ? 'text-gold' : 'text-gold-deep'}`}>– {q.author}</figcaption>
      <div className={`mt-7 border-t pt-5 text-sm ${dark ? 'border-coal-3 text-silver' : 'border-line text-steel'}`}>
        <p>
          <strong className={dark ? 'text-bone' : 'text-coal'}>
            Google-arvio {google.rating} / 5 · {google.count} arvostelua
          </strong>{' '}
          (tarkistettu {google.checked}). Arvostelut on poimittu sellaisinaan yrityksen Google-profiilista.
        </p>
        <ExternalLink href={links.reviews} className={`link mt-2 inline-block ${dark ? 'text-gold' : 'text-gold-deep'}`}>
          Lue kaikki arvostelut Googlessa
        </ExternalLink>
      </div>
    </figure>
  )
}

/** Closing call band: photo of the black Scania + the call and the quote. */
export function CallBand({ title, children, location, service }: { title: ReactNode; children?: ReactNode; location: string; service?: string }) {
  return (
    <section aria-labelledby={`${location}-cta`} className="relative overflow-hidden bg-coal">
      <Stripe />
      <div className="wrap grid gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:py-24">
        <div>
          <p className="eyebrow text-gold">Savussa ei saa olla katkoja</p>
          <h2 id={`${location}-cta`} className="display mt-4 text-[clamp(2rem,8vw,2.8rem)] text-bone sm:text-[clamp(2.6rem,5vw,4.2rem)]">
            {title}
          </h2>
          <GoldRule className="mt-7 w-20" />
          <div className="mt-7 max-w-xl text-lg text-silver">
            {children ?? <p>Kerro mitä, mistä ja minne – Jussi kertoo saman tien, mitä kalustoa työhön on vapaana ja mitä se maksaa.</p>}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <CallButton location={location} />
            <QuoteLink location={location} service={service} />
          </div>
        </div>
        <LeanPhoto
          name="scania-yhdistelma-talvi"
          alt="Musta Scania-yhdistelmä, jonka ovessa lukee Manijahti Oy, lumisella pihalla mäntymetsän reunassa"
          aspect="aspect-[16/10]"
          lean="2.2rem"
          position="20% 50%"
          sizes="(min-width: 1344px) 600px, (min-width: 1024px) 45vw, calc(100vw - 2.5rem)"
        />
      </div>
    </section>
  )
}

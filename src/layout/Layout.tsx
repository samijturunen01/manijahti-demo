/**
 * Manijahti layout: coal header with the authentic gold wordmark and Jussi's number, the coal
 * footer with the "Konseptidemo" notice, and a mobile call bar (call Jussi / quote request).
 */
import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { FileText, Menu, Phone, X } from 'lucide-react'
import { Main, SkipLink } from '../core/a11y/landmarks'
import { DemoNotice } from '../core/demo/DemoNotice'
import { EmailLink, ExternalLink, PhoneLink, ctaClick } from '../core/media/links'
import { PrivacyLink } from '../core/privacy/PrivacyNotice'
import { useMainNav } from '../core/routing/hooks'
import { HomeLink, NavItemLink } from '../core/routing/links'
import { useDisclosure } from '../core/routing/useDisclosure'
import { useStickyHeaderOffset } from '../core/routing/useStickyHeaderOffset'
import { site } from '../core/runtime'
import { GoldRule, Logo, Stripe } from '../components/brand'
import { links, owner, services } from '../data/content'

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `relative block px-2.5 py-2 font-display text-[1.02rem] font-semibold uppercase tracking-[0.08em] transition-colors xl:px-3.5 after:absolute after:inset-x-2.5 xl:after:inset-x-3.5 after:-bottom-0.5 after:h-[3px] after:origin-left after:bg-gold after:transition-transform ${
    isActive ? 'text-gold after:scale-x-100' : 'text-silver hover:text-bone after:scale-x-0 hover:after:scale-x-100'
  }`

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-14 items-center justify-between border-b border-coal-3 py-3 font-display text-[1.6rem] font-semibold uppercase tracking-[0.04em] ${
    isActive ? 'text-gold' : 'text-bone'
  }`

/** Reveals [data-reveal] elements once they scroll into view (IntersectionObserver only). */
function useReveals() {
  const { pathname } = useLocation()
  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-reveal='in'])")]
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.setAttribute('data-reveal', 'in'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'in')
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.04 },
    )
    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])
}

export function Layout() {
  const header = useRef<HTMLElement>(null)
  useStickyHeaderOffset(header)
  const nav = useMainNav()
  const menu = useDisclosure()
  useReveals()

  return (
    <div className="flex min-h-screen flex-col bg-coal">
      <SkipLink />
      <header ref={header} className="sticky top-0 z-40 border-b border-coal-3 bg-coal/95 backdrop-blur">
        <div className="wrap flex h-16 items-center justify-between gap-4 lg:h-[4.75rem]">
          <HomeLink className="-ml-1 flex-none p-1" aria-label="Manijahti Oy – etusivulle">
            <Logo eager alt="" className="h-[1.15rem] w-auto min-[400px]:h-[1.35rem] lg:h-[1.45rem] xl:h-[1.6rem]" />
          </HomeLink>
          <nav aria-label="Päävalikko" data-nav="main" className="hidden lg:block">
            <ul className="flex items-center">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={desktopLink} />
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <PhoneLink
              phone={site.business.phone}
              location="header"
              className="btn btn-gold hidden min-h-11 px-4 py-2 text-[0.98rem] sm:inline-flex"
            >
              <Phone aria-hidden="true" className="size-4" strokeWidth={2.6} />
              <span className="nowrap">{site.business.phone}</span>
            </PhoneLink>
            <button
              {...menu.buttonProps}
              className="inline-flex min-h-11 items-center gap-2 px-3 py-2 font-display text-base font-semibold uppercase tracking-[0.08em] text-bone lg:hidden"
            >
              {menu.open ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
              <span className="max-[379px]:sr-only">{menu.open ? 'Sulje' : 'Valikko'}</span>
            </button>
          </div>
        </div>
        <nav
          {...menu.panelProps}
          aria-label="Mobiilivalikko"
          data-nav="mobile"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-coal-3 bg-coal lg:hidden"
        >
          <div className="wrap pt-2 pb-10">
            <ul>
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={mobileLink} />
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <PhoneLink phone={site.business.phone} location="mobile_menu" className="btn btn-gold w-full">
                <Phone aria-hidden="true" className="size-5" strokeWidth={2.4} />
                <span>
                  Soita Jussille <span className="nowrap">{site.business.phone}</span>
                </span>
              </PhoneLink>
              <Link to="/yhteystiedot#lomake" className="btn btn-line w-full text-bone" onClick={ctaClick('mobile_menu', 'tarjous')}>
                Pyydä tarjous
              </Link>
            </div>
          </div>
        </nav>
      </header>

      <Main className="flex-1 focus:outline-none">
        <Outlet />
      </Main>

      <footer className="border-t border-coal-3 bg-coal pb-24 text-silver md:pb-0">
        <Stripe />
        <div className="wrap grid gap-12 pt-16 pb-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo className="h-auto w-56" />
            <p className="mt-6 max-w-xs">
              Kuljetukset, murske ja koneurakointi Joensuusta koko Suomeen – vuodesta 2004.
            </p>
            <GoldRule className="mt-6 w-14" />
          </div>
          <div>
            <h2 className="eyebrow text-gold">Yhteystiedot</h2>
            <ul className="mt-4 grid gap-2">
              <li className="text-bone">{owner.name}</li>
              <li>
                <PhoneLink phone={site.business.phone} location="footer" className="nowrap font-semibold text-bone hover:text-gold" />
              </li>
              <li>
                <EmailLink email={site.business.email} location="footer" className="break-all text-bone hover:text-gold" />
              </li>
              <li className="pt-2">
                {site.business.address.street}
                <br />
                {site.business.address.postalCode} {site.business.address.city} (Joensuu)
              </li>
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-gold">Palvelut</h2>
            <ul className="mt-4 grid gap-2">
              {services.map((s) => (
                <li key={s.id}>
                  <Link to={s.path} className="text-bone hover:text-gold">
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/kalusto" className="text-bone hover:text-gold">
                  Kalusto
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-gold">Sivut</h2>
            <ul className="mt-4 grid gap-2">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-bone hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <ExternalLink href={links.facebook} className="link text-bone hover:text-gold">
                  Manijahti Facebookissa
                </ExternalLink>
              </li>
            </ul>
          </div>
        </div>
        <div className="wrap flex flex-col gap-3 border-t border-coal-3 pt-6 pb-10 text-sm md:flex-row md:items-center md:justify-between">
          <p>
            © {site.business.legalName} · Y-tunnus {site.business.businessId}
          </p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <PrivacyLink className="text-bone underline underline-offset-4" />
            <DemoNotice className="text-ash">– Hades Designin ehdotus uudeksi verkkosivustoksi, ei yrityksen virallinen sivusto.</DemoNotice>
          </p>
        </div>
      </footer>

      {/* Mobile call bar: call Jussi and the quote request within one thumb's reach. */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-[1fr_auto] gap-2 border-t border-coal-3 bg-coal/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <PhoneLink phone={site.business.phone} location="mobile_bar" className="btn btn-gold min-h-12 w-full px-3 text-[1rem] tracking-[0.03em]">
          <Phone aria-hidden="true" className="size-5" strokeWidth={2.4} />
          <span>
            Soita <span className="nowrap">{site.business.phone}</span>
          </span>
        </PhoneLink>
        <Link to="/yhteystiedot#lomake" className="btn btn-line min-h-12 px-3.5 text-[1rem] text-bone" onClick={ctaClick('mobile_bar', 'tarjous')}>
          <FileText aria-hidden="true" className="size-5" />
          <span className="max-[419px]:sr-only">Tarjous</span>
        </Link>
      </div>
    </div>
  )
}

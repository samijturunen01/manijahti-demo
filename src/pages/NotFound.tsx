/**
 * 404 – "Väärä risteys": helps the visitor to the right page or straight to the phone.
 */
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { CallButton, GoldRule, Logo, Stripe } from '../components/brand'

const roads = [
  { to: '/', label: 'Etusivu' },
  { to: '/palvelut', label: 'Palvelut' },
  { to: '/kalusto', label: 'Kalusto' },
  { to: '/yhteystiedot', label: 'Yhteystiedot ja tarjouspyyntö' },
]

export function NotFound() {
  return (
    <section className="bg-coal">
      <Stripe />
      <div className="wrap grid gap-12 py-20 lg:grid-cols-[1.2fr_1fr] lg:py-28">
        <div>
          <p className="eyebrow text-gold">Virhe 404</p>
          <h1 className="display mt-4 text-[clamp(2.2rem,8vw,4.8rem)] text-bone">Tästä ei pääse läpi</h1>
          <GoldRule className="mt-7 w-24" />
          <p className="mt-7 max-w-xl text-lg text-silver">
            Hakemaasi sivua ei ole olemassa tai se on siirretty. Valitse oikea tie alta – tai soita suoraan Jussille, niin asia hoituu puhelimessa.
          </p>
          <div className="mt-9">
            <CallButton location="not_found" />
          </div>
        </div>
        <div className="grid content-end gap-8">
          <Logo alt="" className="hidden h-auto w-64 lg:block" />
          <ul className="border-t border-coal-3">
            {roads.map((r) => (
              <li key={r.to} className="border-b border-coal-3">
                <Link to={r.to} className="group flex min-h-16 items-center justify-between py-4 font-display text-[1.5rem] font-semibold uppercase text-bone hover:text-gold">
                  {r.label}
                  <ArrowRight aria-hidden="true" className="size-6 text-gold transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

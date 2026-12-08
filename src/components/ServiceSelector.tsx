/**
 * Service list selector (tab pattern), Prompt §9:
 *  - every panel sits in the same grid cell, so the area always has the height of the tallest
 *    panel and choosing a service never moves the page below it;
 *  - a mouse hover previews a service after a short intent delay without selecting it; the preview
 *    stays while the pointer moves into the panel and returns to the selected service when the
 *    pointer leaves the whole selector. Touch, pen and keyboard select as usual.
 */
import { useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { track } from '../core/analytics'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { services } from '../data/content'
import { QuoteLink } from './brand'

const INTENT_MS = 100

export function ServiceSelector() {
  const [selected, setSelected] = useState(0)
  const [preview, setPreview] = useState<number | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const base = useId()
  const shown = preview ?? selected

  const select = (i: number, focus = false) => {
    window.clearTimeout(timer.current)
    setPreview(null)
    setSelected(i)
    track('service_interest', { service: services[i].id, location: 'home_selector' })
    if (focus) tabs.current[i]?.focus()
  }

  const onTabEnter = (i: number) => (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setPreview(i), INTENT_MS)
  }
  const onTabLeave = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
  }
  const onSelectorLeave = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
    setPreview(null)
  }

  const onKeyDown = (e: KeyboardEvent) => {
    const last = services.length - 1
    const map: Record<string, number> = {
      ArrowDown: selected === last ? 0 : selected + 1,
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowUp: selected === 0 ? last : selected - 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }
    if (!(e.key in map)) return
    e.preventDefault()
    select(map[e.key], true)
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14" onPointerLeave={onSelectorLeave} data-service-selector>
      <div
        role="tablist"
        aria-label="Palvelut"
        aria-orientation="vertical"
        className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 lg:gap-0 lg:border-t lg:border-coal-3"
        onKeyDown={onKeyDown}
      >
        {services.map((s, i) => {
          const isSel = i === selected
          const isPrev = preview === i && !isSel
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={isSel}
              aria-controls={`${base}-panel-${i}`}
              tabIndex={isSel ? 0 : -1}
              onClick={() => select(i)}
              onPointerEnter={onTabEnter(i)}
              onPointerLeave={onTabLeave}
              data-preview={isPrev ? 'true' : undefined}
              className={`group relative flex min-h-14 items-center gap-4 border px-4 py-3 text-left transition-colors lg:border-0 lg:border-b lg:border-coal-3 lg:px-1 lg:py-6 ${
                isSel
                  ? 'border-gold bg-gold text-coal lg:bg-transparent lg:text-gold'
                  : isPrev
                    ? 'border-ash bg-coal-2 text-bone lg:bg-coal-2/70'
                    : 'border-coal-3 bg-coal-2 text-silver hover:text-bone lg:bg-transparent'
              }`}
            >
              <span aria-hidden="true" className={`hidden w-9 flex-none font-display text-sm font-semibold tracking-[0.12em] lg:block ${isSel ? 'text-gold' : 'text-ash'}`}>
                0{i + 1}
              </span>
              <span className="font-display text-[1.15rem] leading-tight font-semibold uppercase tracking-[0.03em] sm:text-[1.25rem] lg:text-[1.65rem]">{s.name}</span>
              <span
                aria-hidden="true"
                className={`gold-rule ml-auto hidden flex-none transition-[width] duration-300 lg:block ${isSel ? 'w-12' : isPrev ? 'w-6 opacity-60' : 'w-0'}`}
              />
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)]">
        {services.map((s, i) => {
          const active = i === shown
          return (
            <div
              key={s.id}
              role="tabpanel"
              id={`${base}-panel-${i}`}
              aria-labelledby={`${base}-tab-${i}`}
              inert={!active}
              className={`flex flex-col [grid-area:1/1] ${active ? 'visible' : 'invisible'}`}
              data-service-panel={s.id}
            >
              <div className="lean relative aspect-[16/10] overflow-hidden bg-coal-2" style={{ '--lean': '2.4rem' } as CSSProperties}>
                <ResponsiveImage
                  name={s.image as ImageName}
                  alt={s.imageAlt}
                  sizes="(min-width: 1344px) 700px, (min-width: 1024px) 55vw, calc(100vw - 2.5rem)"
                  fill
                  imgClassName="h-full w-full object-cover"
                />
              </div>
              <h3 className="display-sm mt-7 text-[1.65rem] text-bone sm:text-[2rem]">{s.title}</h3>
              <p className="mt-3 text-lg font-medium text-gold">{s.promise}</p>
              <p className="mt-3 text-silver">{s.who}</p>
              <ul className="chev-list mt-5 grid gap-x-6 gap-y-2 text-bone sm:grid-cols-2">
                {s.jobs.slice(0, 4).map((j) => (
                  <li key={j}>{j}</li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-3 pt-8">
                <Link to={s.path} className="btn btn-gold">
                  <span>{s.name}</span>
                  <ArrowRight aria-hidden="true" className="size-5" />
                </Link>
                <QuoteLink location="home_selector" service={s.formValue} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

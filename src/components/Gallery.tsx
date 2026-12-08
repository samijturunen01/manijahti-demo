/**
 * Photo gallery with a fullscreen viewer (native <dialog>: focus trap, Escape and backdrop close
 * come from the browser). Arrow keys and the buttons move between photos.
 */
import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'

export interface GalleryPhoto {
  name: string
  alt: string
  caption: string
  position?: string
}

export function Gallery({ photos }: { photos: readonly GalleryPhoto[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const current = photos[index]

  const open = (i: number) => {
    setIndex(i)
    dialog.current?.showModal()
  }
  const step = (d: number) => setIndex((i) => (i + d + photos.length) % photos.length)
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  return (
    <>
      <ul className="grid grid-flow-dense auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 md:grid-cols-3 lg:grid-cols-4" data-gallery>
        {photos.map((p, i) => (
          <li key={p.name} className={i % 5 === 0 ? 'row-span-2' : ''}>
            <button
              type="button"
              onClick={() => open(i)}
              className="group lean relative block h-full w-full overflow-hidden bg-coal-2"
              style={{ '--lean': '1.1rem' } as CSSProperties}
              aria-label={`Avaa kuva: ${p.caption}`}
            >
              <ResponsiveImage
                name={p.name as ImageName}
                alt=""
                fill
                sizes="(min-width: 1344px) 300px, (min-width: 1024px) 23vw, (min-width: 768px) 31vw, 46vw"
                imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                imgStyle={p.position ? { objectPosition: p.position } : undefined}
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Kuvagalleria"
        onKeyDown={onKey}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close()
        }}
        className="lightbox m-auto max-h-[100dvh] max-w-[100vw] bg-transparent p-0 text-bone backdrop:bg-coal/90"
      >
        {current ? (
          <figure className="flex max-h-[100dvh] flex-col items-center gap-3 p-3 sm:p-6">
            <div className="relative">
              <ResponsiveImage
                name={current.name as ImageName}
                alt={current.alt}
                sizes="(min-width: 1024px) 70vw, 100vw"
                imgClassName="max-h-[calc(100dvh-9rem)] w-auto max-w-[min(94vw,80rem)] object-contain"
              />
            </div>
            <figcaption className="max-w-2xl text-center text-silver">
              {current.caption} <span className="text-ash">· {index + 1} / {photos.length}</span>
            </figcaption>
            <div className="flex gap-2">
              <button type="button" onClick={() => step(-1)} className="btn btn-line min-h-11 px-4 text-bone" aria-label="Edellinen kuva">
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button type="button" onClick={() => dialog.current?.close()} className="btn btn-gold min-h-11 px-5" autoFocus>
                <X aria-hidden="true" className="size-5" /> Sulje
              </button>
              <button type="button" onClick={() => step(1)} className="btn btn-line min-h-11 px-4 text-bone" aria-label="Seuraava kuva">
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          </figure>
        ) : null}
      </dialog>
    </>
  )
}

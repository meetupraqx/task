import { HERO, MARQUEE_SOCIETIES } from '../content'
import { delay } from '../lib/utils'

/**
 * Infinite logo strip. The list is rendered twice and the track slides by
 * exactly -50%, so the loop has no visible seam. Hover pauses it, the edges
 * fade out with a CSS mask, and reduced-motion users get a static row.
 */
export function SocietyMarquee() {
  return (
    <div className="anim-rise shrink-0 border-t border-fg-primary/8 pb-10 pt-7 md:pb-14" style={delay(700)}>
      <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-fg-secondary">
        {HERO.marqueeLabel}
      </p>

      <div className="marquee-mask group overflow-hidden">
        <div className="flex w-max animate-marquee items-center will-change-transform group-hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1 || undefined}>
              {MARQUEE_SOCIETIES.map((society) => (
                <li
                  key={society.name}
                  className="flex h-14 w-[148px] shrink-0 items-center justify-center md:h-20 md:w-[178px]"
                >
                  <img
                    src={society.src}
                    alt={copy === 0 ? `${society.name} logo` : ''}
                    loading={copy === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="max-h-full max-w-full object-contain opacity-60 brightness-0 invert transition-opacity duration-300 hover:opacity-100"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}

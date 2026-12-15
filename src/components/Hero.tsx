import { HERO } from '../content'
import { delay } from '../lib/utils'
import { HeroSearch } from './HeroSearch'
import { SocietyMarquee } from './SocietyMarquee'
import { SocietyNetwork } from './SocietyNetwork'

/**
 * Layout by breakpoint:
 *  - mobile / tablet (< 1024px): one column, the diagram sits under the copy
 *  - desktop (>= 1024px): copy left, diagram right
 * The society strip always pins to the bottom of the first screen.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Backdrop: faint dot grid that fades out from behind the diagram */}
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto flex min-h-svh w-full max-w-7xl flex-col px-6">
        <div className="flex flex-1 flex-col justify-center pb-12 pt-28 md:pt-36 lg:pb-16 lg:pt-28">
          <div className="grid items-center gap-14 md:gap-16 lg:grid-cols-2 lg:gap-10 xl:gap-16">
            <div>
              <h1
                id="hero-title"
                style={delay(120)}
                className="anim-rise max-w-2xl text-balance text-[clamp(2.4rem,12.4vw,3rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-fg-primary sm:text-6xl md:text-7xl lg:text-6xl xl:text-7xl"
              >
                {HERO.titleLead}{' '}
                <span className="ink-word" style={delay(850)}>
                  {HERO.titleAccent}
                </span>
                .
              </h1>

              <p
                style={delay(240)}
                className="anim-rise mt-6 max-w-[48ch] text-pretty text-base leading-relaxed text-fg-secondary md:mt-7 md:text-lg"
              >
                {HERO.subtitle}
              </p>

              <HeroSearch />
            </div>

            <div className="anim-rise mx-auto w-full max-w-[36rem] lg:max-w-none" style={delay(200)}>
              <SocietyNetwork />
            </div>
          </div>
        </div>

        <SocietyMarquee />
      </div>
    </section>
  )
}

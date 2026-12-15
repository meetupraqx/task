import { useEffect, useRef, useState, type FormEvent } from 'react'
import { DEMO_URL, HERO, SITE_URL } from '../content'
import { cn, delay } from '../lib/utils'
import { ArrowUpRightIcon, SearchIcon, SpinnerIcon } from './icons'

type Status = 'idle' | 'invalid' | 'searching' | 'done'

/**
 * Artist search + secondary "Book a demo" prompt.
 * This rebuild has no API behind it, so it shows the same UI states as the
 * live site (validation, a "Searching" spinner) and then says so.
 */
export function HeroSearch() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [shaking, setShaking] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'searching') return

    if (!query.trim()) {
      setStatus('invalid')
      setShaking(true)
      inputRef.current?.focus()
      return
    }

    setStatus('searching')
    timer.current = window.setTimeout(() => setStatus('done'), 1400)
  }

  const searching = status === 'searching'

  return (
    <div id="find-royalties" className="mt-8 max-w-xl">
      <form
        role="search"
        noValidate
        onSubmit={handleSubmit}
        aria-busy={searching}
        className="anim-rise flex flex-col gap-3 sm:flex-row"
        style={delay(360)}
      >
        <div
          className={cn('group relative flex-1', shaking && 'animate-shake')}
          onAnimationEnd={() => setShaking(false)}
        >
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-fg-secondary transition-colors duration-200 group-focus-within:text-fg-primary" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              if (status !== 'searching') setStatus('idle')
            }}
            placeholder={HERO.searchPlaceholder}
            aria-label={HERO.searchPlaceholder}
            aria-invalid={status === 'invalid'}
            aria-describedby="hero-search-status"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
            className={cn(
              'h-12 w-full rounded-sm border bg-surface-1 pl-11 pr-4 text-base text-fg-primary outline-none placeholder:text-fg-secondary',
              'border-fg-primary/14 transition-[border-color,box-shadow] duration-200 hover:border-fg-primary/24',
              'focus:border-brand focus:shadow-[0_0_0_4px_rgb(216_26_55/0.16)]',
              'aria-invalid:border-brand',
            )}
          />
        </div>

        <button type="submit" disabled={searching} className="btn btn-primary h-12 px-7 text-[14px]">
          {searching ? (
            <>
              <SpinnerIcon className="size-4 animate-spin" />
              Searching
            </>
          ) : (
            HERO.searchCta
          )}
        </button>
      </form>

      <p id="hero-search-status" aria-live="polite" className="text-sm empty:hidden">
        {status === 'invalid' && (
          <span className="mt-3 block animate-fade-in text-brand">
            Enter an artist name or paste a Spotify artist link.
          </span>
        )}
        {status === 'done' && (
          <span className="mt-3 block animate-fade-in text-fg-secondary">
            This rebuild isn’t connected to the search API.{' '}
            <a
              href={SITE_URL}
              className="inline-flex items-center gap-0.5 font-medium text-fg-primary underline decoration-fg-primary/30 underline-offset-4 transition-colors hover:decoration-brand"
            >
              Search “{query.trim()}” on monetunes.com
              <ArrowUpRightIcon className="size-3.5" />
            </a>
          </span>
        )}
      </p>

      <div className="anim-rise mt-6 flex flex-wrap items-center gap-x-3 gap-y-2" style={delay(460)}>
        <span className="text-sm text-fg-secondary">{HERO.demoPrompt}</span>
        <a href={DEMO_URL} target="_blank" rel="noreferrer" className="btn btn-outline h-9 px-3.5 text-[13px]">
          Book a demo
        </a>
      </div>
    </div>
  )
}

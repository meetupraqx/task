import { useEffect, useRef, useState } from 'react'
import {
  APP_URL,
  BLOG_LINK,
  CALCULATOR_LINK,
  DEMO_URL,
  NAV_LINKS,
  SITE_URL,
  USE_CASES,
} from '../content'
import { cn } from '../lib/utils'
import { ChevronDownIcon } from './icons'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Header turns from transparent to frosted glass once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on Escape, or when the viewport grows to desktop (xl).
  // The full nav needs ~1100px, so it only shows from 1280px up.
  useEffect(() => {
    if (!menuOpen) return
    const desktop = window.matchMedia('(min-width: 1280px)')
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    const onResize = () => desktop.matches && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [menuOpen])

  return (
    <header
      className={cn(
        'anim-fade-down fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300',
        menuOpen
          ? 'border-fg-primary/8 bg-canvas/95 backdrop-blur-xl'
          : scrolled
            ? 'border-fg-primary/8 bg-canvas/80 backdrop-blur-xl'
            : 'border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-6 md:gap-6">
        <a href={SITE_URL} className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
          <img
            src="/brand/monetunes-logo.png"
            alt="Monetunes"
            width={150}
            height={28}
            className="h-7 w-auto"
          />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 whitespace-nowrap xl:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="nav-link px-3 py-2">
              {link.label}
            </a>
          ))}
          <UseCasesMenu />
          <a href={BLOG_LINK.href} className="nav-link px-3 py-2">
            {BLOG_LINK.label}
          </a>
          <a
            href={CALCULATOR_LINK.href}
            className="ml-1 rounded-sm border border-brand/20 bg-brand/6 px-2.5 py-1 text-sm font-semibold text-brand transition-colors duration-150 hover:bg-brand/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {CALCULATOR_LINK.label}
          </a>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <div className="hidden items-center gap-3 xl:flex">
            <a href={DEMO_URL} target="_blank" rel="noreferrer" className="btn btn-primary h-9 px-3.5 text-[13px]">
              Book a demo
            </a>
            <div className="flex items-center border-l border-fg-primary/12 pl-2.5">
              <a href={`${APP_URL}/login`} className="nav-link px-3.5 py-2 text-[13px] font-normal text-fg-muted hover:text-fg-secondary">
                Sign in
              </a>
              <a href={`${APP_URL}/signup`} className="nav-link px-3.5 py-2 text-[13px] font-normal text-fg-muted hover:text-fg-secondary">
                Sign up
              </a>
            </div>
          </div>

          <a href={`${APP_URL}/signup`} className="btn btn-outline h-9 px-3 text-sm xl:hidden">
            Sign up
          </a>
          <MenuButton open={menuOpen} onToggle={() => setMenuOpen((open) => !open)} />
        </div>
      </div>

      <MobileMenu open={menuOpen} onNavigate={() => setMenuOpen(false)} />
    </header>
  )
}

/** Desktop "Use Cases" dropdown. Opens on click, closes on outside click or Escape. */
function UseCasesMenu() {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="use-cases-menu"
        onClick={() => setOpen((o) => !o)}
        className={cn('nav-link flex items-center gap-1 px-3 py-2', open && 'text-fg-primary')}
      >
        Use Cases
        <ChevronDownIcon className={cn('size-3.5 transition-transform duration-200', open && 'rotate-180')} />
      </button>

      <div
        id="use-cases-menu"
        inert={!open}
        className={cn(
          'absolute left-0 top-full mt-2 grid w-[440px] origin-top-left grid-cols-2 gap-1 rounded-lg border border-fg-primary/10 bg-surface-1/95 p-2 shadow-2xl shadow-black/60 backdrop-blur-xl',
          'transition-[opacity,transform,visibility] duration-200 ease-out-expo',
          open ? 'visible translate-y-0 scale-100 opacity-100' : 'invisible -translate-y-1 scale-[0.98] opacity-0',
        )}
      >
        {USE_CASES.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className="nav-link rounded-md px-3 py-2.5 hover:bg-fg-primary/6"
          >
            {item.label}
          </a>
        ))}
      </div>
    </div>
  )
}

/** Two-line hamburger that morphs into a cross. */
function MenuButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? 'Close menu' : 'Open menu'}
      className="nav-link relative -mr-2 grid size-10 place-items-center xl:hidden"
    >
      <span
        aria-hidden
        className={cn(
          'absolute h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ease-out-expo',
          open ? 'rotate-45' : '-translate-y-[4px]',
        )}
      />
      <span
        aria-hidden
        className={cn(
          'absolute h-0.5 rounded-full bg-current transition-[transform,width] duration-300 ease-out-expo',
          open ? 'w-5 -rotate-45' : 'w-3.5 translate-x-[3px] translate-y-[4px]',
        )}
      />
    </button>
  )
}

/** Slide-down mobile/tablet menu. Animates height via the grid-rows 0fr → 1fr trick. */
function MobileMenu({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  return (
    <div
      id="mobile-menu"
      inert={!open}
      className={cn(
        'grid transition-[grid-template-rows] duration-400 ease-out-expo xl:hidden',
        open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
      )}
    >
      <div className="overflow-hidden">
        <nav
          aria-label="Mobile"
          className={cn(
            'mx-auto max-h-[calc(100svh-4rem)] max-w-7xl overflow-y-auto px-6 pb-6 pt-2 transition-[opacity,transform] duration-300',
            open ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0',
          )}
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={onNavigate} className="nav-link block py-3 text-base">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <details className="group">
                <summary className="nav-link flex cursor-pointer list-none items-center justify-between py-3 text-base [&::-webkit-details-marker]:hidden">
                  Use Cases
                  <ChevronDownIcon className="size-4 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <ul className="mb-2 grid gap-1 border-l border-fg-primary/10 pl-4 sm:grid-cols-2">
                  {USE_CASES.map((item) => (
                    <li key={item.href}>
                      <a href={item.href} onClick={onNavigate} className="nav-link block py-2">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
            <li>
              <a href={BLOG_LINK.href} onClick={onNavigate} className="nav-link block py-3 text-base">
                {BLOG_LINK.label}
              </a>
            </li>
            <li>
              <a href={CALCULATOR_LINK.href} onClick={onNavigate} className="block py-3 text-base font-semibold text-brand">
                {CALCULATOR_LINK.label}
              </a>
            </li>
          </ul>

          <div className="mt-4 grid gap-3 border-t border-fg-primary/8 pt-5 sm:grid-cols-2">
            <a href={DEMO_URL} target="_blank" rel="noreferrer" className="btn btn-primary h-11 text-sm">
              Book a demo
            </a>
            <a href={`${APP_URL}/login`} className="btn btn-outline h-11 text-sm">
              Sign in
            </a>
          </div>
        </nav>
      </div>
    </div>
  )
}

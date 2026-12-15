// Copy, links and logo lists for the hero, kept apart from the markup.
// Links point at the live Monetunes site so the rebuild is fully clickable.

export const SITE_URL = 'https://monetunes.com'
export const APP_URL = 'https://app.monetunes.com'
export const DEMO_URL = 'https://cal.com/team/monetunes'

export type NavLink = { label: string; href: string }

export const NAV_LINKS: NavLink[] = [
  { label: 'Pricing', href: `${SITE_URL}/pricing` },
  { label: 'Partners', href: `${SITE_URL}/partners` },
  { label: 'How it works', href: `${SITE_URL}/how-it-works` },
]

export const USE_CASES: NavLink[] = [
  { label: 'For Booking Agencies', href: `${SITE_URL}/for/booking-agencies` },
  { label: 'For Management Agencies', href: `${SITE_URL}/for/management-agencies` },
  { label: 'For Songwriters', href: `${SITE_URL}/for/songwriters` },
  { label: 'For Record Labels', href: `${SITE_URL}/for/record-labels` },
  { label: 'For Producers', href: `${SITE_URL}/for/producers` },
  { label: 'For Artists', href: `${SITE_URL}/for/artists` },
]

export const BLOG_LINK: NavLink = { label: 'Blog', href: `${SITE_URL}/blog` }

export const CALCULATOR_LINK: NavLink = {
  label: 'Free Royalty Calculator',
  href: `${SITE_URL}/free-royalty-calculator`,
}

export const HERO = {
  titleLead: 'Find royalties you’re',
  titleAccent: 'owed',
  subtitle:
    'Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100% ownership.',
  searchPlaceholder: 'Artist name or Spotify link',
  searchCta: 'Find my royalties',
  demoPrompt: 'Label, publisher or manager?',
  marqueeLabel: 'We reconcile across 200+ societies',
}

export const MARQUEE_SOCIETIES = [
  'AACIMH',
  'ABRAMUS',
  'ACAM',
  'ACDAM',
  'ACUM',
  'ADDAF',
  'AEI-Guatemala',
  'AGADU',
  'AKKA-LAA',
  'AKM',
  'ALBAUTOR',
  'AMAR',
].map((name) => ({ name, src: `/societies/marquee-${name.toLowerCase()}.png` }))

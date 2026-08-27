/**
 * Single source of truth for navigation and shared copy.
 * Routes listed here are what App.jsx registers.
 */

export const BRAND = {
  name: 'Gesturly',
  tagline: 'Sign language, instantly — in any browser.',
  /* TODO: replace with the real details once confirmed */
  email: 'hello@gesturly.com',
  city: 'Karachi, Pakistan',
}

export const NAV = [
  { label: 'Home', to: '/' },
  {
    label: 'Industries',
    to: '/industries',
    children: [
      { label: 'Education & Universities', to: '/industries/education' },
      { label: 'Telecom & Banking', to: '/industries/telecom-banking' },
      { label: 'Healthcare', to: '/industries/healthcare' },
      { label: 'EdTech & Video', to: '/industries/edtech' },
      { label: 'Government & Public', to: '/industries/government' },
    ],
  },
  {
    label: 'Solutions',
    to: '/solutions',
    children: [
      { label: 'Gesturly Web', to: '/solutions/web' },
      { label: 'Gesturly Kiosk', to: '/solutions/kiosk' },
      { label: 'Gesturly Engine (API)', to: '/solutions/engine' },
    ],
  },
  { label: 'Technology', to: '/technology' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

/* The five sectors from the company deck, with their ROI line. */
export const SECTORS = [
  {
    slug: 'education',
    blurb: 'Lectures every student can follow',
    title: 'Special Education & Universities',
    short: 'Education',
    tagline: 'Inclusive Classrooms',
    useCase:
      'Real-time classroom lecture translation on existing smartboards and student laptops.',
    roi: 'Eliminates interpreter shortages; improves comprehension and student retention.',
  },
  {
    slug: 'telecom-banking',
    blurb: 'Counters that serve everyone',
    title: 'Telecom & Banking Branches',
    short: 'Telecom & Banking',
    tagline: 'Regulatory Compliance',
    useCase:
      'Front-desk virtual accessibility kiosks for deaf customer onboarding and inquiries.',
    roi: 'Meets accessibility and ESG obligations; widens customer reach.',
  },
  {
    slug: 'healthcare',
    blurb: 'Consultations without a gap',
    title: 'Healthcare & Hospitals',
    short: 'Healthcare',
    tagline: 'Critical Accessibility',
    useCase:
      'Emergency desk and doctor–patient interaction interpretation.',
    roi: 'Removes communication errors during triage and diagnosis.',
  },
  {
    slug: 'edtech',
    blurb: 'Courses that reach more learners',
    title: 'EdTech & Video Platforms',
    short: 'EdTech',
    tagline: 'Untapped Audience',
    useCase:
      'Automated sign language avatar overlay for recorded and live courses.',
    roi: 'Unlocks deaf learners without manual interpreter recording costs.',
  },
  {
    slug: 'government',
    blurb: 'Announcements that reach all',
    title: 'Government & Public Portals',
    short: 'Government',
    tagline: 'Universal Access',
    useCase:
      'Emergency broadcasts, public announcements, and citizen service desks.',
    roi: 'Delivers nationwide digital inclusion and civic access.',
  },
]

export const SOLUTIONS = [
  {
    slug: 'web',
    name: 'Gesturly Web',
    kicker: 'SaaS Subscription',
    desc: 'Tiered licence per screen or classroom, deployed instantly via a browser URL onto computers, tablets, and smartboards the client already owns.',
  },
  {
    slug: 'kiosk',
    name: 'Gesturly Kiosk',
    kicker: 'Turnkey Hardware',
    desc: 'A plug-and-play interactive kiosk or screen terminal pre-configured with Gesturly — built for under-equipped institutions and public service desks.',
  },
  {
    slug: 'engine',
    name: 'Gesturly Engine',
    kicker: 'Enterprise SLA & API',
    desc: 'Recurring maintenance covering localized terminology — banking, medical, curriculum-specific signs — plus continuous updates and integration APIs.',
  },
]

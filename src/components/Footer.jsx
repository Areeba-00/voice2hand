import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { BRAND, SECTORS, SOLUTIONS } from '../data/site'

const LEGAL = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms & Conditions', to: '/terms' },
  { label: 'Accessibility Statement', to: '/accessibility' },
]

const SOCIALS = [
  { label: 'LinkedIn', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'X', href: '#' },
]

function Column({ title, links }) {
  return (
    <div>
      <h3 className="eyebrow mb-5 text-cream-400">{title}</h3>
      <ul className="flex list-none flex-col gap-3" role="list">
        {links.map(l => (
          <li key={l.to}>
            <Link
              to={l.to}
              className="text-sm text-cream-200 no-underline transition-colors hover:text-azure-300"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer role="contentinfo">
      {/* Closing invitation — still on cream, so the page ends warm */}
      <section className="daylight border-t border-cream-300 py-24">
        <div className="container-wide">
          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow mb-5 text-azure-600">Early partners</p>
              <h2 className="display mb-5 text-[2.2rem] text-ink-950 sm:text-4xl lg:text-5xl">
                Make every announcement reach{' '}
                <span className="brand-text highlight">everyone</span>.
              </h2>
              <p className="text-lg leading-relaxed text-ink-700">
                If you run a school, a branch, a ward or a public desk — we would
                like to hear how people are being left out of it, and whether we
                can help.
              </p>
            </div>
            <Link
              to="/contact"
              className="group inline-flex flex-shrink-0 items-center gap-2.5 rounded-full brand-gradient px-7 py-4 text-sm font-semibold text-cream-50 no-underline shadow-glow transition-all hover:brightness-105 hover:shadow-glow-lg"
            >
              Talk to us
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Grounding band */}
      <div className="dusk">
        <div className="container-wide grid grid-cols-2 gap-x-8 gap-y-12 py-16 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2">
            <Link to="/" className="mb-5 flex w-fit items-center gap-2.5 no-underline">
              <img src="/logo.png" alt="" aria-hidden="true" className="h-9 w-auto object-contain" />
              <span className="display text-2xl text-cream-50">{BRAND.name}</span>
            </Link>
            <p className="mb-7 max-w-xs text-sm leading-relaxed text-cream-200">
              Live sign language on the screens people already have — so being
              included stops depending on who happens to be available.
            </p>
            <a
              href={`mailto:${BRAND.email}`}
              className="block text-sm text-azure-300 no-underline hover:underline"
            >
              {BRAND.email}
            </a>
            <p className="mt-1 text-sm text-cream-400">{BRAND.city}</p>
          </div>

          <Column
            title="Industries"
            links={SECTORS.map(s => ({ label: s.short, to: `/industries/${s.slug}` }))}
          />
          <Column
            title="Solutions"
            links={[
              ...SOLUTIONS.map(s => ({ label: s.name, to: `/solutions/${s.slug}` })),
              { label: 'Technology', to: '/technology' },
            ]}
          />
          <Column
            title="Company"
            links={[
              { label: 'About', to: '/about' },
              { label: 'Contact', to: '/contact' },
              ...LEGAL,
            ]}
          />
        </div>

        <div className="border-t border-cream-50/10">
          <div className="container-wide flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
            <p className="text-xs text-cream-400">
              © {new Date().getFullYear()} {BRAND.name}
            </p>
            <ul className="flex list-none items-center gap-6" role="list">
              {SOCIALS.map(s => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="text-xs text-cream-400 no-underline transition-colors hover:text-azure-300"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Globe, Monitor, Boxes, Check } from 'lucide-react'

const TIERS = [
  {
    slug: 'web',
    icon: Globe,
    name: 'Gesturly Web',
    kicker: 'Software only',
    lead: 'For institutions that already have screens.',
    body: 'A licence per screen or per classroom, opened from a browser URL on the computers, tablets and smartboards you own today.',
    points: [
      'Deployed by sharing a link',
      'Priced per screen or per classroom',
      'Works on existing hardware',
      'Updates arrive automatically',
    ],
    featured: true,
  },
  {
    slug: 'kiosk',
    icon: Monitor,
    name: 'Gesturly Kiosk',
    kicker: 'Turnkey hardware',
    lead: 'For places that have no screen to spare.',
    body: 'A plug-and-play interactive terminal, pre-configured and ready to switch on — built for under-equipped schools and public service desks.',
    points: [
      'Arrives configured, nothing to set up',
      'Built for counters and front desks',
      'Single point of contact for support',
      'Suits institutions without IT teams',
    ],
    featured: false,
  },
  {
    slug: 'engine',
    icon: Boxes,
    name: 'Gesturly Engine',
    kicker: 'Enterprise & API',
    lead: 'For organisations with their own vocabulary.',
    body: 'An ongoing agreement covering localised terminology — banking terms, medical signs, a specific school curriculum — plus integration APIs and continuous updates.',
    points: [
      'Vocabulary expansion for your sector',
      'APIs for your own platform',
      'Continuous engine updates',
      'Support agreement with response times',
    ],
    featured: false,
  },
]

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-70px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay }}
      className="h-full"
    >
      {children}
    </motion.div>
  )
}

export default function Deployment() {
  return (
    <section
      id="deployment"
      aria-labelledby="deployment-heading"
      className="bg-cream-100 py-24 sm:py-32"
    >
      <div className="container-wide">
        <Reveal>
          <div className="mb-14 max-w-3xl">
            <p className="eyebrow mb-5 text-azure-600">Ways to deploy</p>
            <h2
              id="deployment-heading"
              className="display mb-6 text-[2.3rem] text-ink-950 sm:text-4xl lg:text-5xl"
            >
              Three ways in, depending on what you already have.
            </h2>
            <p className="text-lg leading-relaxed text-ink-700">
              Most institutions need nothing more than the first one.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {TIERS.map((t, i) => {
            const Icon = t.icon
            return (
              <Reveal key={t.slug} delay={i * 0.08}>
                <article
                  className={`relative flex h-full flex-col gap-5 rounded-3xl p-8 ${
                    t.featured
                      ? 'border-2 border-azure-200 bg-cream-50 shadow-lift'
                      : 'border border-cream-300 bg-cream-50'
                  }`}
                >
                  {t.featured && (
                    <span className="brand-gradient absolute -top-3 left-8 rounded-full px-3.5 py-1 text-xs font-semibold text-white shadow-glow">
                      Most common
                    </span>
                  )}

                  <span
                    aria-hidden="true"
                    className="brand-gradient flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-glow"
                  >
                    <Icon size={21} />
                  </span>

                  <div>
                    <p className="eyebrow mb-1.5 text-azure-600">{t.kicker}</p>
                    <h3 className="display mb-2 text-2xl text-ink-950">{t.name}</h3>
                    <p className="text-base font-medium text-ink-800">{t.lead}</p>
                  </div>

                  <p className="text-base leading-relaxed text-ink-700">{t.body}</p>

                  <ul className="flex list-none flex-col gap-2.5" role="list">
                    {t.points.map(pt => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <Check
                          size={16}
                          aria-hidden="true"
                          className="mt-1 flex-shrink-0 text-azure-600"
                        />
                        <span className="text-sm leading-relaxed text-ink-700">{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto border-t border-cream-200 pt-5">
                    <Link
                      to="/contact"
                      className={`group inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold no-underline transition-all ${
                        t.featured
                          ? 'brand-gradient text-white shadow-glow hover:brightness-105 hover:shadow-glow-lg'
                          : 'border border-cream-300 bg-cream-50 text-ink-800 hover:border-azure-300 hover:text-azure-700'
                      }`}
                    >
                      Talk to us
                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.28}>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-ink-600">
            We do not publish a price list. What a deployment costs depends on how
            many screens it covers and how much vocabulary it needs — tell us the
            shape of it and we will quote honestly.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

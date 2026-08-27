import { useRef } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Check, Quote } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { SECTORS } from '../data/site'
import { INDUSTRY_DETAIL } from '../data/industries'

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

export default function IndustryPage() {
  const { slug } = useParams()
  const sector = SECTORS.find(s => s.slug === slug)
  const detail = INDUSTRY_DETAIL[slug]

  // An unknown slug should 404 rather than render an empty shell
  if (!sector || !detail) return <Navigate to="/404" replace />

  const others = SECTORS.filter(s => s.slug !== slug)

  return (
    <>
      <PageHeader
        kicker={`Industries · ${sector.short}`}
        title={detail.headline}
        description={detail.intro}
      >
        <Link
          to="/contact"
          className="brand-gradient group inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-sm font-semibold text-white no-underline shadow-glow transition-all hover:brightness-105 hover:shadow-glow-lg"
        >
          Book a demo
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </PageHeader>

      {/* The moment this page is really about */}
      <section className="bg-cream-50 py-20">
        <div className="container-narrow">
          <Reveal>
            <figure className="mx-auto max-w-3xl text-center">
              <span
                aria-hidden="true"
                className="brand-gradient mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-glow"
              >
                <Quote size={20} />
              </span>
              <blockquote className="display text-[1.8rem] leading-snug text-ink-950 sm:text-3xl">
                “{detail.moment.quote}”
              </blockquote>
              <figcaption className="mt-5 text-sm text-ink-500">
                {detail.moment.attribution}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* What gets in the way */}
      <section aria-labelledby="challenges-heading" className="bg-cream-100 py-20 sm:py-24">
        <div className="container-wide grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow mb-4 text-azure-600">What gets in the way</p>
              <h2 id="challenges-heading" className="display text-[2rem] text-ink-950 sm:text-3xl">
                Where the gap actually shows up.
              </h2>
            </div>
          </Reveal>
          <div>
            {detail.challenges.map((c, i) => (
              <Reveal key={c} delay={i * 0.08}>
                <div className="flex gap-5 border-b border-cream-300 py-7 first:pt-0">
                  <span
                    aria-hidden="true"
                    className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-azure-50 text-xs font-bold text-azure-600"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="text-lg leading-relaxed text-ink-800">{c}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it runs here */}
      <section aria-labelledby="practice-heading" className="bg-cream-50 py-20 sm:py-24">
        <div className="container-wide">
          <Reveal>
            <div className="mb-12 max-w-2xl">
              <p className="eyebrow mb-4 text-azure-600">In practice</p>
              <h2 id="practice-heading" className="display text-[2rem] text-ink-950 sm:text-3xl">
                How Gesturly runs in {sector.short.toLowerCase()}.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {detail.inPractice.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <article className="card-soft flex h-full flex-col gap-3 p-8">
                  <span
                    aria-hidden="true"
                    className="brand-text display text-3xl"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-lg font-semibold text-ink-950">{p.title}</h3>
                  <p className="text-base leading-relaxed text-ink-700">{p.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What changes */}
      <section aria-labelledby="outcomes-heading" className="bg-cream-100 py-20 sm:py-24">
        <div className="container-wide grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div>
              <p className="eyebrow mb-4 text-azure-600">What changes</p>
              <h2 id="outcomes-heading" className="display mb-6 text-[2rem] text-ink-950 sm:text-3xl">
                {sector.tagline}, in the ordinary sense of the words.
              </h2>
              <p className="text-lg leading-relaxed text-ink-700">{sector.roi}</p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="flex list-none flex-col gap-4" role="list">
              {detail.outcomes.map(o => (
                <li key={o} className="card-soft flex items-start gap-4 p-6">
                  <span
                    aria-hidden="true"
                    className="brand-gradient mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-white"
                  >
                    <Check size={14} />
                  </span>
                  <span className="text-base leading-relaxed text-ink-800">{o}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Other sectors */}
      <section aria-labelledby="others-heading" className="bg-cream-50 py-20">
        <div className="container-wide">
          <h2 id="others-heading" className="eyebrow mb-6 text-azure-600">
            Other industries
          </h2>
          <ul className="grid list-none grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" role="list">
            {others.map(o => (
              <li key={o.slug}>
                <Link
                  to={`/industries/${o.slug}`}
                  className="group flex h-full flex-col gap-1.5 rounded-2xl border border-cream-300 bg-cream-50 p-6 no-underline transition-all hover:-translate-y-0.5 hover:border-azure-200 hover:shadow-soft"
                >
                  <span className="text-base font-semibold text-ink-950 transition-colors group-hover:text-azure-700">
                    {o.short}
                  </span>
                  <span className="text-sm leading-snug text-ink-600">{o.blurb}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

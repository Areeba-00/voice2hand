import { useRef } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Check, Info } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { SOLUTIONS } from '../data/site'
import { SOLUTION_DETAIL } from '../data/solutions'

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

export default function SolutionPage() {
  const { slug } = useParams()
  const solution = SOLUTIONS.find(s => s.slug === slug)
  const detail = SOLUTION_DETAIL[slug]

  if (!solution || !detail) return <Navigate to="/404" replace />

  const others = SOLUTIONS.filter(s => s.slug !== slug)

  return (
    <>
      <PageHeader
        kicker={`Solutions · ${solution.kicker}`}
        title={detail.headline}
        description={detail.intro}
      >
        <Link
          to="/contact"
          className="brand-gradient group inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-sm font-semibold text-white no-underline shadow-glow transition-all hover:brightness-105 hover:shadow-glow-lg"
        >
          Talk to us
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </PageHeader>

      {/* Who it is for */}
      <section aria-labelledby="forwho-heading" className="bg-cream-50 py-20 sm:py-24">
        <div className="container-wide grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div>
              <p className="eyebrow mb-4 text-azure-600">Who it is for</p>
              <h2 id="forwho-heading" className="display text-[2rem] text-ink-950 sm:text-3xl">
                {solution.name} suits you if —
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="flex list-none flex-col gap-4" role="list">
              {detail.forWho.map(w => (
                <li key={w} className="flex items-start gap-4 border-b border-cream-300 pb-4 last:border-0">
                  <span
                    aria-hidden="true"
                    className="brand-gradient mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-white"
                  >
                    <Check size={13} />
                  </span>
                  <span className="text-lg leading-relaxed text-ink-800">{w}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* What is included */}
      <section aria-labelledby="included-heading" className="bg-cream-100 py-20 sm:py-24">
        <div className="container-wide">
          <Reveal>
            <div className="mb-12 max-w-2xl">
              <p className="eyebrow mb-4 text-azure-600">What is included</p>
              <h2 id="included-heading" className="display text-[2rem] text-ink-950 sm:text-3xl">
                What you actually get.
              </h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {detail.included.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.07}>
                <article className="card-soft h-full p-8">
                  <h3 className="mb-2.5 text-lg font-semibold text-ink-950">{item.title}</h3>
                  <p className="text-base leading-relaxed text-ink-700">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Rollout */}
      <section aria-labelledby="rollout-heading" className="bg-cream-50 py-20 sm:py-24">
        <div className="container-wide">
          <Reveal>
            <div className="mb-12 max-w-2xl">
              <p className="eyebrow mb-4 text-azure-600">Getting started</p>
              <h2 id="rollout-heading" className="display text-[2rem] text-ink-950 sm:text-3xl">
                How a rollout goes.
              </h2>
            </div>
          </Reveal>
          <ol className="grid list-none grid-cols-1 gap-5 md:grid-cols-3" role="list">
            {detail.rollout.map((step, i) => (
              <Reveal key={step} delay={i * 0.08}>
                <li className="card-soft flex h-full flex-col gap-3 p-8">
                  <span aria-hidden="true" className="brand-text display text-3xl">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="text-base leading-relaxed text-ink-800">{step}</p>
                </li>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={0.25}>
            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-cream-300 bg-cream-100 p-6">
              <span aria-hidden="true" className="mt-0.5 flex-shrink-0 text-azure-600">
                <Info size={18} />
              </span>
              <p className="text-base leading-relaxed text-ink-700">{detail.caveat}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Other solutions */}
      <section aria-labelledby="othersol-heading" className="bg-cream-100 py-20">
        <div className="container-wide">
          <h2 id="othersol-heading" className="eyebrow mb-6 text-azure-600">
            The other options
          </h2>
          <ul className="grid list-none grid-cols-1 gap-4 sm:grid-cols-2" role="list">
            {others.map(o => (
              <li key={o.slug}>
                <Link
                  to={`/solutions/${o.slug}`}
                  className="group flex h-full flex-col gap-2 rounded-2xl border border-cream-300 bg-cream-50 p-7 no-underline transition-all hover:-translate-y-0.5 hover:border-azure-200 hover:shadow-soft"
                >
                  <span className="eyebrow text-azure-600">{o.kicker}</span>
                  <span className="display text-xl text-ink-950 transition-colors group-hover:text-azure-700">
                    {o.name}
                  </span>
                  <span className="text-sm leading-relaxed text-ink-600">{o.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

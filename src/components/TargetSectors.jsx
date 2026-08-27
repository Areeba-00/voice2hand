import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { SECTORS } from '../data/site'

/* A person, in their own words, for each place Gesturly belongs */
const MOMENTS = {
  education: 'A student who has never once caught the whole lecture.',
  'telecom-banking': 'A customer who brought a relative along to translate their own bank account.',
  healthcare: 'A patient trying to describe pain to someone who cannot understand them.',
  edtech: 'A learner who paid for a course they can only half follow.',
  government: 'A citizen who hears about the emergency after everyone else.',
}

function SectorCard({ sector, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-70px' })

  return (
    <motion.article
      ref={ref}
      id={sector.slug}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      aria-labelledby={`${sector.slug}-title`}
      className="card-soft group flex h-full flex-col gap-5 p-8 transition-shadow hover:shadow-soft"
    >
      <p className="eyebrow text-azure-600">{sector.tagline}</p>

      <h3 id={`${sector.slug}-title`} className="display text-2xl text-ink-950">
        {sector.title}
      </h3>

      <p className="border-l-2 border-azure-200 pl-4 text-base italic leading-relaxed text-ink-700">
        {MOMENTS[sector.slug]}
      </p>

      <p className="text-sm leading-relaxed text-ink-600">{sector.useCase}</p>

      <div className="mt-auto border-t border-cream-200 pt-5">
        <p className="mb-4 text-sm leading-relaxed text-ink-700">
          <span className="font-semibold text-ink-950">What changes: </span>
          {sector.roi}
        </p>
        <Link
          to={`/industries/${sector.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-azure-600 no-underline transition-colors hover:text-azure-700"
        >
          Read more
          <ArrowRight
            size={14}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </motion.article>
  )
}

export default function TargetSectors() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="use-cases"
      aria-labelledby="sectors-heading"
      className="bg-cream-50 py-24 sm:py-32"
    >
      <div className="container-wide">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 max-w-3xl"
        >
          <p className="eyebrow mb-5 text-azure-600">Where it belongs</p>
          <h2 id="sectors-heading" className="display mb-6 text-[2.3rem] text-ink-950 sm:text-4xl lg:text-5xl">
            Every one of these rooms has a screen in it already.
          </h2>
          <p className="text-lg leading-relaxed text-ink-700">
            Which means every one of them is already most of the way to being
            accessible — and nobody noticed.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SECTORS.map((s, i) => (
            <SectorCard key={s.slug} sector={s} delay={i * 0.06} />
          ))}
        </div>
      </div>
    </section>
  )
}

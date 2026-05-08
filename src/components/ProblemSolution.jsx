import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { AlertCircle, CheckCircle } from 'lucide-react'

const challenges = [
  'Limited access to qualified sign language interpreters',
  'Existing educational content not captioned or adapted for the deaf',
  'Corporate meetings exclude deaf employees from real-time communication',
  'High cost and logistical difficulty of on-demand interpretation',
]

const solutions = [
  'Real-time voice-to-gloss NLP pipeline with sub-200ms latency',
  'Animated 3D avatars rendering accurate sign language instantly',
  'Seamless integration with LMS platforms and video conferencing',
  'Cloud-based, no additional hardware or interpreter required',
]

function FadeSection({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: 'easeOut', delay }}
    >
      {children}
    </motion.div>
  )
}

export default function ProblemSolution() {
  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="section-padding bg-white"
    >
      <div className="container-narrow">
        {/* Section Header */}
        <FadeSection>
          <header className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-3 block">
              The Problem &amp; Our Solution
            </span>
            <h2
              id="solutions-heading"
              className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-4"
            >
              Education &amp; Communication{' '}
              <br className="hidden sm:block" />
              Should Have No Barriers
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Over 70 million deaf people worldwide face daily exclusion from
              education and professional environments. Voice2Hand changes that.
            </p>
          </header>
        </FadeSection>

        {/* Split columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Column 1 — Challenge */}
          <FadeSection delay={0.05}>
            <article className="h-full rounded-2xl border border-slate-100 bg-slate-50 p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-red-50 text-red-500">
                  <AlertCircle size={20} aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold text-slate-800">The Challenge</h3>
              </div>
              <ul className="flex flex-col gap-4 list-none" role="list">
                {challenges.map((item, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-red-100 text-red-500 flex items-center justify-center text-xs font-bold"
                    >
                      {i + 1}
                    </span>
                    <p className="text-slate-600 text-sm leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </article>
          </FadeSection>

          {/* Column 2 — Solution */}
          <FadeSection delay={0.15}>
            <article className="h-full rounded-2xl border border-primary-100 bg-primary-50 p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary-100 text-primary-600">
                  <CheckCircle size={20} aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold text-slate-800">The Voice2Hand Solution</h3>
              </div>
              <ul className="flex flex-col gap-4 list-none" role="list">
                {solutions.map((item, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span aria-hidden="true" className="mt-0.5 flex-shrink-0">
                      <CheckCircle size={18} className="text-primary-500" />
                    </span>
                    <p className="text-slate-700 text-sm leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </article>
          </FadeSection>
        </div>
      </div>
    </section>
  )
}

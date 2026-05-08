import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Target, Eye, Heart } from 'lucide-react'

const values = [
  {
    id: 'value-access',
    icon: Eye,
    title: 'Radical Accessibility',
    desc: 'We design every feature with the deaf and hard-of-hearing community at the center, not as an afterthought.',
  },
  {
    id: 'value-precision',
    icon: Target,
    title: 'Research-Grade Precision',
    desc: 'Our models are trained on peer-reviewed sign language corpora and validated by the deaf community.',
  },
  {
    id: 'value-empathy',
    icon: Heart,
    title: 'Empathy-Driven Design',
    desc: 'We partner with deaf advocates, educators, and workplace inclusion specialists to build with — not for.',
  },
]

export default function AboutSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="about"
      ref={ref}
      aria-labelledby="about-heading"
      className="section-padding bg-white"
    >
      <div className="container-narrow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — mission statement */}
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.4 }}
              className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-3 block"
            >
              About Us &amp; Mission
            </motion.span>

            <motion.h2
              id="about-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6"
            >
              To build a world with{' '}
              <span className="gradient-text">zero communication barriers.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="text-slate-600 leading-relaxed mb-6 text-base"
            >
              Our mission is to bridge the gap between the hearing and the deaf world
              by providing a real-time, accessible, and intuitive AI-powered platform
              that transforms spoken language into sign language — instantly, accurately,
              and at scale.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="text-slate-600 leading-relaxed text-base"
            >
              Founded by engineers, linguists, and accessibility advocates, Voice2Hand
              grew out of a shared belief: that the deaf community deserves the same
              seamless access to information and communication that the hearing world
              takes for granted.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <a
                href="#contact"
                id="about-cta-contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-primary-700 rounded-lg hover:bg-primary-800 transition-colors"
              >
                Get in Touch
              </a>
              <a
                href="#demo"
                id="about-cta-demo"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-primary-700 border-2 border-primary-200 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-all"
              >
                Try Demo
              </a>
            </motion.div>
          </div>

          {/* Right — values */}
          <div className="flex flex-col gap-4">
            {values.map((v, i) => {
              const Icon = v.icon
              return (
                <motion.article
                  key={v.id}
                  id={v.id}
                  aria-labelledby={`${v.id}-title`}
                  initial={{ opacity: 0, x: 24 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                  className="flex gap-4 p-5 rounded-xl border border-slate-100 bg-slate-50 hover:border-primary-200 hover:bg-white transition-all"
                >
                  <span
                    aria-hidden="true"
                    className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary-100 text-primary-700 flex items-center justify-center"
                  >
                    <Icon size={18} />
                  </span>
                  <div>
                    <h3 id={`${v.id}-title`} className="text-sm font-semibold text-slate-800 mb-1">
                      {v.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{v.desc}</p>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

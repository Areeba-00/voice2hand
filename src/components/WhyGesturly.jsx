import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const PILLARS = [
  {
    n: '01',
    title: 'A link is the whole setup',
    body: 'Gesturly opens in the browser that is already on the smartboard, the tablet, the counter screen. No download, no admin rights, no new hardware — which is precisely where every other solution gets stuck.',
  },
  {
    n: '02',
    title: 'Pakistan Sign Language first',
    body: 'Built around PSL grammar rather than borrowed from American Sign Language, and extended with the words institutions actually use — the medical ones, the banking ones, the ones in the syllabus.',
  },
  {
    n: '03',
    title: 'There when it is needed',
    body: 'No booking, no travel time, no per-minute meter running. Access stops being something you arrange in advance and becomes something that is simply on.',
  },
]

export default function WhyGesturly() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-90px' })

  return (
    <section
      id="why"
      aria-labelledby="why-heading"
      className="bg-cream-50 py-24 sm:py-32"
    >
      <div className="container-wide">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 max-w-3xl"
        >
          <p className="eyebrow mb-5 text-azure-600">What we made</p>
          <h2 id="why-heading" className="display text-[2.3rem] text-ink-950 sm:text-4xl lg:text-5xl">
            The willingness was always there.
            <br />
            <span className="text-ink-600">The setup never was.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            {PILLARS.map((p, i) => (
              <motion.article
                key={p.n}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="border-b border-cream-300 py-9 first:pt-0 last:border-0"
              >
                <div className="flex gap-6">
                  <span
                    aria-hidden="true"
                    className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-sage-50 text-xs font-bold text-sage-600"
                  >
                    {p.n}
                  </span>
                  <div>
                    <h3 className="mb-3 text-xl font-semibold leading-snug text-ink-950">
                      {p.title}
                    </h3>
                    <p className="max-w-xl text-base leading-relaxed text-ink-700">{p.body}</p>
                  </div>
                </div>
              </motion.article>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="pt-8"
            >
              <Link
                to="/technology"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-azure-600 underline-soft transition-colors hover:text-azure-700"
              >
                See how it works
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </div>

          {/* Shown, not stated */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:sticky lg:top-32 lg:self-start"
          >
            <div className="card-soft overflow-hidden shadow-soft">
              <div className="flex items-center gap-2 border-b border-cream-200 px-4 py-3.5">
                <span className="h-2.5 w-2.5 rounded-full bg-cream-300" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-cream-300" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-cream-300" aria-hidden="true" />
                <span className="ml-2 flex-1 truncate rounded-full bg-cream-100 px-3.5 py-1.5 text-xs text-ink-600">
                  gesturly.app/classroom
                </span>
              </div>

              <img
                src="/Pic1.png"
                alt="Gesturly signing inside an ordinary browser tab, with nothing installed"
                className="mx-auto w-full max-w-[19rem] object-contain p-4"
                loading="lazy"
              />

              <p className="border-t border-cream-200 bg-cream-100 px-6 py-4 text-center text-sm text-ink-700">
                That is the entire installation.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

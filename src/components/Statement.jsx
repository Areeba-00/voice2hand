import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Statement() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      aria-labelledby="statement-heading"
      className="bg-cream-50 py-24 sm:py-32"
    >
      <div className="container-narrow">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="eyebrow mb-8 text-azure-600"
        >
          Something worth saying plainly
        </motion.p>

        <motion.h2
          id="statement-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="display max-w-4xl text-[2.4rem] text-ink-950 sm:text-5xl"
        >
          A caption is not a translation.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-10 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2"
        >
          <p className="text-lg leading-relaxed text-ink-700">
            Sign language is a full language of its own — its own grammar, its own
            rhythm, its own way of holding meaning in space. It is not English
            written down, and it is not Urdu written down.
          </p>
          <p className="text-lg leading-relaxed text-ink-700">
            So subtitles ask a signing-first audience to read a language they were
            never taught. The room believes it has done the work. The person in it
            still misses the sentence.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

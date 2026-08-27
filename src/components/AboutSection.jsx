import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'

const VALUES = [
  {
    id: 'value-with',
    title: 'With, not for',
    body: 'Nothing about a signing community should be designed without signing people in the room. We build alongside Deaf advocates, educators and interpreters — and we change things when they tell us to.',
  },
  {
    id: 'value-language',
    title: 'A language, not a limitation',
    body: 'Pakistan Sign Language is a language with its own grammar, its own humour, its own regional differences. We treat it as one — not as a set of gestures to approximate.',
  },
  {
    id: 'value-honest',
    title: 'Honest about where we are',
    body: 'The engine is still in development, and we say so on every screen that shows it. Accessibility work loses its meaning the moment it starts overpromising.',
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
      className="bg-cream-100 py-24 sm:py-32"
    >
      <div className="container-wide grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow mb-5 text-azure-600">Who we are</p>
          <h2 id="about-heading" className="display mb-7 text-[2.2rem] text-ink-950 sm:text-4xl">
            We want a country where nobody has to ask to be included.
          </h2>
          <p className="mb-6 text-lg leading-relaxed text-ink-700">
            Gesturly started with something small and stubborn: a room where an
            announcement was made, and one person in it did not receive it. That
            happens millions of times a day in Pakistan, and almost nobody
            counts it.
          </p>
          <p className="mb-9 text-lg leading-relaxed text-ink-700">
            We are engineers and linguists building the layer that closes it —
            slowly, carefully, and in the open.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center rounded-full brand-gradient px-6 py-3.5 text-sm font-semibold text-cream-50 no-underline shadow-glow transition-all hover:brightness-105 hover:shadow-glow-lg"
            >
              Get in touch
            </Link>
            <Link
              to="/technology"
              className="inline-flex items-center rounded-full border border-cream-300 bg-cream-50 px-6 py-3.5 text-sm font-semibold text-ink-800 no-underline transition-colors hover:border-azure-300 hover:text-azure-700"
            >
              See how it works
            </Link>
          </div>
        </motion.div>

        <div className="flex flex-col gap-4">
          {VALUES.map((v, i) => (
            <motion.article
              key={v.id}
              id={v.id}
              aria-labelledby={`${v.id}-title`}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.12 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="card-soft p-8"
            >
              <h3 id={`${v.id}-title`} className="display mb-3 text-2xl text-ink-950">
                {v.title}
              </h3>
              <p className="text-base leading-relaxed text-ink-700">{v.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

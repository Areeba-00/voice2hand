import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const FIGURES = [
  {
    value: '10 million',
    label: 'Deaf people in Pakistan',
    note: 'A language community several times the size of a major city.',
  },
  {
    value: 'Under 5%',
    label: 'Are enrolled in school',
    note: 'Not for lack of ability — for lack of a classroom that can reach them.',
  },
  {
    value: 'Every hour',
    label: 'Is when access is needed',
    note: 'A lecture, a diagnosis, an announcement. None of them wait for a booking.',
  },
]

const GAPS = [
  {
    n: '01',
    title: 'There are not enough interpreters — and there never will be',
    body: 'Interpreters are skilled, and they matter. But there are a few hundred of them and millions of moments that need them. Asking human interpreters to cover every lecture, counter and emergency desk is asking the impossible of people already stretched thin.',
  },
  {
    n: '02',
    title: 'Captions ask people to read a second language',
    body: 'Subtitles look like access, and are counted as access. For someone whose first language is signed, they are a translation exercise handed over at reading speed — during a lecture, or a diagnosis.',
  },
  {
    n: '03',
    title: 'Software that needs installing never arrives',
    body: 'Anything requiring downloads, admin rights or special hardware stalls somewhere in procurement. The school waits a year. The branch never gets it. The gap stays exactly where it was.',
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
    >
      {children}
    </motion.div>
  )
}

export default function ProblemSection() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className="bg-cream-100 py-24 sm:py-32"
    >
      <div className="container-wide">
        <Reveal>
          <div className="mb-16 max-w-3xl">
            <p className="eyebrow mb-5 text-azure-600">Why we are building this</p>
            <h2
              id="problem-heading"
              className="display mb-6 text-[2.3rem] text-ink-950 sm:text-4xl lg:text-5xl"
            >
              Ten million people. One language most institutions never learned to
              receive.
            </h2>
            <p className="text-lg leading-relaxed text-ink-700">
              The gap is not in the people who sign. It is in rooms that were
              built assuming everyone in them could hear.
            </p>
          </div>
        </Reveal>

        {/* Figures */}
        <div className="mb-24 grid grid-cols-1 gap-5 md:grid-cols-3">
          {FIGURES.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.08}>
              <div className="card-soft h-full p-8">
                <p className="brand-text display mb-3 text-4xl">{f.value}</p>
                <p className="mb-2 text-lg font-semibold text-ink-950">{f.label}</p>
                <p className="text-sm leading-relaxed text-ink-600">{f.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Gaps */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-32">
              <h3 className="display text-[1.9rem] text-ink-950 sm:text-3xl">
                Three reasons nothing has closed it yet.
              </h3>
            </div>
          </Reveal>

          <div>
            {GAPS.map((g, i) => (
              <Reveal key={g.n} delay={i * 0.08}>
                <article className="border-b border-cream-300 py-9 first:pt-0">
                  <div className="flex gap-6">
                    <span
                      aria-hidden="true"
                      className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-azure-50 text-xs font-bold text-azure-600"
                    >
                      {g.n}
                    </span>
                    <div>
                      <h4 className="mb-3 text-xl font-semibold leading-snug text-ink-950">
                        {g.title}
                      </h4>
                      <p className="max-w-xl text-base leading-relaxed text-ink-700">
                        {g.body}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <p className="pt-6 text-xs leading-relaxed text-ink-500">
                Population and enrolment figures reflect Gesturly&apos;s market
                research on deaf accessibility in Pakistan.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

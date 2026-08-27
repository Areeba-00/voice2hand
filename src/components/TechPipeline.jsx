import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const STEPS = [
  {
    n: '01',
    title: 'Someone speaks',
    body: 'A teacher starts the lecture. A cashier calls the next number. A microphone picks it up — or someone simply types the sentence in.',
    detail: 'Live speech or plain text, captured in the browser',
  },
  {
    n: '02',
    title: 'We work out what it means',
    body: 'Not word by word. The sentence is matched against our Pakistan Sign Language corpus, which stores each sign as the positions a body moves through.',
    detail: 'MediaPipe Holistic landmark data',
  },
  {
    n: '03',
    title: 'The signs become movement',
    body: 'Raw positions are smoothed so the motion reads as a person signing rather than a machine twitching, then mapped onto the avatar’s skeleton.',
    detail: 'Jitter filtering and bone mapping',
  },
  {
    n: '04',
    title: 'The avatar signs it',
    body: 'The result is drawn on whatever screen is already in the room — a smartboard, a tablet, a counter display. Nothing was installed to get there.',
    detail: 'Three.js and WebGL, rendered on the device',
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

export default function TechPipeline() {
  return (
    <section
      id="pipeline"
      aria-labelledby="pipeline-heading"
      className="bg-cream-100 py-24 sm:py-32"
    >
      <div className="container-wide">
        <Reveal>
          <div className="mb-16 max-w-3xl">
            <p className="eyebrow mb-5 text-azure-600">How it works</p>
            <h2
              id="pipeline-heading"
              className="display mb-6 text-[2.3rem] text-ink-950 sm:text-4xl lg:text-5xl"
            >
              From a sentence in the air to a sign on the screen.
            </h2>
            <p className="text-lg leading-relaxed text-ink-700">
              Four steps, all of them running inside an ordinary browser tab.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.07}>
              <article className="card-soft flex h-full flex-col gap-4 p-8">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-azure-50 text-xs font-bold text-azure-600"
                  >
                    {s.n}
                  </span>
                  <h3 className="text-xl font-semibold text-ink-950">{s.title}</h3>
                </div>
                <p className="text-base leading-relaxed text-ink-700">{s.body}</p>
                <p className="mt-auto border-t border-cream-200 pt-4 text-sm text-ink-500">
                  {s.detail}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.25}>
          <div className="brand-gradient mt-6 grid grid-cols-1 gap-6 rounded-3xl p-10 text-center shadow-glow sm:grid-cols-3">
            {[
              { value: 'In the browser', label: 'Runs on the device, not a special box' },
              { value: 'PSL first', label: 'Built on Pakistan Sign Language grammar' },
              { value: 'Nothing to install', label: 'Open the link and it is running' },
            ].map(item => (
              <div key={item.value}>
                <p className="display mb-1.5 text-2xl text-cream-50">{item.value}</p>
                <p className="text-sm leading-relaxed text-azure-100">{item.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const PROOF = [
  {
    id: 'hand-talk',
    name: 'Hand Talk',
    place: 'Brazil',
    body: 'A 3D signing avatar delivered through web plugins and a mobile app, used at scale by Brazilian institutions. The clearest evidence that organisations will pay for automated signing, not just human interpretation.',
    takeaway: 'The business model is proven',
  },
  {
    id: 'nvidia-asdc',
    name: 'NVIDIA × ASDC',
    place: 'United States',
    body: 'The “Signs” project puts computer-vision-driven sign language synthesis on the research frontier, with a major chipmaker and a deaf-led organisation working together on it.',
    takeaway: 'The technology is credible',
  },
  {
    id: 'baidu-tencent',
    name: 'Baidu & Tencent',
    place: 'China',
    body: 'AI sign language presenters deployed on national broadcast television and in public spaces — signing avatars operating in front of millions of people, every day.',
    takeaway: 'It works at national scale',
  },
]

const LOCAL = {
  names: 'ConnectHear and FESF',
  body: 'Pakistan already has organisations doing serious, respected work — human interpreter services, PSL dictionaries, community advocacy. They built the demand and the vocabulary this country runs on.',
  gap: 'What none of them offer is an automated avatar that runs in a browser tab with nothing installed. That is the space Gesturly is built for — alongside their work, not instead of it.',
}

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

export default function GlobalValidation() {
  return (
    <section
      id="validation"
      aria-labelledby="validation-heading"
      className="bg-cream-50 py-24 sm:py-32"
    >
      <div className="container-wide">
        <Reveal>
          <div className="mb-14 max-w-3xl">
            <p className="eyebrow mb-5 text-azure-600">Not a new idea</p>
            <h2
              id="validation-heading"
              className="display mb-6 text-[2.3rem] text-ink-950 sm:text-4xl lg:text-5xl"
            >
              This already works elsewhere.
              <br />
              <span className="text-ink-600">It just hasn&apos;t arrived here.</span>
            </h2>
            <p className="text-lg leading-relaxed text-ink-700">
              Signing avatars are not experimental any more. They are on national
              television, in enterprise products, and in university research
              labs — in other countries.
            </p>
          </div>
        </Reveal>

        <div className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PROOF.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <article className="card-soft flex h-full flex-col gap-4 p-8">
                <div>
                  <p className="display text-2xl text-ink-950">{p.name}</p>
                  <p className="text-sm text-ink-500">{p.place}</p>
                </div>
                <p className="text-base leading-relaxed text-ink-700">{p.body}</p>
                <p className="mt-auto border-t border-cream-200 pt-4">
                  <span className="brand-text text-sm font-semibold">{p.takeaway}</span>
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* The local picture — credit first, gap second */}
        <Reveal delay={0.24}>
          <div className="grid grid-cols-1 gap-8 rounded-3xl border border-cream-300 bg-cream-100 p-8 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3 text-azure-600">Closer to home</p>
              <h3 className="display text-2xl text-ink-950 sm:text-3xl">
                {LOCAL.names}
              </h3>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-base leading-relaxed text-ink-700">{LOCAL.body}</p>
              <p className="text-base leading-relaxed text-ink-700">{LOCAL.gap}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-ink-500">
            None of the organisations named on this page are Gesturly partners,
            customers, or endorsers. They are referenced as publicly documented
            evidence that automated sign language translation is an established
            category.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

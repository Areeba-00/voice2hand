import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mic, Brain, Cpu, Play } from 'lucide-react'

const steps = [
  {
    id:      'step-voice',
    num:     '01',
    icon:    Mic,
    label:   'Voice Input',
    desc:    'Microphone captures live speech. Audio is streamed to the cloud pipeline with adaptive noise cancellation.',
    tech:    'WebRTC · 16kHz Audio',
  },
  {
    id:      'step-nlp',
    num:     '02',
    icon:    Brain,
    label:   'NLP / Gloss Translation',
    desc:    'A fine-tuned transformer model converts spoken text to sign-language gloss — the structured grammar used in signing.',
    tech:    'Transformer · Gloss Grammar',
  },
  {
    id:      'step-joint',
    num:     '03',
    icon:    Cpu,
    label:   'Joint Rotation Mapping',
    desc:    'Gloss tokens are mapped to precise 3D joint rotation data for every finger, hand, and body keypoint.',
    tech:    'Inverse Kinematics · SMPL-X',
  },
  {
    id:      'step-avatar',
    num:     '04',
    icon:    Play,
    label:   '3D Avatar Animation',
    desc:    'The computed pose stream drives the photorealistic avatar in real time, rendered directly in the browser.',
    tech:    'Three.js · WebGL · &lt;200ms',
  },
]

function PipelineStep({ step, delay, isLast }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const Icon = step.icon

  return (
    <div className="flex-1 flex flex-col items-center md:items-start gap-0">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: 'easeOut', delay }}
        className="w-full"
      >
        {/* Step number + icon row */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-bold text-primary-400 mb-1 tracking-widest">{step.num}</span>
            <span
              aria-hidden="true"
              className="w-12 h-12 rounded-xl bg-primary-700 text-white flex items-center justify-center shadow-md"
            >
              <Icon size={20} />
            </span>
          </div>
          {/* Connector line between steps (hidden on last) */}
          {!isLast && (
            <div
              aria-hidden="true"
              className="hidden md:block flex-1 h-0.5 bg-gradient-to-r from-primary-300 to-primary-100 ml-2"
            />
          )}
        </div>

        {/* Content card */}
        <article
          id={step.id}
          aria-label={`Pipeline step: ${step.label}`}
          className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm hover:shadow-md transition-shadow"
        >
          <h3 className="text-sm font-semibold text-slate-900 mb-2">{step.label}</h3>
          <p
            className="text-xs text-slate-500 leading-relaxed mb-3"
            dangerouslySetInnerHTML={{ __html: step.desc }}
          />
          <code
            className="text-[10px] font-mono text-primary-600 bg-primary-50 px-2 py-0.5 rounded-md"
            dangerouslySetInnerHTML={{ __html: step.tech }}
          />
        </article>
      </motion.div>
    </div>
  )
}

export default function TechPipeline() {
  const headRef = useRef(null)
  const headInView = useInView(headRef, { once: true, margin: '-80px' })

  return (
    <section
      id="technology"
      aria-labelledby="tech-heading"
      className="section-padding bg-white"
    >
      <div className="container-narrow">
        <motion.header
          ref={headRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-3 block">
            Technology
          </span>
          <h2 id="tech-heading" className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Under the Hood
          </h2>
          <p className="text-slate-600 text-base max-w-xl mx-auto leading-relaxed">
            A four-stage AI pipeline converts live speech into fluent, real-time
            3D sign language animation — all inside your browser.
          </p>
        </motion.header>

        {/* Pipeline flex row */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-4 items-start">
          {steps.map((step, i) => (
            <PipelineStep
              key={step.id}
              step={step}
              delay={i * 0.1}
              isLast={i === steps.length - 1}
            />
          ))}
        </div>

        {/* Performance callout */}
        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.5 }}
          aria-label="Performance highlights"
          className="mt-12 rounded-2xl bg-primary-900 text-white p-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center"
        >
          {[
            { value: '<200ms', label: 'End-to-end Latency' },
            { value: '98%',    label: 'Gloss Accuracy (ASL)' },
            { value: '30 fps', label: 'Avatar Frame Rate' },
          ].map(({ value, label }) => (
            <div key={label} className="flex flex-col gap-1">
              <span className="text-3xl font-bold text-blue-200">{value}</span>
              <span className="text-xs text-blue-300 uppercase tracking-wide">{label}</span>
            </div>
          ))}
        </motion.aside>
      </div>
    </section>
  )
}

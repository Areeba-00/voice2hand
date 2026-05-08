import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, Briefcase, Hospital, Globe } from 'lucide-react'

const sectors = [
  {
    id:      'sector-education',
    icon:    GraduationCap,
    title:   'Educational Institutions',
    tagline: 'Inclusive Classrooms',
    desc:    'Integrate with smartboards, LMS platforms, and virtual learning environments to make every lecture, seminar, and classroom discussion fully accessible for deaf and hard-of-hearing students.',
    metrics: ['Compatible with Moodle & Canvas', 'Works with any microphone source', 'Instant avatar rendering on-screen'],
    color:   'primary',
  },
  {
    id:      'sector-corporate',
    icon:    Briefcase,
    title:   'Corporate Workplaces',
    tagline: 'Equal Participation',
    desc:    'Enable seamless, real-time communication in daily stand-ups, all-hands meetings, and client calls — ensuring deaf employees and stakeholders are fully included without interpreter overhead.',
    metrics: ['MS Teams & Zoom plugin-ready', 'GDPR-compliant data handling', 'Zero hardware investment'],
    color:   'slate',
  },
  {
    id:      'sector-healthcare',
    icon:    Hospital,
    title:   'Healthcare Providers',
    tagline: 'Critical Accessibility',
    desc:    'Deliver accurate real-time sign language interpretation during patient consultations and emergency triage, removing dangerous communication gaps in medical settings.',
    metrics: ['HIPAA-aware architecture', 'Medical terminology support', 'Rapid deployment'],
    color:   'primary',
  },
  {
    id:      'sector-government',
    icon:    Globe,
    title:   'Government & Public Services',
    tagline: 'Universal Access',
    desc:    'Make public broadcasts, civic announcements, and government services fully accessible — satisfying ADA and international disability rights mandates.',
    metrics: ['Broadcast & streaming support', 'Multi-language gloss', 'Open API for integration'],
    color:   'slate',
  },
]

const colorMap = {
  primary: {
    icon: 'bg-primary-50 text-primary-700',
    badge: 'bg-primary-50 text-primary-700',
    border: 'border-primary-100 hover:border-primary-300',
    bullet: 'bg-primary-500',
  },
  slate: {
    icon: 'bg-slate-100 text-slate-700',
    badge: 'bg-slate-100 text-slate-600',
    border: 'border-slate-100 hover:border-slate-300',
    bullet: 'bg-slate-400',
  },
}

function SectorCard({ sector, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const Icon = sector.icon
  const c = colorMap[sector.color]

  return (
    <motion.article
      id={sector.id}
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: 'easeOut', delay }}
      aria-labelledby={`${sector.id}-title`}
      className={`group flex flex-col gap-5 rounded-2xl border bg-white p-7 transition-all duration-200 hover:shadow-lg ${c.border}`}
    >
      <div className="flex items-start justify-between">
        <span className={`flex items-center justify-center w-12 h-12 rounded-xl ${c.icon}`} aria-hidden="true">
          <Icon size={22} />
        </span>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${c.badge}`}>
          {sector.tagline}
        </span>
      </div>

      <div>
        <h3 id={`${sector.id}-title`} className="text-base font-semibold text-slate-900 mb-2">
          {sector.title}
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed">{sector.desc}</p>
      </div>

      <ul className="flex flex-col gap-2 list-none mt-auto" role="list">
        {sector.metrics.map((m, i) => (
          <li key={i} className="flex items-center gap-2.5">
            <span className={`flex-shrink-0 w-1.5 h-1.5 rounded-full ${c.bullet}`} aria-hidden="true" />
            <span className="text-xs text-slate-500">{m}</span>
          </li>
        ))}
      </ul>
    </motion.article>
  )
}

export default function TargetSectors() {
  const headRef = useRef(null)
  const headInView = useInView(headRef, { once: true, margin: '-80px' })

  return (
    <section
      id="use-cases"
      aria-labelledby="sectors-heading"
      className="section-padding bg-slate-50"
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
            Target Sectors
          </span>
          <h2 id="sectors-heading" className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Built for Inclusion
          </h2>
          <p className="text-slate-600 text-base max-w-xl mx-auto leading-relaxed">
            Voice2Hand serves any organisation that values equal participation —
            from lecture halls to boardrooms.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sectors.map((s, i) => (
            <SectorCard key={s.id} sector={s} delay={i * 0.07} />
          ))}
        </div>
      </div>
    </section>
  )
}

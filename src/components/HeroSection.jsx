import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, GraduationCap, Landmark, HeartPulse, MonitorPlay, Building2,
} from 'lucide-react'
import TranslationRail from './TranslationRail'
import { SECTORS } from '../data/site'

const SECTOR_ICONS = {
  education: GraduationCap,
  'telecom-banking': Landmark,
  healthcare: HeartPulse,
  edtech: MonitorPlay,
  government: Building2,
}

const rise = {
  hidden: { opacity: 0, y: 20 },
  show: (d = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: d },
  }),
}

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="daylight relative overflow-hidden"
    >
      <div className="container-wide relative z-10 grid grid-cols-1 items-center gap-16 pb-4 pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pt-40">
        {/* ── Words ────────────────────────────────────────────────── */}
        <div>
          <motion.p
            variants={rise}
            initial="hidden"
            animate="show"
            custom={0}
            className="eyebrow mb-6 inline-flex items-center gap-2.5 rounded-full border border-cream-300 bg-cream-50 px-4 py-2 text-ink-700"
          >
            <span className="h-2 w-2 rounded-full bg-sage-400" aria-hidden="true" />
            Sign language, in any browser
          </motion.p>

          <motion.h1
            variants={rise}
            initial="hidden"
            animate="show"
            custom={0.08}
            id="hero-heading"
            className="display mb-7 text-[2.9rem] text-ink-950 sm:text-5xl lg:text-6xl"
          >
            Every voice deserves
            <br />
            to be <span className="brand-text highlight">seen</span>.
          </motion.h1>

          <motion.p
            variants={rise}
            initial="hidden"
            animate="show"
            custom={0.16}
            className="mb-9 max-w-xl text-lg leading-relaxed text-ink-700"
          >
            Gesturly turns speech and text into live sign language on screen —
            in the classrooms, branches and waiting rooms that already have a
            screen. Nobody should have to wait for an interpreter to be included
            in the room.
          </motion.p>

          <motion.div
            variants={rise}
            initial="hidden"
            animate="show"
            custom={0.24}
            className="flex flex-wrap items-center gap-3"
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2.5 rounded-full brand-gradient px-7 py-4 text-sm font-semibold text-cream-50 no-underline shadow-glow transition-all hover:brightness-105 hover:shadow-glow-lg"
            >
              Book a demo
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              to="/technology"
              className="inline-flex items-center rounded-full border border-cream-300 bg-cream-50 px-7 py-4 text-sm font-semibold text-ink-800 no-underline transition-colors hover:border-azure-300 hover:text-azure-700"
            >
              See how it works
            </Link>
          </motion.div>

          <motion.p
            variants={rise}
            initial="hidden"
            animate="show"
            custom={0.32}
            className="mt-8 max-w-md text-sm leading-relaxed text-ink-600"
          >
            Built for Pakistan Sign Language, with the Deaf community — not for
            them.
          </motion.p>
        </div>

        {/* ── Avatar ───────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-md">
            <div
              aria-hidden="true"
              className="halo absolute -inset-10 animate-breathe rounded-full"
            />

            <div className="animate-float relative overflow-hidden rounded-[2.5rem] border border-cream-300 bg-cream-50 shadow-lift">
              <img
                src="/Pic1.png"
                alt="Gesturly's signing avatar, mid-sign"
                className="w-full object-contain"
                loading="eager"
              />

              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-cream-50/95 px-3.5 py-2 shadow-soft backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-sage-400" aria-hidden="true" />
                <span className="text-xs font-semibold text-ink-800">Signing</span>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-3 rounded-2xl border border-cream-300 bg-cream-50 px-5 py-3.5 shadow-soft sm:-left-8">
              <p className="text-xs text-ink-600">Nothing to install</p>
              <p className="text-sm font-semibold text-ink-950">Just open the link</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Spoken → Signed ──────────────────────────────────────────── */}
      <div className="container-wide relative z-10 pb-16 pt-20">
        <TranslationRail />
      </div>

      {/* ── Where it belongs ─────────────────────────────────────────── */}
      <div className="container-wide relative z-10 pb-24">
        <div className="mb-7 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-2 text-azure-600">Where it belongs</p>
            <h2 className="display text-2xl text-ink-950 sm:text-3xl">
              Made for the places people are spoken to
            </h2>
          </div>
          <Link
            to="/industries"
            className="hidden flex-shrink-0 items-center gap-2 text-sm font-semibold text-azure-600 no-underline transition-colors hover:text-azure-700 sm:inline-flex"
          >
            All industries
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <ul
          className="grid list-none grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          role="list"
        >
          {SECTORS.map((s, i) => {
            const Icon = SECTOR_ICONS[s.slug]
            return (
              <motion.li
                key={s.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  to={`/industries/${s.slug}`}
                  className="group flex h-full items-center gap-4 rounded-2xl border border-cream-300 bg-cream-50 p-5 no-underline shadow-soft transition-all hover:-translate-y-0.5 hover:border-azure-200 hover:shadow-lift"
                >
                  <span
                    aria-hidden="true"
                    className="brand-gradient flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl text-white shadow-glow transition-transform group-hover:scale-105"
                  >
                    <Icon size={21} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-base font-semibold text-ink-950 transition-colors group-hover:text-azure-700">
                      {s.short}
                    </span>
                    <span className="block text-sm leading-snug text-ink-600">
                      {s.blurb}
                    </span>
                  </span>
                </Link>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

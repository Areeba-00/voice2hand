import { motion } from 'framer-motion'
import { Sparkles, Play } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut', delay },
  }),
}

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative min-h-screen flex items-center overflow-hidden bg-transparent pt-16"
    >
      {/* Subtle background grid (Optional: Agar dots ke sath zyada lagay toh is div ko hata sakte hain) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #bfdbfe 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Soft blue orb */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 right-0 w-[480px] h-[480px] bg-blue-100 rounded-full blur-3xl opacity-40 -translate-y-1/4 translate-x-1/3"
      />

      <div className="container-narrow relative z-10 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left — Text */}
        <div className="flex flex-col gap-6">
          {/* Badges */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 border border-primary-100 text-primary-700 text-xs font-semibold uppercase tracking-wide">
                <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse-slow" aria-hidden="true" />
                AI-Powered Accessibility
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold uppercase tracking-wide shadow-sm">
                Under Development
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            id="hero-heading"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
            className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-slate-900 leading-tight tracking-tight"
          >
            Sign Language —{' '}
            <span className="gradient-text">Powered&nbsp;by&nbsp;AI</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
            className="text-lg text-slate-600 leading-relaxed max-w-lg"
          >
            Breaking communication barriers through real-time animated avatars.
            Empowering the deaf community with seamless AI-driven translation.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.3}
            className="flex flex-wrap gap-3"
          >
            <a
              href="#demo"
              id="hero-cta-primary"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-primary-700 rounded-lg hover:bg-primary-800 active:scale-95 transition-all shadow-md hover:shadow-lg"
            >
              <Sparkles size={16} aria-hidden="true" />
              Try Demo
            </a>
            <a
              href="#about"
              id="hero-cta-secondary"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-primary-700 bg-white border-2 border-primary-200 rounded-lg hover:border-primary-400 hover:bg-primary-50 active:scale-95 transition-all"
            >
              <Play size={15} aria-hidden="true" />
              Watch Video
            </a>
          </motion.div>

          {/* Trust strip */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.4}
            className="text-xs text-slate-400 flex items-center gap-4"
          >
            <span>✓ WCAG 2.1 AA Compliant</span>
            <span>✓ Real-time &lt;200ms Latency</span>
            <span>✓ No install required</span>
          </motion.p>
        </div>

        {/* Right — Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative">
            {/* Glow ring */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-200 to-blue-300 opacity-30 blur-2xl scale-110"
            />

            {/* Avatar card */}
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-100 bg-white animate-float">
              <img
                src="/Pic1.png"
                alt="Voice2Hand 3D sign language avatar demonstrating real-time sign language animation"
                className="w-full max-w-sm object-cover"
                loading="eager"
              />

              {/* Live badge overlay */}
              <div
                aria-live="polite"
                aria-label="Live translation active"
                className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full shadow-sm border border-slate-100"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
                <span className="text-[10px] font-semibold text-slate-700 leading-tight">Live Translation <br /> (Coming Soon) </span>
              </div>
            </div>

            {/* Stat card */}
            <div
              aria-label="98% accuracy rating"
              className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg border border-slate-100 px-4 py-3"
            >
              <p className="text-2xl font-bold text-primary-700">98%</p>
              <p className="text-xs text-slate-500">Translation Accuracy</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
          className="w-5 h-8 border-2 border-slate-300 rounded-full flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 bg-slate-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
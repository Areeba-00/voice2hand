import { useState, useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mic, MicOff, Volume2 } from 'lucide-react'

const DEMO_PHRASES = [
  { text: 'Hello, welcome to Voice2Hand.', gloss: 'HELLO WELCOME VOICE2HAND' },
  { text: 'How are you doing today?', gloss: 'HOW YOU TODAY' },
  { text: 'The meeting starts at nine AM.', gloss: 'MEETING START NINE MORNING' },
  { text: 'Please submit your assignment by Friday.', gloss: 'PLEASE SUBMIT ASSIGNMENT FRIDAY' },
  { text: 'Thank you for your patience.', gloss: 'THANK YOU PATIENCE' },
]

export default function DemoSection() {
  const [listening, setListening] = useState(false)
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [displayGloss, setDisplayGloss] = useState('')
  const [avatarPulse, setAvatarPulse] = useState(false)
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-80px' })

  useEffect(() => {
    if (!listening) return
    const phrase = DEMO_PHRASES[phraseIndex]
    let i = 0
    setDisplayText('')
    setDisplayGloss('')
    setAvatarPulse(true)

    const timer = setInterval(() => {
      i++
      setDisplayText(phrase.text.slice(0, i))
      if (i >= phrase.text.length) {
        clearInterval(timer)
        setDisplayGloss(phrase.gloss)
        setTimeout(() => {
          setAvatarPulse(false)
          setPhraseIndex(prev => (prev + 1) % DEMO_PHRASES.length)
        }, 2200)
      }
    }, 42)

    return () => clearInterval(timer)
  }, [listening, phraseIndex])

  return (
    <section
      id="demo"
      ref={sectionRef}
      className="section-padding bg-transparent relative"
    >
      <div className="container-narrow">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-3 block">
            Interactive Demo
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Experience Real-Time Translation
          </h2>
        </motion.header>

        {/* App container */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="relative rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden"
        >
          {/* Alpha Preview Overlay */}
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-slate-900/40 backdrop-blur-[3px]">
            <div className="bg-white/95 p-6 rounded-2xl shadow-2xl border-2 border-amber-400 text-center transform -rotate-2">
              <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-[10px] font-bold uppercase mb-2">Alpha Preview</span>
              <h3 className="text-slate-900 font-bold text-xl mb-1">Coming Soon</h3>
              <p className="text-slate-600 text-sm max-w-[200px]">Engine is currently in internal testing.</p>
            </div>
          </div>

          {/* Title bar */}
          <header className="flex items-center gap-2 px-5 py-3 bg-slate-800 border-b border-slate-700">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="w-3 h-3 rounded-full bg-yellow-400" />
            <span className="w-3 h-3 rounded-full bg-green-500" />
            <span className="ml-4 text-xs text-slate-400 font-mono">Voice2Hand — v2.1</span>
          </header>

          {/* Main content */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-700 opacity-60">
            {/* LEFT Panel — MIC REPLACED WITH LOGO */}
            <section className="p-7 flex flex-col gap-6">
              <div className="flex flex-col items-center gap-5 py-8">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  {/* Glowing background effect for logo */}
                  <div className="absolute inset-0 bg-primary-500/10 rounded-full blur-xl animate-pulse" />
                  <img
                    src="/logo.png"
                    alt="Voice2Hand Logo"
                    className="relative z-10 w-full h-full object-contain"
                  />
                </div>
                <p className="text-xs text-slate-500 font-medium">Input Engine Standby</p>
              </div>

              <div className="flex-1 min-h-[120px] rounded-xl bg-slate-800 border border-slate-700 p-4">
                <p className="text-[10px] text-slate-500 mb-2 font-mono uppercase tracking-tighter">Transcription</p>
                <p className="text-slate-600 text-sm italic">Awaiting speech...</p>
              </div>
            </section>

            {/* RIGHT Panel */}
            <section className="p-7 flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">System Output</span>
                <span className="text-[10px] font-mono text-slate-500">v2h_core_v1</span>
              </div>

              <div className="relative flex-1 min-h-[280px] rounded-xl overflow-hidden border border-slate-700 flex items-center justify-center bg-slate-900">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #3b82f6 1px, transparent 0)', backgroundSize: '24px 24px' }} />

                {/* Secondary Logo Display */}
                <motion.img
                  src="/logo.png"
                  alt="Voice2Hand Official Logo"
                  className="relative z-10 w-48 h-48 object-contain"
                  initial={{ opacity: 0.8 }}
                  animate={{ opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                {['Latency', 'FPS', 'Accuracy'].map((label) => (
                  <div key={label} className="rounded-lg bg-slate-800 border border-slate-700 py-2">
                    <p className="text-sm font-bold text-white font-mono">—</p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wide">{label}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
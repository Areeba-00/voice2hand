import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * A spoken sentence, and the same sentence in PSL.
 * Scripted preview — the note under it says so plainly.
 */
const LINES = [
  {
    place: 'In a classroom',
    en: 'The lecture starts in five minutes.',
    gloss: ['LECTURE', 'START', 'FIVE', 'MINUTE'],
  },
  {
    place: 'At a hospital desk',
    en: 'Your results are ready — please come to counter three.',
    gloss: ['RESULT', 'READY', 'COUNTER', 'THREE', 'COME'],
  },
  {
    place: 'At a bank branch',
    en: 'Now serving token number forty-two.',
    gloss: ['TOKEN', 'NUMBER', '42', 'NOW', 'SERVE'],
  },
  {
    place: 'On a public broadcast',
    en: 'An emergency alert has been issued for your area.',
    gloss: ['EMERGENCY', 'ALERT', 'YOUR', 'AREA', 'ISSUE'],
  },
]

const reducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export default function TranslationRail() {
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [shown, setShown] = useState(0)

  const line = LINES[index]
  const typingDone = typed.length >= line.en.length

  useEffect(() => {
    setTyped('')
    setShown(0)
    if (reducedMotion()) { setTyped(line.en); return }

    let i = 0
    const id = setInterval(() => {
      i += 1
      setTyped(line.en.slice(0, i))
      if (i >= line.en.length) clearInterval(id)
    }, 38)
    return () => clearInterval(id)
  }, [index, line.en])

  useEffect(() => {
    if (!typingDone) return
    const reduced = reducedMotion()
    if (reduced) setShown(line.gloss.length)

    const tokenId = reduced
      ? null
      : setInterval(() => setShown(n => (n >= line.gloss.length ? n : n + 1)), 260)

    const hold = reduced ? 4500 : 260 * line.gloss.length + 2400
    const nextId = setTimeout(() => setIndex(n => (n + 1) % LINES.length), hold)

    return () => {
      if (tokenId) clearInterval(tokenId)
      clearTimeout(nextId)
    }
  }, [typingDone, index, line.gloss.length])

  return (
    <div className="card-soft overflow-hidden shadow-soft">
      <div className="flex items-center gap-2.5 border-b border-cream-200 px-6 py-4 sm:px-8">
        <span className="h-2 w-2 rounded-full bg-sage-400" aria-hidden="true" />
        <span className="eyebrow text-ink-600">{line.place}</span>
      </div>

      <div className="divide-y divide-cream-200">
        {/* Spoken */}
        <div className="flex flex-col gap-1.5 px-6 py-6 sm:flex-row sm:items-baseline sm:gap-8 sm:px-8">
          <span className="eyebrow w-24 flex-shrink-0 text-ink-500">Spoken</span>
          <p className="text-lg text-ink-800 sm:text-xl">
            {typed}
            {!typingDone && (
              <span
                className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.14em] bg-azure-400"
                aria-hidden="true"
              />
            )}
          </p>
        </div>

        {/* Signed */}
        <div className="flex flex-col gap-2.5 px-6 py-6 sm:flex-row sm:items-center sm:gap-8 sm:px-8">
          <span className="eyebrow w-24 flex-shrink-0 text-ink-500">Signed</span>
          <p className="flex min-h-[2.1rem] flex-wrap items-center gap-2">
            {line.gloss.slice(0, shown).map((token, i) => (
              <motion.span
                key={`${index}-${token}-${i}`}
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-full bg-sage-50 px-3.5 py-1.5 text-sm font-semibold tracking-wide text-sage-700"
              >
                {token}
              </motion.span>
            ))}
          </p>
        </div>
      </div>

      <p className="border-t border-cream-200 bg-cream-100 px-6 py-4 text-xs leading-relaxed text-ink-600 sm:px-8">
        A preview of how Gesturly reads a sentence. PSL has its own grammar, so
        the signed version is not word-for-word — the signing engine is still in
        development.
      </p>
    </div>
  )
}

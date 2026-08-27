import { motion } from 'framer-motion'

/** Warm banner at the top of every inner route. */
export default function PageHeader({ kicker, title, description, children }) {
  return (
    <section className="daylight border-b border-cream-300 pb-16 pt-36 sm:pb-20 sm:pt-44">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {kicker && <p className="eyebrow mb-5 text-azure-600">{kicker}</p>}
          <h1 className="display text-[2.3rem] text-ink-950 sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-700">
              {description}
            </p>
          )}
          {children && <div className="mt-9">{children}</div>}
        </motion.div>
      </div>
    </section>
  )
}

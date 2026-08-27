import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="daylight flex min-h-screen items-center">
      <div className="container-narrow text-center">
        <p className="eyebrow mb-4 text-azure-600">404</p>
        <h1 className="display mb-5 text-4xl text-ink-950 sm:text-5xl">
          That page isn&apos;t here.
        </h1>
        <p className="mx-auto mb-9 max-w-md text-lg text-ink-700">
          The link may be out of date, or the page may not be written yet.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 rounded-full brand-gradient px-7 py-4 text-sm font-semibold text-cream-50 no-underline shadow-glow transition-all hover:brightness-105 hover:shadow-glow-lg"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to home
        </Link>
      </div>
    </section>
  )
}

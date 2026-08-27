import { Link } from 'react-router-dom'
import { Construction, ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader'

/**
 * Honest stub for routes whose full content lands in the next pass.
 * Never pretend the page is finished — say so and give the visitor a way out.
 */
export default function Placeholder({ kicker, title, description }) {
  return (
    <>
      <PageHeader kicker={kicker} title={title} description={description} />

      <section className="section-padding bg-cream-50">
        <div className="container-narrow">
          <div className="mx-auto flex max-w-xl flex-col items-center gap-5 rounded-2xl border border-cream-300 bg-cream-100 p-10 text-center">
            <span
              aria-hidden="true"
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-azure-50 text-azure-600"
            >
              <Construction size={22} />
            </span>
            <h2 className="text-lg font-semibold text-ink-950">
              This page is still being written
            </h2>
            <p className="text-sm leading-relaxed text-ink-600">
              We are building out the detail for this section. In the meantime,
              the essentials live on the home page — or write to us directly and
              we will answer your questions in person.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-azure-200 px-5 py-2.5 text-sm font-semibold text-azure-700 no-underline transition-all hover:border-azure-400 hover:bg-azure-50"
              >
                Back to home
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-2xl bg-azure-700 px-5 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-azure-800"
              >
                Contact us
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

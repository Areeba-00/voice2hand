import { useState } from 'react'
import { Mail, Building2, User, MessageSquare, Send, MapPin, AlertCircle } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { BRAND } from '../data/site'

const FIELDS = [
  { id: 'contact-name',  name: 'name',  label: 'Full Name',    type: 'text',  icon: User,      placeholder: 'Dr. Jane Smith' },
  { id: 'contact-email', name: 'email', label: 'Work Email',   type: 'email', icon: Mail,      placeholder: 'jane@university.edu.pk' },
  { id: 'contact-org',   name: 'org',   label: 'Organisation', type: 'text',  icon: Building2, placeholder: 'University / Bank / Hospital' },
]

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Please enter your name.'
  if (!form.email.trim()) errors.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(form.email.trim())) errors.email = 'That does not look like a valid email address.'
  if (!form.org.trim()) errors.org = 'Please tell us which organisation you represent.'
  if (form.message.trim().length < 10) errors.message = 'Please add a little more detail (at least 10 characters).'
  return errors
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', org: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    // Clear a field's error as soon as the user edits it
    setErrors(prev => (prev[name] ? { ...prev, [name]: undefined } : prev))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      document.getElementById(`contact-${Object.keys(found)[0]}`)?.focus()
      return
    }
    // NOTE: no backend yet — this only confirms locally.
    setSent(true)
  }

  return (
    <>
      <PageHeader
        kicker="Contact"
        title="Start the conversation."
        description="Interested in a pilot, a research collaboration, or a kiosk deployment? Tell us about your institution and we will get back to you."
      />

      <section className="section-padding bg-cream-50">
        <div className="container-narrow grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left — details */}
          <div>
            <h2 className="mb-4 text-2xl font-bold text-ink-950">Reach us directly</h2>
            <p className="mb-8 text-sm leading-relaxed text-ink-600">
              We are onboarding early pilot partners across education, banking,
              healthcare, and public services.
            </p>

            <ul className="flex list-none flex-col gap-5" role="list">
              <li className="flex gap-4">
                <span aria-hidden="true" className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-azure-50 text-azure-700">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-950">Email</p>
                  <a href={`mailto:${BRAND.email}`} className="text-sm text-ink-600 no-underline hover:text-azure-700">
                    {BRAND.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span aria-hidden="true" className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-azure-50 text-azure-700">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-950">Based in</p>
                  <p className="text-sm text-ink-600">{BRAND.city}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Right — form */}
          <div>
            {sent ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl border border-azure-200 bg-azure-50 p-10 text-center"
              >
                <span className="mb-3 block text-4xl" aria-hidden="true">✉️</span>
                <h2 className="mb-2 text-lg font-semibold text-ink-950">Message received</h2>
                <p className="text-sm text-ink-600">
                  Thank you, <strong>{form.name}</strong>. We will be in touch within one business day.
                </p>
              </div>
            ) : (
              <form
                id="contact-form"
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-5 rounded-2xl border border-cream-200 bg-cream-50 p-8 shadow-sm"
              >
                {FIELDS.map(({ id, name, label, type, icon: Icon, placeholder }) => {
                  const error = errors[name]
                  return (
                    <div key={id} className="flex flex-col gap-1.5">
                      <label htmlFor={id} className="text-sm font-medium text-ink-700">
                        {label} <span className="text-azure-500" aria-hidden="true">*</span>
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-500" aria-hidden="true">
                          <Icon size={15} />
                        </span>
                        <input
                          id={id}
                          name={name}
                          type={type}
                          placeholder={placeholder}
                          value={form[name]}
                          onChange={handleChange}
                          aria-invalid={error ? 'true' : undefined}
                          aria-describedby={error ? `${id}-error` : undefined}
                          className={`w-full rounded-lg border py-2.5 pl-9 pr-4 text-sm text-ink-900 placeholder-ink-500 transition-all focus:bg-cream-50 focus:outline-none focus:ring-2 ${
                            error
                              ? 'border-red-300 bg-red-50/50 focus:border-red-400 focus:ring-red-100'
                              : 'border-cream-300 bg-cream-100 focus:border-azure-400 focus:ring-azure-100'
                          }`}
                        />
                      </div>
                      {error && (
                        <p id={`${id}-error`} className="flex items-center gap-1.5 text-xs text-red-600">
                          <AlertCircle size={13} aria-hidden="true" />
                          {error}
                        </p>
                      )}
                    </div>
                  )
                })}

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-message" className="text-sm font-medium text-ink-700">
                    Message <span className="text-azure-500" aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-3 text-ink-500" aria-hidden="true">
                      <MessageSquare size={15} />
                    </span>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      placeholder="Tell us about your institution and accessibility needs…"
                      value={form.message}
                      onChange={handleChange}
                      aria-invalid={errors.message ? 'true' : undefined}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`w-full resize-none rounded-lg border py-2.5 pl-9 pr-4 text-sm text-ink-900 placeholder-ink-500 transition-all focus:bg-cream-50 focus:outline-none focus:ring-2 ${
                        errors.message
                          ? 'border-red-300 bg-red-50/50 focus:border-red-400 focus:ring-red-100'
                          : 'border-cream-300 bg-cream-100 focus:border-azure-400 focus:ring-azure-100'
                      }`}
                    />
                  </div>
                  {errors.message && (
                    <p id="contact-message-error" className="flex items-center gap-1.5 text-xs text-red-600">
                      <AlertCircle size={13} aria-hidden="true" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-azure-700 to-azure-600 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-95"
                >
                  <Send size={15} aria-hidden="true" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

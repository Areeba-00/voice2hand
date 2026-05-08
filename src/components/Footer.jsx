import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Building2, User, MessageSquare, Send, Github, Linkedin, Twitter } from 'lucide-react'

const FIELDS = [
  { id: 'contact-name',  name: 'name',  label: 'Full Name',    type: 'text',  icon: User,          placeholder: 'Dr. Jane Smith' },
  { id: 'contact-email', name: 'email', label: 'Work Email',   type: 'email', icon: Mail,          placeholder: 'jane@university.edu' },
  { id: 'contact-org',   name: 'org',   label: 'Organisation', type: 'text',  icon: Building2,     placeholder: 'University / Company' },
]

export default function Footer() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', org: '', message: '' })

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    // Simulate submission
    setSent(true)
  }

  return (
    <footer role="contentinfo">
      {/* Contact section */}
      <section
        id="contact"
        ref={ref}
        aria-labelledby="contact-heading"
        className="section-padding bg-slate-50 border-t border-slate-100"
      >
        <div className="container-narrow">
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-3 block">
              Contact Us
            </span>
            <h2 id="contact-heading" className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Start the Conversation
            </h2>
            <p className="text-slate-600 text-base max-w-md mx-auto leading-relaxed">
              Interested in a pilot? Have a research collaboration in mind?
              We'd love to hear from you.
            </p>
          </motion.header>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="max-w-xl mx-auto"
          >
            {sent ? (
              <div
                role="alert"
                aria-live="polite"
                className="rounded-2xl bg-primary-50 border border-primary-200 p-10 text-center"
              >
                <span className="text-4xl mb-3 block" aria-hidden="true">✉️</span>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Message Received!</h3>
                <p className="text-slate-600 text-sm">
                  Thank you, <strong>{form.name}</strong>. We'll be in touch within one business day.
                </p>
              </div>
            ) : (
              <form
                id="contact-form"
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-5 bg-white rounded-2xl border border-slate-100 shadow-sm p-8"
              >
                {FIELDS.map(({ id, name, label, type, icon: Icon, placeholder }) => (
                  <div key={id} className="flex flex-col gap-1.5">
                    <label htmlFor={id} className="text-sm font-medium text-slate-700">
                      {label} <span className="text-primary-500" aria-hidden="true">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true">
                        <Icon size={15} />
                      </span>
                      <input
                        id={id}
                        name={name}
                        type={type}
                        required
                        placeholder={placeholder}
                        value={form[name]}
                        onChange={handleChange}
                        className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-lg bg-slate-50 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary-400 focus:bg-white focus:ring-2 focus:ring-primary-100 transition-all"
                      />
                    </div>
                  </div>
                ))}

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-message" className="text-sm font-medium text-slate-700">
                    Message <span className="text-primary-500" aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-3 text-slate-400" aria-hidden="true">
                      <MessageSquare size={15} />
                    </span>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      placeholder="Tell us about your institution and accessibility needs…"
                      value={form.message}
                      onChange={handleChange}
                      className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-lg bg-slate-50 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary-400 focus:bg-white focus:ring-2 focus:ring-primary-100 transition-all resize-none"
                    />
                  </div>
                </div>

                <button
                  id="contact-submit"
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 text-sm font-semibold text-white bg-primary-700 rounded-lg hover:bg-primary-800 active:scale-95 transition-all mt-1"
                >
                  <Send size={15} aria-hidden="true" />
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* Bottom bar */}
      <div className="bg-slate-900 text-slate-400">
        <div className="container-narrow py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo + copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <span className="text-base font-bold text-white">Voice2Hand</span>
            <span className="hidden sm:block text-slate-600">·</span>
            <span className="text-xs">
              © {new Date().getFullYear()} Voice2Hand Technologies. All rights reserved.
            </span>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation" className="flex gap-5">
            {['Privacy', 'Terms', 'Accessibility', 'Research'].map(l => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-xs text-slate-500 hover:text-slate-200 transition-colors no-underline"
              >
                {l}
              </a>
            ))}
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-3" role="list" aria-label="Social media links">
            {[
              { icon: Github,   label: 'GitHub',   href: '#github' },
              { icon: Linkedin, label: 'LinkedIn',  href: '#linkedin' },
              { icon: Twitter,  label: 'X/Twitter', href: '#twitter' },
            ].map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                role="listitem"
                className="w-8 h-8 rounded-md bg-slate-800 text-slate-400 flex items-center justify-center hover:bg-slate-700 hover:text-white transition-colors"
              >
                <Icon size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

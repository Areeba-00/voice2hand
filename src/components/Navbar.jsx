import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sparkles } from 'lucide-react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Technology', href: '#technology' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleNavClick = (href) => {
    setMobileOpen(false)
    const id = href.replace('#', '')
    setActiveSection(id)
  }

  return (
    <header
      role="banner"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100'
        : 'bg-transparent'
        }`}
    >
      <nav
        aria-label="Main navigation"
        className="container-narrow flex items-center justify-between h-16"
      >
        {/* Logo Section - Updated for better size matching */}
        <a
          href="#home"
          className="flex items-center gap-3 text-xl font-bold text-primary-800 no-underline hover:text-primary-600 transition-colors"
          aria-label="Voice2Hand — home"
        >
          <div className="flex items-center justify-center overflow-hidden h-10 w-auto">
            <img
              src="/logo.png"
              alt="Voice2Hand Logo"
              className="h-full w-auto object-contain"
            />
          </div>
          <span className="tracking-tight text-2xl">Voice2Hand</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1 list-none" role="list">
          {links.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => handleNavClick(href)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors no-underline ${activeSection === href.replace('#', '')
                  ? 'text-primary-700 bg-primary-50'
                  : 'text-slate-600 hover:text-primary-700 hover:bg-slate-50'
                  }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="relative group hidden md:block">
          <a
            href="#demo"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-primary-700 rounded-lg hover:bg-primary-800 transition-colors shadow-sm"
          >
            <Sparkles size={15} />
            Try Demo
          </a>
          {/* Coming Soon Tag */}
          <span className="absolute -top-3 -right-2 bg-amber-500 text-[10px] text-white px-1.5 py-0.5 rounded-md font-bold uppercase tracking-tighter shadow-sm animate-bounce">
            Soon
          </span>
        </div>

        {/* Mobile hamburger */}
        <button
          id="mobile-menu-toggle"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen(v => !v)}
          className="md:hidden p-2 rounded-md text-slate-600 hover:bg-slate-100 transition-colors"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <ul className="container-narrow py-4 flex flex-col gap-1 list-none" role="list">
              {links.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={() => handleNavClick(href)}
                    className="block px-4 py-3 rounded-md text-sm font-medium text-slate-700 hover:text-primary-700 hover:bg-primary-50 transition-colors no-underline"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#demo"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 w-full justify-center px-4 py-3 text-sm font-semibold text-white bg-primary-700 rounded-lg hover:bg-primary-800 transition-colors"
                >
                  <Sparkles size={15} aria-hidden="true" />
                  Try Demo
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
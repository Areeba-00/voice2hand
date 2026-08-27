import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import { NAV } from '../data/site'

export default function Navbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)
  const closeTimer = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMobileOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenMenu(null)
  }, [pathname])

  useEffect(() => () => clearTimeout(closeTimer.current), [])

  const openDropdown = (label) => {
    clearTimeout(closeTimer.current)
    setOpenMenu(label)
  }
  const scheduleClose = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150)
  }

  return (
    <header
      role="banner"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-cream-300 bg-cream-100/95 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="container-wide flex h-20 items-center justify-between gap-6"
      >
        <Link
          to="/"
          aria-label="Gesturly — home"
          className="flex flex-shrink-0 items-center gap-2.5 no-underline"
        >
          <img src="/logo.png" alt="" aria-hidden="true" className="h-9 w-auto object-contain" />
          <span className="display text-2xl text-ink-950">Gesturly</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden list-none items-center gap-1 lg:flex" role="list">
          {NAV.map((item) => {
            const hasChildren = Boolean(item.children)
            return (
              <li
                key={item.to}
                className="relative"
                onMouseEnter={() => hasChildren && openDropdown(item.label)}
                onMouseLeave={() => hasChildren && scheduleClose()}
              >
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium no-underline transition-colors ${
                      isActive
                        ? 'bg-azure-50 text-azure-700'
                        : 'text-ink-700 hover:bg-cream-200 hover:text-ink-950'
                    }`
                  }
                >
                  {item.label}
                  {hasChildren && (
                    <ChevronDown
                      size={14}
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${
                        openMenu === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </NavLink>

                {hasChildren && (
                  <AnimatePresence>
                    {openMenu === item.label && (
                      <motion.ul
                        role="list"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="absolute left-0 top-full mt-2 w-[19rem] list-none rounded-3xl border border-cream-300 bg-cream-50 p-2 shadow-lift"
                      >
                        {item.children.map((child) => (
                          <li key={child.to}>
                            <NavLink
                              to={child.to}
                              className={({ isActive }) =>
                                `block rounded-2xl px-4 py-3 text-sm no-underline transition-colors ${
                                  isActive
                                    ? 'bg-azure-50 text-azure-700'
                                    : 'text-ink-700 hover:bg-cream-200 hover:text-ink-950'
                                }`
                              }
                            >
                              {child.label}
                            </NavLink>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                )}
              </li>
            )
          })}
        </ul>

        <Link
          to="/contact"
          className="hidden flex-shrink-0 items-center rounded-full brand-gradient px-6 py-3 text-sm font-semibold text-cream-50 no-underline shadow-glow transition-all hover:brightness-105 hover:shadow-glow-lg lg:inline-flex"
        >
          Book a demo
        </Link>

        <button
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen(v => !v)}
          className="rounded-full p-2.5 text-ink-800 transition-colors hover:bg-cream-200 lg:hidden"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            className="overflow-hidden border-t border-cream-300 bg-cream-100 lg:hidden"
          >
            <ul className="container-wide flex list-none flex-col py-4" role="list">
              {NAV.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `block rounded-2xl px-4 py-3.5 text-sm font-medium no-underline transition-colors ${
                        isActive ? 'bg-azure-50 text-azure-700' : 'text-ink-800 hover:bg-cream-200'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                  {item.children && (
                    <ul className="list-none pb-2 pl-4" role="list">
                      {item.children.map(child => (
                        <li key={child.to}>
                          <NavLink
                            to={child.to}
                            className="block rounded-xl px-4 py-2.5 text-xs text-ink-600 no-underline transition-colors hover:text-azure-600"
                          >
                            {child.label}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li className="px-1 pt-4">
                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center rounded-full brand-gradient px-6 py-3.5 text-sm font-semibold text-cream-50 no-underline"
                >
                  Book a demo
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { NavLink, useLocation, useNavigationType } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { getCaseStudy } from '../data/caseStudies'
import ThemeToggle from '../theme/ThemeToggle'

const links = [
  { label: 'Home', to: '/', end: true },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Journey', to: '/journey' },
]
const currentYear = new Date().getFullYear()

function Navigation() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <header className="site-header">
      <NavLink className="wordmark" to="/" aria-label="Likhitaa N. J, home" onClick={closeMenu}>
        <span className="wordmark-mark">L<span>.</span></span>
        <span className="wordmark-copy">LIKHITAA N. J<small>AI ENGINEER / CS STUDENT</small></span>
      </NavLink>

      <button
        className="mobile-menu-button"
        type="button"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        {open ? <X size={19} /> : <Menu size={19} />}
      </button>

      <nav
        id="primary-navigation"
        className={`primary-navigation${open ? ' is-open' : ''}`}
        aria-label="Main navigation"
      >
        {links.map(({ label, to, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={closeMenu}
            className={({ isActive }) => `navigation-link${isActive ? ' is-active' : ''}`}
          >
            {({ isActive }) => (
              <>
                {isActive && <span className="navigation-indicator" />}
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
        <ThemeToggle />
        <NavLink className="navigation-contact" to="/contact" onClick={closeMenu}>
          Let’s talk <ArrowUpRight size={14} />
        </NavLink>
      </nav>
    </header>
  )
}

function ScrollMemory() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const positions = useRef(new Map<string, number>())

  useEffect(() => {
    const savedPosition = positions.current.get(location.key)
    if (navigationType === 'POP' && savedPosition !== undefined) {
      window.scrollTo({ top: savedPosition, behavior: 'instant' })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [location.key, navigationType])

  useEffect(() => {
    const savePosition = () => positions.current.set(location.key, window.scrollY)
    window.addEventListener('scroll', savePosition, { passive: true })
    return () => window.removeEventListener('scroll', savePosition)
  }, [location.key])

  return null
}

function Footer() {
  return (
    <footer className="site-footer">
      <span className="footer-signoff"><span>L<span>.</span></span> MADE WITH CURIOSITY</span>
      <span className="footer-copy">© {currentYear} LIKHITAA N. J · COIMBATORE</span>
      <a className="footer-email" href={`mailto:${portfolio.email}`}>
        {portfolio.email}<ArrowUpRight size={13} />
      </a>
    </footer>
  )
}

export default function SiteLayout({ children }: { children: ReactNode }) {
  const location = useLocation()

  useEffect(() => {
    const path = location.pathname
    const title = path === '/' ? 'Home'
      : path === '/about' ? 'About'
        : path === '/skills' ? 'Skills Lab'
          : path === '/projects' ? 'Project Gallery'
            : path === '/journey' ? 'Journey'
              : path === '/contact' ? 'Contact'
                : path.startsWith('/projects/') ? getCaseStudy(path.split('/').pop())?.title ?? 'Project'
                  : 'Page not found'
    document.title = `${title} — Likhitaa N. J`
  }, [location.pathname])

  return (
    <div className="site-frame">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="ambient ambient-violet" />
      <div className="ambient ambient-cyan" />
      <Navigation />
      <ScrollMemory />
      <main id="main-content" className="main-content">{children}</main>
      <Footer />
    </div>
  )
}

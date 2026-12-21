import { lazy, Suspense, useEffect, useState } from 'react'
import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import MagneticLink from '../components/MagneticLink'
import { portfolio } from '../data/portfolio'
import { useTheme } from '../theme/useTheme'

const ContactOrb = lazy(() => import('../components/ContactOrb'))

export default function ContactPage() {
  const reduceMotion = useReducedMotion()
  const { theme } = useTheme()
  const [useFallback, setUseFallback] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(max-width: 760px)')
    const update = () => setUseFallback(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return (
    <div className="contact-page" data-page-title="Contact">
      <section className="contact-environment">
        <div className="contact-coordinate">CONNECT / 05</div>
        <div className="contact-page-copy">
          <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduceMotion ? 0 : 0.4 }}>
            <span className="status-dot" /> OPEN CHANNEL
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: reduceMotion ? 0 : 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.7, delay: 0.08 }}
          >
            Let’s make<br /><span>something matter.</span>
          </motion.h1>
          <motion.p className="contact-invitation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduceMotion ? 0 : 0.6, delay: 0.22 }}>
            Curious people, thoughtful ideas, and useful problems are always welcome.
          </motion.p>
          <MagneticLink className="contact-mail-button" to={`mailto:${portfolio.email}`}>
            <Mail size={17} /> {portfolio.email} <ArrowUpRight size={15} />
          </MagneticLink>
          <div className="contact-secondary">
            <a href={`tel:${portfolio.phone}`}><Phone size={14} /> +91 {portfolio.phone}</a>
            <span>{portfolio.location.toUpperCase()}</span>
          </div>
        </div>
        <div className="contact-object-wrap">
          {useFallback || reduceMotion
            ? <div className="contact-orb-fallback" aria-hidden="true"><i /><i /><i /><span /></div>
            : <Suspense fallback={<div className="contact-orb-fallback" aria-hidden="true"><i /><i /><i /><span /></div>}><ContactOrb theme={theme} /></Suspense>}
          <span className="contact-object-caption">A SIGNAL, SENT BOTH WAYS</span>
        </div>
        <div className="contact-bottom-line"><span>NO FORM. NO FRICTION.</span><span>JUST A HUMAN CONVERSATION.</span></div>
      </section>

      <section className="contact-social-strip">
        <span className="eyebrow">FIND ME ELSEWHERE</span>
        <a href={portfolio.linkedin} target="_blank" rel="noreferrer"><span className="brand-mark">in</span> LinkedIn <ArrowUpRight size={13} /></a>
        <a href={portfolio.github} target="_blank" rel="noreferrer"><span className="brand-mark brand-github">GH</span> GitHub <ArrowUpRight size={13} /></a>
        <a href={portfolio.hackerrank} target="_blank" rel="noreferrer">HackerRank <ArrowUpRight size={13} /></a>
      </section>
    </div>
  )
}

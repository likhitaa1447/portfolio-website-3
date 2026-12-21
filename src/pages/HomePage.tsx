import { ArrowDownRight, ArrowUpRight, CirclePlay } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import MagneticLink from '../components/MagneticLink'
import NeuralEnvironment from '../components/NeuralEnvironment'
import Reveal from '../components/Reveal'
import { portfolio } from '../data/portfolio'

export default function HomePage() {
  const reduceMotion = useReducedMotion()
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.7, delay },
  })

  return (
    <div className="home-page" data-page-title="AI Engineer / Home">
      <section className="home-hero">
        <div className="home-hero-grid">
          <div className="home-copy">
            <motion.p className="eyebrow home-eyebrow" {...enter(0.08)}>
              <span className="status-dot" /> A DIGITAL STUDIO FOR IDEAS
            </motion.p>
            <motion.p className="home-hello" {...enter(0.18)}>Hello, I’m {portfolio.name}</motion.p>
            <motion.h1 {...enter(0.3)}>
              Building Intelligent
              <span>Systems.</span>
              <em>Designing What’s Next.</em>
            </motion.h1>
            <motion.p className="home-summary" {...enter(0.45)}>{portfolio.summary}</motion.p>
            <motion.div className="home-actions" {...enter(0.58)}>
              <MagneticLink className="button button-primary magnetic-button" to="/projects">
                Enter the project gallery <ArrowDownRight size={16} />
              </MagneticLink>
              <Link className="text-arrow" to="/about">Get to know me <ArrowUpRight size={15} /></Link>
            </motion.div>
            <motion.div className="home-social-links" {...enter(0.72)}>
              <span className="mono-label">ELSEWHERE</span>
              <a href={portfolio.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><span className="brand-mark">in</span></a>
              <a href={portfolio.github} target="_blank" rel="noreferrer" aria-label="GitHub"><span className="brand-mark brand-github">GH</span></a>
              <span className="social-divider" />
              <span className="home-location">COIMBATORE, INDIA</span>
            </motion.div>
          </div>
          <motion.div
            className="home-scene-wrap"
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.88, rotate: reduceMotion ? 0 : -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: reduceMotion ? 0 : 1.2, delay: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <div className="scene-vignette" />
            <NeuralEnvironment />
            <div className="scene-label scene-label-a"><i /> NEURAL FIELD / 01</div>
            <div className="scene-label scene-label-b">POINTER RESPONSIVE <span>↗</span></div>
            <div className="scene-coordinate">11°00'N<br />76°58'E</div>
            <div className="scene-glass-note"><CirclePlay size={14} /><span>Ideas in motion</span></div>
          </motion.div>
        </div>
        <Link className="scroll-cue" to="/about"><span>SCROLL TO BEGIN</span><i><ArrowDownRight size={14} /></i></Link>
        <span className="hero-serial">LNJ / PORTFOLIO / 2026</span>
      </section>

      <section className="home-manifesto">
        <Reveal className="manifesto-index"><span>FIELD NOTE / 001</span><i /></Reveal>
        <Reveal className="manifesto-statement" delay={0.06}>
          <p>Curiosity, shaped into</p>
          <h2>something <span>useful.</span></h2>
        </Reveal>
        <Reveal className="manifesto-aside" delay={0.12}>
          <p>From multilingual legal tools to civic technology, I’m interested in making complex systems easier to use.</p>
          <Link to="/projects">Explore the work <ArrowUpRight size={14} /></Link>
        </Reveal>
      </section>

      <section className="home-preview">
        <Reveal className="home-preview-label"><span className="eyebrow">CURRENTLY EXPLORING</span>        <span className="mono-label">01 / 05</span></Reveal>
        <Reveal className="home-preview-content">
          <span className="preview-symbol">न्याय<span>AI</span></span>
          <div><p className="eyebrow">MULTILINGUAL LEGAL ASSISTANT</p><h2>Nyay-AI</h2><p>Legal information, document understanding, and language accessibility in one project.</p></div>
          <Link to="/projects/nyay-ai" aria-label="Explore the Nyay-AI case study"><ArrowUpRight size={20} /></Link>
        </Reveal>
      </section>

      <section className="home-endnote">
        <span>THE STUDIO IS OPEN</span>
        <Link to="/contact">Start a conversation <ArrowUpRight size={14} /></Link>
      </section>
    </div>
  )
}

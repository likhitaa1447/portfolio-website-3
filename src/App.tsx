import { lazy, Suspense, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  BrainCircuit,
  Check,
  Code2,
  Globe2,
  GraduationCap,
  Mail,
  Menu,
  Network,
  Sparkles,
  X,
} from 'lucide-react'
import { portfolio } from './data/portfolio'
import './App.css'

const NeuralScene = lazy(() => import('./components/NeuralScene'))
const currentYear = new Date().getFullYear()

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
]

function BrandMark({ name }: { name: 'LinkedIn' | 'GitHub' }) {
  return <span className={`brand-mark brand-${name === 'LinkedIn' ? 'linkedin' : 'github'}`} aria-hidden="true">
    {name === 'LinkedIn' ? 'in' : 'GH'}
  </span>
}

const projectIcons = [BrainCircuit, Globe2, Network]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Likhitaa N. J — home">
        <span className="wordmark-icon">L<span>.</span></span>
        <span className="wordmark-copy">LIKHITAA N. J<small>AI ENGINEER · STUDENT</small></span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {navigation.map((item) => (
          <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
        <a
          className="nav-contact"
          href={`mailto:${portfolio.email}`}
          onClick={() => setMenuOpen(false)}
        >
          Let’s talk <ArrowUpRight size={14} />
        </a>
      </nav>
    </header>
  )
}

function Hero() {
  const reduceMotion = useReducedMotion()
  const entrance = (delay: number) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.7, delay },
  })

  return (
    <section className="hero-section" id="home">
      <div className="hero-grid">
        <div className="hero-copy">
          <motion.div className="eyebrow hero-eyebrow" {...entrance(0.12)}>
            <span className="status-dot" />
            <span>Curious mind. Building what matters.</span>
          </motion.div>
          <motion.p className="hero-name" {...entrance(0.24)}>
            Hello, I’m <span>{portfolio.name}</span>
          </motion.p>
          <motion.h1 {...entrance(0.38)}>
            Building Intelligent Systems.
            <br />
            <span>Designing What’s Next.</span>
          </motion.h1>
          <motion.p className="hero-description" {...entrance(0.52)}>
            {portfolio.summary}
          </motion.p>
          <motion.div className="hero-actions" {...entrance(0.66)}>
            <a className="button button-primary" href="#work">
              View my projects <ArrowDownRight size={16} />
            </a>
            <a className="button button-quiet" href="#journey">
              Explore my journey <ArrowRight size={16} />
            </a>
          </motion.div>
          <motion.div className="hero-socials" {...entrance(0.8)}>
            <span className="mono-label">FIND ME ON</span>
            <a href={portfolio.linkedin} target="_blank" rel="noreferrer">
              <BrandMark name="LinkedIn" /> LinkedIn <ArrowUpRight size={12} />
            </a>
            <a href={portfolio.github} target="_blank" rel="noreferrer">
              <BrandMark name="GitHub" /> GitHub <ArrowUpRight size={12} />
            </a>
          </motion.div>
        </div>
        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 1.2, delay: 0.28 }}
        >
          <div className="art-glow" />
          <Suspense fallback={<div className="canvas-fallback" />}>
            <NeuralScene />
          </Suspense>
          <div className="orbit-label orbit-label-top"><span /> NEURAL NETWORK <span>01</span></div>
          <div className="orbit-label orbit-label-bottom"><span>SYS. ONLINE</span><span className="signal-bars"><i /><i /><i /><i /></span></div>
          <div className="art-caption"><span>FIG. 01</span> A thought taking shape</div>
        </motion.div>
      </div>
      <div className="hero-bottom">
        <span className="mono-label">SCROLL TO EXPLORE</span>
        <a href="#about" aria-label="Scroll to about section"><ArrowDown size={16} /></a>
        <span className="hero-coordinate">11°00' N&nbsp; 76°58' E</span>
      </div>
    </section>
  )
}

function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
}: {
  index: string
  eyebrow: string
  title: string
  accent?: string
}) {
  return (
    <div className="section-heading">
      <div className="section-index mono-label"><span>{index}</span><i /></div>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}{accent && <> <span>{accent}</span></>}</h2>
      </div>
    </div>
  )
}

function About() {
  return (
    <section className="section about-section" id="about">
      <SectionHeading index="01" eyebrow="A LITTLE CONTEXT" title="Beyond the" accent="Code." />
      <div className="about-layout">
        <div className="about-copy">
          {portfolio.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <a className="text-link" href={`mailto:${portfolio.email}`}>
            A little more about me <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="about-aside">
          <div className="aside-topline mono-label"><Sparkles size={14} /> CURRENTLY EXPLORING</div>
          <p>Where human-centered ideas meet intelligent systems.</p>
          <div className="focus-tags">
            <span>Artificial intelligence</span>
            <span>Applied machine learning</span>
            <span>Useful software</span>
          </div>
          <div className="aside-footer"><span className="status-dot" /> OPEN TO LEARNING & COLLABORATION</div>
        </div>
      </div>
      <div className="stat-strip">
        <div><strong>8.5</strong><span>CGPA · semester 4</span></div>
        <div><strong>06</strong><span>Languages supported · Nyay-AI</span></div>
        <div><strong>10</strong><span>People led · road safety hackathon</span></div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section skills-section" aria-labelledby="skills-title">
      <div className="skills-intro">
        <p className="eyebrow"><Code2 size={14} /> THE TOOLKIT</p>
        <h2 id="skills-title">Ideas into<br /><span>working systems.</span></h2>
        <p className="skills-lede">A growing set of tools for turning curious questions into practical, thoughtful software.</p>
        <a className="text-link" href={portfolio.hackerrank} target="_blank" rel="noreferrer">
          HackerRank profile <ArrowUpRight size={15} />
        </a>
      </div>
      <div className="skill-groups">
        {portfolio.skills.map((group, index) => (
          <div className="skill-group" key={group.label}>
            <span className="skill-number mono-label">0{index + 1}</span>
            <div className="skill-group-content">
              <h3>{group.label}</h3>
              <div className="skill-list">
                {group.items.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </div>
            <ArrowUpRight className="skill-arrow" size={16} />
          </div>
        ))}
      </div>
    </section>
  )
}

function ProjectMark({ kind }: { kind: string }) {
  if (kind === 'justice') return <span className="project-mark justice-mark"><span>न्याय</span><i>AI</i></span>
  if (kind === 'civic') return <span className="project-mark civic-mark"><span>citizen</span><i>+</i></span>
  return <span className="project-mark road-mark"><span className="road-line" /><i>→</i></span>
}

function Projects() {
  const [featured, ...otherProjects] = portfolio.projects

  return (
    <section className="section projects-section" id="work">
      <SectionHeading index="02" eyebrow="SELECTED WORK · AI & CIVIC TECH" title="Built with" accent="purpose." />
      <article className={`project-feature project-${featured.accent}`}>
        <div className="featured-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-crosshair" />
          <ProjectMark kind={featured.icon} />
          <div className="visual-coordinate mono-label">NY / AI&nbsp;&nbsp; · &nbsp;&nbsp;01—06</div>
          <div className="visual-note mono-label">A MORE ACCESSIBLE<br />LEGAL LANDSCAPE</div>
        </div>
        <div className="featured-content">
          <div className="project-meta mono-label"><span>FEATURED PROJECT</span><span>{featured.number} / 03</span></div>
          <h3>{featured.name}<span className="project-title-dot">.</span></h3>
          <p className="project-type">{featured.type}</p>
          <p className="project-description">{featured.description}</p>
          <p className="project-detail">{featured.detail}</p>
          <div className="project-stack">
            {featured.stack.map((item) => <span key={item}>{item}</span>)}
          </div>
          <div className="project-note"><Check size={14} /> OpenAI × NamasteDev Collaborative Hackathon</div>
        </div>
      </article>
      <div className="project-list">
        {otherProjects.map((project, index) => {
          const Icon = projectIcons[index + 1]
          return (
            <article className={`project-row project-row-${project.accent}`} key={project.name}>
              <div className="project-row-art"><ProjectMark kind={project.icon} /></div>
              <div className="project-row-copy">
                <div className="project-meta mono-label"><span>{project.type}</span><span>{project.number}</span></div>
                <h3>{project.name}</h3>
                <p>{project.description} {project.detail}</p>
                <div className="project-stack">
                  {project.stack.map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
              <span className="project-row-icon"><Icon size={20} /></span>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function Journey() {
  return (
    <section className="section journey-section" id="journey">
      <SectionHeading index="03" eyebrow="THE LONG GAME" title="Still learning." accent="Always building." />
      <div className="journey-grid">
        <div className="education-column">
          <div className="column-heading"><GraduationCap size={17} /><span>EDUCATION</span></div>
          {portfolio.education.map((item, index) => (
            <article className="education-item" key={item.credential}>
              <div className="education-date mono-label">{item.period}<span>{index === 0 ? 'CURRENT' : 'COMPLETED'}</span></div>
              <h3>{item.credential}</h3>
              <p>{item.institution} <span>·</span> {item.location}</p>
              <div className="education-result"><Check size={13} /> {item.result}</div>
            </article>
          ))}
          <div className="language-note"><Globe2 size={15} /><span>At home in</span><strong>{portfolio.languages.join(' · ')}</strong></div>
        </div>
        <div className="recognition-column">
          <div className="column-heading"><Award size={17} /><span>SMALL WINS, BIG MOTIVATION</span></div>
          <div className="recognition-list">
            {portfolio.recognitions.map((item) => (
              <article className="recognition-item" key={item.title}>
                <span className="recognition-mark">{item.mark}</span>
                <div><h3>{item.title}</h3><p>{item.detail}</p></div>
                <ArrowUpRight size={15} />
              </article>
            ))}
          </div>
          <div className="journey-aside">
            <span className="journey-aside-mark">“</span>
            <p>Every build is a chance to learn something new — and make something that helps someone.</p>
            <span className="mono-label">A WORK IN PROGRESS, BY DESIGN</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.section
      className="contact-section"
      id="contact"
      initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduceMotion ? 0 : 0.65 }}
    >
      <div className="contact-sheen" />
      <div className="contact-content">
        <p className="eyebrow"><span className="status-dot" /> THE NEXT CHAPTER</p>
        <h2>Have a good<br /><span>problem to solve?</span></h2>
        <p>I’m always glad to connect with curious people, ambitious ideas, and opportunities to build something useful.</p>
        <a className="button button-primary" href={`mailto:${portfolio.email}`}>
          <Mail size={16} /> Say hello <ArrowUpRight size={15} />
        </a>
      </div>
      <div className="contact-side-note mono-label">COIMBATORE, INDIA <span>·</span> CURIOUS ABOUT WHAT’S NEXT</div>
    </motion.section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="footer-signoff" href="#home"><span>L<span>.</span></span> MADE WITH CURIOSITY</a>
      <span className="footer-copy">© {currentYear} LIKHITAA N. J</span>
      <div className="footer-links">
        <a href={portfolio.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><BrandMark name="LinkedIn" /></a>
        <a href={portfolio.github} target="_blank" rel="noreferrer" aria-label="GitHub"><BrandMark name="GitHub" /></a>
        <a href={`mailto:${portfolio.email}`} aria-label="Email"><Mail size={16} /></a>
        <a className="back-top" href="#home" aria-label="Back to top"><ArrowDownRight size={15} /></a>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App

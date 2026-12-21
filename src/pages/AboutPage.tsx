import { ArrowDownRight, ArrowUpRight, GraduationCap } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading'
import Reveal from '../components/Reveal'
import { portfolio } from '../data/portfolio'

export default function AboutPage() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="about-page" data-page-title="About">
      <section className="about-cover">
        <div className="about-grid-texture" />
        <PageHeading eyebrow="01 / PERSONAL STORY" title="A mind in" accent="motion." description="Building at the meeting point of curiosity, code, and people." number="01" />
        <motion.div
          className="about-nameplate"
          initial={{ opacity: 0, x: reduceMotion ? 0 : -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8, delay: 0.15 }}
        >
          <span>LIKHI<br />TAA.</span>
          <i className="nameplate-orbit orbit-outer" />
          <i className="nameplate-orbit orbit-inner" />
          <span className="nameplate-index">COIMBATORE<br />11°N / 76°E</span>
        </motion.div>
        <div className="about-cover-caption"><span>NOT A FINISHED STORY</span><span>SCROLL TO READ <ArrowDownRight size={13} /></span></div>
      </section>

      <section className="story-section story-opening">
        <Reveal className="story-label"><span>THE SHORT VERSION</span><i /></Reveal>
        <Reveal className="story-quote" delay={0.08}>
          <p>I’m Likhitaa, a Computer Science and Engineering student with a persistent question:</p>
          <h2>“How could this<br /><span>work better?</span>”</h2>
        </Reveal>
        <Reveal className="story-body" delay={0.14}>
          {portfolio.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p>I’m drawn to the moments where a capable technology becomes a genuinely useful experience.</p>
        </Reveal>
      </section>

      <section className="story-section story-practice">
        <Reveal className="practice-number">02</Reveal>
        <div className="practice-copy">
          <Reveal><p className="eyebrow">LEARNING BY MAKING</p><h2>Ideas are better<br />when they meet the world.</h2></Reveal>
          <Reveal delay={0.1}>
            <p>Personal projects and hackathons give me space to turn questions into prototypes, work through constraints, and learn with a team.</p>
            <Link className="text-arrow" to="/projects">See what I’ve been building <ArrowUpRight size={14} /></Link>
          </Reveal>
        </div>
        <Reveal className="practice-geometry">
          <span className="geometry-ring ring-one" /><span className="geometry-ring ring-two" /><span className="geometry-ring ring-three" />
          <i className="geometry-core" /><span className="geometry-caption">IDEA → EXPERIMENT → UNDERSTANDING</span>
        </Reveal>
      </section>

      <section className="story-section academic-story">
        <Reveal className="academic-heading">
          <p className="eyebrow"><GraduationCap size={15} /> THE ACADEMIC THREAD</p>
          <h2>Grounded in<br /><span>computer science.</span></h2>
          <p>Currently pursuing a B.E. in Computer Science and Engineering at Kathir College of Engineering.</p>
        </Reveal>
        <div className="academic-path">
          {portfolio.education.map((item, index) => (
            <Reveal className={`academic-stop academic-stop-${index + 1}`} delay={index * 0.12} key={item.credential}>
              <span className="academic-year">{item.period}</span>
              <span className="academic-pin"><i /></span>
              <div><h3>{item.credential}</h3><p>{item.institution} · {item.location}</p><span className="academic-result">{item.result}</span></div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="language-orbit-section">
        <Reveal className="language-orbit-copy">
          <p className="eyebrow">A MULTILINGUAL WORLD</p>
          <h2>Many voices.<br /><span>One connected world.</span></h2>
          <p>Language accessibility is one of the ideas I explore through my AI projects.</p>
        </Reveal>
        <div className="language-orbit" aria-label={`Languages: ${portfolio.languages.join(', ')}`}>
          <i className="language-orbit-ring orbit-a" /><i className="language-orbit-ring orbit-b" />
          <span className="language-orbit-core">LANG<br />01</span>
          {portfolio.languages.map((language, index) => (
            <span className={`language-orbit-item language-item-${index + 1}`} key={language}>{language}</span>
          ))}
        </div>
      </section>

      <section className="page-outro">
        <span>AND THERE’S MORE TO LEARN.</span>
        <Link to="/journey">Follow the journey <ArrowUpRight size={15} /></Link>
      </section>
    </div>
  )
}

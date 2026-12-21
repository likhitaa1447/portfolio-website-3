import { useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { ArrowDownRight, ArrowUpRight, Award, ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading'
import Reveal from '../components/Reveal'
import { portfolio } from '../data/portfolio'

type Milestone = {
  time: string
  kind: string
  title: string
  detail: string
  slug?: string
}

export default function JourneyPage() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 0.8', 'end 0.5'] })
  const timelineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 22 })
  const [achievementIndex, setAchievementIndex] = useState(0)

  const milestones = useMemo<Milestone[]>(() => [
    {
      time: portfolio.education[1].period,
      kind: 'EDUCATION',
      title: portfolio.education[1].credential,
      detail: `${portfolio.education[1].institution} · ${portfolio.education[1].result}`,
    },
    {
      time: portfolio.education[0].period,
      kind: 'EDUCATION / IN PROGRESS',
      title: portfolio.education[0].credential,
      detail: `${portfolio.education[0].institution} · ${portfolio.education[0].result}`,
    },
    ...portfolio.hackathons.map((event) => ({
      time: event.time,
      kind: 'HACKATHON / PROJECT',
      title: event.title,
      detail: `${event.project} — ${event.detail}`,
      slug: event.slug,
    })),
  ], [])

  const stepAchievement = (direction: number) => {
    setAchievementIndex((index) => (index + direction + portfolio.recognitions.length) % portfolio.recognitions.length)
  }

  return (
    <div className="journey-page" data-page-title="Journey">
      <section className="journey-cover">
        <PageHeading
          eyebrow="04 / EDUCATION, BUILDS & RECOGNITION"
          title="Learning is"
          accent="the through-line."
          description="A timeline of the classrooms, teams, and questions that shaped the work."
          number="04"
        />
        <div className="journey-cover-object"><GraduationCap size={25} /><i /><span>PATH / 01</span></div>
      </section>

      <section className="journey-timeline-section">
        <div className="journey-section-label"><span>THE PATH SO FAR</span><span>FROM CLASSROOM TO COLLABORATION</span></div>
        <div className="journey-timeline" ref={timelineRef}>
          <motion.div className="timeline-progress" style={{ scaleY: reduceMotion ? 1 : timelineScale }} />
          {milestones.map((milestone, index) => (
            <Reveal className={`timeline-milestone${milestone.slug ? ' is-project' : ''}`} delay={index * 0.025} key={`${milestone.time}-${milestone.title}`}>
              <span className="milestone-pin"><i /></span>
              <time>{milestone.time}</time>
              <div className="milestone-copy">
                <span className="eyebrow">{milestone.kind}</span>
                <h2>{milestone.title}</h2>
                <p>{milestone.detail}</p>
                {milestone.slug && <Link to={`/projects/${milestone.slug}`}>Open project notes <ArrowUpRight size={13} /></Link>}
              </div>
              <span className="milestone-index">0{index + 1}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="recognition-environment">
        <div className="recognition-environment-copy">
          <Reveal><p className="eyebrow"><Award size={14} /> MILESTONES, KEPT CLOSE</p><h2>Small wins.<br /><span>Lasting momentum.</span></h2></Reveal>
          <Reveal delay={0.1}><p>Each one is a marker of effort, practice, and the next thing to learn.</p></Reveal>
          <div className="achievement-controls">
            <button type="button" onClick={() => stepAchievement(-1)} aria-label="Previous recognition"><ChevronLeft size={17} /></button>
            <span>0{achievementIndex + 1} <i>/</i> 0{portfolio.recognitions.length}</span>
            <button type="button" onClick={() => stepAchievement(1)} aria-label="Next recognition"><ChevronRight size={17} /></button>
          </div>
        </div>
        <div className="achievement-deck" aria-live="polite">
          {portfolio.recognitions.map((item, index) => {
            const relative = (index - achievementIndex + portfolio.recognitions.length) % portfolio.recognitions.length
            return (
              <motion.article
                className={`achievement-card${relative === 0 ? ' is-top' : ''}`}
                key={item.title}
                animate={{
                  x: relative === 0 ? 0 : relative === 1 ? 34 : -29,
                  y: relative === 0 ? 0 : relative === 1 ? 16 : 29,
                  rotate: relative === 0 ? 0 : relative === 1 ? 6 : -6,
                  scale: relative === 0 ? 1 : 0.92,
                  opacity: relative === 0 ? 1 : 0.47,
                  zIndex: relative === 0 ? 3 : relative === 1 ? 2 : 1,
                }}
                transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <span className="achievement-card-label">RECOGNITION / {item.mark}</span>
                <span className="achievement-card-mark">{item.mark}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                <span className="achievement-card-foot">LIKHITAA N. J <i>✦</i></span>
              </motion.article>
            )
          })}
        </div>
      </section>

      <section className="certificate-section">
        <Reveal className="certificate-copy">
          <span className="eyebrow">CERTIFICATE / 01</span>
          <h2>Foundations<br />for what’s <span>next.</span></h2>
          <p>Cloud foundations coursework through AWS Academy.</p>
        </Reveal>
        <Reveal className="certificate-display">
          <div className="certificate-shadow" />
          <motion.article className="certificate-object" whileHover={reduceMotion ? undefined : { rotateY: -8, rotateX: 4, y: -7 }} transition={{ duration: 0.3 }}>
            <span className="certificate-corner">AWS<br />ACADEMY</span>
            <span className="certificate-emblem"><i>✦</i></span>
            <span className="certificate-overline">CERTIFICATE OF COMPLETION</span>
            <strong>AWS Academy<br />Cloud Foundations</strong>
            <span className="certificate-recipient">LIKHITAA N. J</span>
            <span className="certificate-line" />
            <span className="certificate-footer">CLOUD FOUNDATIONS</span>
          </motion.article>
        </Reveal>
      </section>

      <section className="journey-next">
        <span>THE NEXT MILESTONE IS STILL AHEAD.</span>
        <Link to="/skills">Explore the skills lab <ArrowDownRight size={15} /></Link>
      </section>
    </div>
  )
}

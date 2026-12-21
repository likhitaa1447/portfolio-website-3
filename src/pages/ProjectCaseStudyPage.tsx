import { useMemo } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import PageHeading from '../components/PageHeading'
import ProjectArtwork from '../components/ProjectArtwork'
import Reveal from '../components/Reveal'
import { caseStudies, getCaseStudy } from '../data/caseStudies'

export default function ProjectCaseStudyPage() {
  const { slug } = useParams()
  const project = getCaseStudy(slug)
  const reduceMotion = useReducedMotion()
  const neighbours = useMemo(() => {
    if (!project) return null
    const index = caseStudies.findIndex((study) => study.slug === project.slug)
    return {
      previous: caseStudies[(index - 1 + caseStudies.length) % caseStudies.length],
      next: caseStudies[(index + 1) % caseStudies.length],
    }
  }, [project])

  if (!project || !neighbours) return <Navigate to="/projects" replace />

  return (
    <div className={`case-page case-${project.visual}`} data-page-title={project.title}>
      <section className="case-hero">
        <Link className="case-back" to="/projects"><ArrowLeft size={14} /> PROJECT GALLERY</Link>
        <PageHeading eyebrow={project.eyebrow} title={project.title} accent="." description={project.subtitle} number={project.slug.slice(0, 2).toUpperCase()} />
        {project.category && <p className="case-category">{project.category}</p>}
        <motion.div
          className="case-art-frame"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.6, delay: 0.12 }}
        >
          <ProjectArtwork visual={project.visual} />
          <span className="case-art-tag">
            {project.visual === 'legal' ? 'DOCUMENT INTELLIGENCE'
              : project.visual === 'civic' ? 'CITIZEN WORKFLOW'
                : project.visual === 'road' ? 'ROUTE INTELLIGENCE'
                  : project.visual === 'ml' ? 'ML WORKFLOW / DRAFT'
                    : 'AUTOMATION PIPELINE'}
          </span>
        </motion.div>
        <div className="case-facts">
          {project.facts.map((fact, index) => (
            <Reveal className="case-fact" delay={index * 0.05} key={fact.label}>
              <strong>{fact.value}</strong><span>{fact.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="case-brief">
        <Reveal className="case-brief-intro"><p className="eyebrow">THE BRIEF</p><h2>Start with the<br /><span>friction.</span></h2></Reveal>
        <div className="case-brief-copy">
          <Reveal><span className="brief-label"><i /> THE PROBLEM</span><p>{project.problem}</p></Reveal>
          <Reveal delay={0.1}><span className="brief-label"><i /> THE RESPONSE</span><p>{project.response}</p></Reveal>
        </div>
      </section>

      <section className={`case-features feature-sequence-${project.visual}`}>
        <Reveal className="case-section-heading"><p className="eyebrow">WHAT IT EXPLORES</p><h2>From idea to<br /><span>interaction.</span></h2></Reveal>
        <div className="feature-sequence">
          {project.features.map((feature, index) => (
            <motion.article
              className="feature-step"
              key={feature.title}
              initial={reduceMotion ? undefined : project.visual === 'legal'
                ? { opacity: 0, x: -18, scaleX: 0.92 }
                : project.visual === 'civic'
                  ? { opacity: 0, y: 17, rotateX: -16 }
                  : project.visual === 'road'
                    ? { opacity: 0, x: 25, scale: 0.96 }
                    : project.visual === 'ml'
                      ? { opacity: 0, y: 20, scale: 0.96 }
                      : { opacity: 0, x: 20, rotateY: -8, scale: 0.97 }}
              whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, scaleX: 1, rotateX: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: reduceMotion ? 0 : project.visual === 'legal' ? 0.55 : project.visual === 'civic' ? 0.42 : project.visual === 'ml' ? 0.5 : 0.48,
                delay: reduceMotion ? 0 : index * (project.visual === 'road' ? 0.12 : 0.07),
                ease: [0.2, 0.7, 0.2, 1],
              }}
            >
              <span className="feature-step-index">0{index + 1}</span>
              <div><h3>{feature.title}</h3><p>{feature.detail}</p></div>
              <span className="feature-step-state"><Check size={14} /></span>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="case-implementation">
        <Reveal className="implementation-heading">
          <p className="eyebrow">THE BUILD LAYERS</p>
          <h2>Technology in<br /><span>conversation.</span></h2>
          <p>These are the technologies and exploration areas listed for this project.</p>
        </Reveal>
        <div className="implementation-stack">
          {project.implementation.map((layer, index) => (
            <Reveal className="implementation-layer" delay={index * 0.055} key={layer.label}>
              <span>0{index + 1}</span><strong>{layer.label}</strong><i /><p>{layer.value}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {project.draftRequirements && (
        <section className="case-details-needed" aria-labelledby="case-details-needed-title">
          <div>
            <p className="eyebrow">DRAFT · DETAILS TO VERIFY</p>
            <h2 id="case-details-needed-title">What’s needed<br /><span>to complete this story.</span></h2>
          </div>
          <ul>
            {project.draftRequirements.map((requirement) => <li key={requirement}>{requirement}</li>)}
          </ul>
        </section>
      )}

      <p className="case-note">{project.note}</p>
      {project.repository && (
        <a className="case-repository-link" href={project.repository} target="_blank" rel="noreferrer">
          VIEW SOURCE REPOSITORY <ArrowUpRight size={14} />
        </a>
      )}
      <nav className="case-pagination" aria-label="Other project case studies">
        <Link to={`/projects/${neighbours.previous.slug}`}><ArrowLeft size={16} /><span><small>PREVIOUS CASE</small>{neighbours.previous.title}</span></Link>
        <Link to="/projects">ALL PROJECTS <span className="pagination-grid">··<br />··</span></Link>
        <Link to={`/projects/${neighbours.next.slug}`}><span><small>NEXT CASE</small>{neighbours.next.title}</span><ArrowRight size={16} /></Link>
      </nav>
      <section className="case-contact-prompt"><span>MORE QUESTIONS THAN ANSWERS?</span><Link to="/contact">Let’s talk about it <ArrowUpRight size={14} /></Link></section>
    </div>
  )
}

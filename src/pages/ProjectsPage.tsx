import { useRef, useState, type PointerEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProjectArtwork from '../components/ProjectArtwork'
import PageHeading from '../components/PageHeading'
import Reveal from '../components/Reveal'
import { caseStudies } from '../data/caseStudies'

export default function ProjectsPage() {
  const [activeIndex, setActiveIndex] = useState(0)
  const visualRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const project = caseStudies[activeIndex]

  const moveVisual = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !visualRef.current || reduceMotion) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const rotateY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 8
    const rotateX = (0.5 - (event.clientY - bounds.top) / bounds.height) * 6
    visualRef.current.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  }

  const resetVisual = () => {
    if (visualRef.current) visualRef.current.style.transform = ''
  }

  const chooseProject = (nextIndex: number) => {
    setActiveIndex((nextIndex + caseStudies.length) % caseStudies.length)
    resetVisual()
  }

  return (
    <div className="projects-page" data-page-title="Project Gallery">
      <section className="gallery-cover">
        <PageHeading
          eyebrow="03 / PROJECT EXHIBITION"
          title="Built in"
          accent="the real world."
          description="Five projects across AI, civic access, machine learning, automation, and safer journeys."
          number="03"
        />
        <div className="gallery-counter"><span>SELECTED WORKS</span><strong>0{activeIndex + 1}<i>/</i>0{caseStudies.length}</strong></div>
      </section>

      <section className={`gallery-showcase gallery-${project.visual}`} aria-label={`${project.title} project`}>
        <div className="gallery-stage" onPointerMove={moveVisual} onPointerLeave={resetVisual}>
          <div className="gallery-stage-grid" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              className={`gallery-art-motion art-${project.visual}`}
              key={project.slug}
              initial={reduceMotion ? { opacity: 0 } : project.visual === 'ml'
                ? { opacity: 0, scale: 0.9, y: 24, rotateX: -8 }
                : project.visual === 'automation'
                  ? { opacity: 0, x: 32, rotateY: 10 }
                  : { opacity: 0, scale: 0.94, rotateY: -9 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={reduceMotion ? { opacity: 0 } : project.visual === 'ml'
                ? { opacity: 0, scale: 0.96, y: -14 }
                : project.visual === 'automation'
                  ? { opacity: 0, x: -24, rotateY: -8 }
                  : { opacity: 0, scale: 0.96, rotateY: 7 }}
              transition={{ duration: reduceMotion ? 0 : 0.48, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <div className="gallery-art-tilt" ref={visualRef}>
                <ProjectArtwork visual={project.visual} />
              </div>
            </motion.div>
          </AnimatePresence>
          <span className="gallery-art-caption">{project.eyebrow}</span>
          <span className="gallery-pointer-note">MOVE TO EXPLORE / ↗</span>
        </div>

        <div className="gallery-copy">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, x: reduceMotion ? 0 : 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduceMotion ? 0 : -12 }}
              transition={{ duration: reduceMotion ? 0 : 0.32 }}
            >
              <p className="eyebrow">{project.eyebrow}</p>
              <h2>{project.title}</h2>
              <p className="gallery-subtitle">{project.subtitle}</p>
              <p className="gallery-problem">{project.problem}</p>
              <div className="gallery-stack">
                {project.implementation.map((item) => <span key={item.label}>{item.value}</span>)}
              </div>
              <Link className="button button-outline" to={`/projects/${project.slug}`}>
                Enter case study <ArrowUpRight size={15} />
              </Link>
            </motion.div>
          </AnimatePresence>
          <div className="gallery-controls">
            <div className="gallery-tabs" aria-label="Choose a project">
              {caseStudies.map((item, index) => (
                <button
                  type="button"
                  key={item.slug}
                  className={index === activeIndex ? 'is-selected' : ''}
                  aria-label={`Show project ${index + 1}: ${item.title}`}
                  aria-pressed={index === activeIndex}
                  onClick={() => chooseProject(index)}
                >
                  <span>0{index + 1}</span><i />
                </button>
              ))}
            </div>
            <div className="gallery-arrows">
              <button type="button" onClick={() => chooseProject(activeIndex - 1)} aria-label="Previous project"><ArrowLeft size={17} /></button>
              <button type="button" onClick={() => chooseProject(activeIndex + 1)} aria-label="Next project"><ArrowRight size={17} /></button>
            </div>
          </div>
        </div>
      </section>

      <Reveal className="gallery-afterword">
        <span className="eyebrow">THE THROUGH-LINE</span>
        <p>Tools are most interesting when they make a complicated thing feel a little more human.</p>
        <Link to="/journey">See the journey behind the work <ArrowUpRight size={14} /></Link>
      </Reveal>
    </div>
  )
}

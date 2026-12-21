import { lazy, Suspense } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Route, Routes, useLocation } from 'react-router-dom'

const HomePage = lazy(() => import('../pages/HomePage'))
const AboutPage = lazy(() => import('../pages/AboutPage'))
const SkillsPage = lazy(() => import('../pages/SkillsPage'))
const ProjectsPage = lazy(() => import('../pages/ProjectsPage'))
const ProjectCaseStudyPage = lazy(() => import('../pages/ProjectCaseStudyPage'))
const JourneyPage = lazy(() => import('../pages/JourneyPage'))
const ContactPage = lazy(() => import('../pages/ContactPage'))
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'))

export default function RouteTransitions() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        className="route-layer"
        key={location.pathname}
        initial={{
          opacity: 0,
          clipPath: reduceMotion ? 'inset(0)' : 'circle(0% at 50% 22%)',
          scale: reduceMotion ? 1 : 0.99,
        }}
        animate={{
          opacity: 1,
          clipPath: 'circle(150% at 50% 22%)',
          scale: 1,
        }}
        exit={{
          opacity: 0,
          clipPath: reduceMotion ? 'inset(0)' : 'circle(0% at 92% 8%)',
          scale: reduceMotion ? 1 : 0.995,
        }}
        transition={{ duration: reduceMotion ? 0 : 0.48, ease: [0.22, 1, 0.36, 1] }}
      >
        <Suspense fallback={<div className="route-loading" role="status"><span>LOADING EXPERIENCE</span><i /></div>}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />
            <Route path="/journey" element={<JourneyPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  )
}

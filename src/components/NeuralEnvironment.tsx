import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'
import NeuralFallback from './NeuralFallback'
import { useTheme } from '../theme/useTheme'

const NeuralScene = lazy(() => import('./NeuralScene'))

class SceneErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error, _info: ErrorInfo) {
    console.error('The neural scene could not be rendered; showing the accessible SVG fallback.', error)
  }

  render() {
    return this.state.hasError ? <NeuralFallback /> : this.props.children
  }
}

export default function NeuralEnvironment() {
  const reduceMotion = useReducedMotion()
  const { theme } = useTheme()
  const [useFallback, setUseFallback] = useState(() =>
    window.matchMedia('(max-width: 760px)').matches,
  )
  const [isVisible, setIsVisible] = useState(true)
  const sceneRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const query = window.matchMedia('(max-width: 760px)')
    const update = () => setUseFallback(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!sceneRef.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      rootMargin: '80px',
    })
    observer.observe(sceneRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="neural-environment" ref={sceneRef} aria-hidden="true">
      {useFallback || reduceMotion
        ? <NeuralFallback />
        : (
          <SceneErrorBoundary>
            <Suspense fallback={<NeuralFallback />}>
              <NeuralScene theme={theme} active={isVisible} />
            </Suspense>
          </SceneErrorBoundary>
        )}
    </div>
  )
}

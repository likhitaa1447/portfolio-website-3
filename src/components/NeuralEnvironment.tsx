import { lazy, Suspense, useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

const NeuralScene = lazy(() => import('./NeuralScene'))

export default function NeuralEnvironment() {
  const reduceMotion = useReducedMotion()
  const [useFallback, setUseFallback] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(max-width: 760px)')
    const update = () => setUseFallback(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  if (useFallback || reduceMotion) {
    return <div className="neural-static" aria-hidden="true"><i /><i /><i /><span /></div>
  }

  return (
    <div className="neural-environment" aria-hidden="true">
      <Suspense fallback={<div className="neural-static"><i /><i /><i /><span /></div>}>
        <NeuralScene />
      </Suspense>
    </div>
  )
}

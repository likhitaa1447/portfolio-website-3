import { useRef, type PointerEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

export default function MagneticLink({
  to,
  className,
  children,
}: {
  to: string
  className: string
  children: ReactNode
}) {
  const linkRef = useRef<HTMLAnchorElement>(null)

  const move = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== 'mouse' || !linkRef.current) return
    const bounds = linkRef.current.getBoundingClientRect()
    const x = (event.clientX - bounds.left - bounds.width / 2) * 0.08
    const y = (event.clientY - bounds.top - bounds.height / 2) * 0.1
    linkRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }

  const reset = () => {
    if (linkRef.current) linkRef.current.style.transform = ''
  }

  return (
    <Link
      ref={linkRef}
      className={className}
      to={to}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {children}
    </Link>
  )
}

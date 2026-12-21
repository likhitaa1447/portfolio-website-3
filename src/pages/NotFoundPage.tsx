import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <section className="not-found-page" data-page-title="Page not found">
      <span className="eyebrow">404 / OFF THE MAP</span>
      <h1>This path<br /><span>hasn’t been built.</span></h1>
      <Link to="/"><ArrowLeft size={15} /> Return to the studio</Link>
    </section>
  )
}

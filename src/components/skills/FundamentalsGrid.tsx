import { useState } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { portfolio } from '../../data/portfolio'

const explanations = [
  'Breaking problems into data structures, algorithmic steps, and testable solutions.',
  'Working with database concepts and the structures behind storing and querying information.',
  'Python problem-solving practice, including the HackerRank silver badge.',
]

export default function FundamentalsGrid() {
  const [expanded, setExpanded] = useState<number | null>(null)

  return (
    <section className="lab-panel fundamentals-lab" aria-labelledby="fundamentals-title">
      <header className="lab-panel-heading">
        <div><span className="lab-index">04 / FOUNDATIONS</span><h2 id="fundamentals-title">Core fundamentals</h2></div>
        <span className="fundamentals-hint">SELECT A LAYER</span>
      </header>
      <div className="fundamentals-stack">
        {portfolio.skills[3].items.map((skill, index) => (
          <button
            type="button"
            className={`foundation-layer layer-${index + 1}${expanded === index ? ' is-expanded' : ''}`}
            key={skill}
            aria-expanded={expanded === index}
            onClick={() => setExpanded(expanded === index ? null : index)}
          >
            <span className="layer-index">0{index + 1}</span>
            <span className="layer-copy"><strong>{skill}</strong>{expanded === index && <small>{explanations[index]}</small>}</span>
            <ArrowDownRight size={17} />
          </button>
        ))}
      </div>
      <p className="fundamentals-caption">Build from the structure up.</p>
    </section>
  )
}

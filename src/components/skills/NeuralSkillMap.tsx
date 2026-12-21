import { useState } from 'react'
import { portfolio } from '../../data/portfolio'

const positions = [
  { x: 360, y: 48 },
  { x: 500, y: 112 },
  { x: 515, y: 260 },
  { x: 360, y: 328 },
  { x: 205, y: 260 },
  { x: 220, y: 112 },
]

export default function NeuralSkillMap() {
  const [active, setActive] = useState(0)
  const aiSkills = portfolio.skills[1].items

  return (
    <section className="lab-panel neural-lab" aria-labelledby="ai-lab-title">
      <header className="lab-panel-heading">
        <div><span className="lab-index">02 / MODEL SPACE</span><h2 id="ai-lab-title">AI & intelligent systems</h2></div>
        <span className="live-mark"><i /> CONSTELLATION</span>
      </header>
      <div className="neural-map">
        <svg viewBox="0 0 720 380" preserveAspectRatio="none" aria-hidden="true">
          {positions.map((point, index) => (
            <line
              key={`edge-${index}`}
              x1="360"
              y1="190"
              x2={point.x}
              y2={point.y}
              className={active === index ? 'neural-edge is-active' : 'neural-edge'}
            />
          ))}
          <path d="M220 112L500 112L515 260L205 260Z" className="neural-orbit-path" />
          <circle cx="360" cy="190" r="44" className="neural-core-ring" />
        </svg>
        <div className="neural-core" aria-hidden="true"><span>AI</span><i /></div>
        {aiSkills.map((skill, index) => {
          const point = positions[index]
          return (
            <button
              key={skill}
              type="button"
              className={`neural-node${active === index ? ' is-active' : ''}`}
              style={{ left: `${(point.x / 720) * 100}%`, top: `${(point.y / 380) * 100}%` }}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              <i />{skill}
            </button>
          )
        })}
      </div>
      <div className="neural-readout" aria-live="polite">
        <span className="readout-dot" />
        <span>SELECTED NODE</span>
        <strong>{aiSkills[active]}</strong>
        <span className="readout-caption">A point in a larger learning network.</span>
      </div>
    </section>
  )
}

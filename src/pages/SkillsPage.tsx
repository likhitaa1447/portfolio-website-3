import { ArrowUpRight, BrainCircuit } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading'
import CodeTypingLab from '../components/skills/CodeTypingLab'
import FundamentalsGrid from '../components/skills/FundamentalsGrid'
import NeuralSkillMap from '../components/skills/NeuralSkillMap'
import TerminalBoot from '../components/skills/TerminalBoot'

export default function SkillsPage() {
  return (
    <div className="skills-page" data-page-title="Skills Lab">
      <section className="skills-cover">
        <div className="skills-cover-radial" />
        <PageHeading
          eyebrow="02 / INTERACTIVE SKILLS LAB"
          title="A toolkit is"
          accent="a way of thinking."
          description="Four small experiments. Different tools, different ways to make an idea move."
          number="02"
        />
        <div className="skills-cover-index"><BrainCircuit size={17} /><span>LAB OPEN</span><i /><span>4 EXPERIMENTS</span></div>
      </section>
      <div className="skills-experiment-stack">
        <CodeTypingLab />
        <NeuralSkillMap />
        <TerminalBoot />
        <FundamentalsGrid />
      </div>
      <section className="skills-bridge">
        <p>Tools matter most when they help someone get somewhere.</p>
        <Link to="/projects">See them in practice <ArrowUpRight size={14} /></Link>
      </section>
    </div>
  )
}

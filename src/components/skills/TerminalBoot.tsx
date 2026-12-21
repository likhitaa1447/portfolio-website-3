import { useEffect, useState } from 'react'
import { RotateCw } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { portfolio } from '../../data/portfolio'

const bootLines = [
  { prefix: 'root', command: 'boot --profile likhitaa', result: 'starting workspace…' },
  { prefix: 'ok', command: 'connect mongodb firebase supabase', result: 'data tools ready' },
  { prefix: 'ok', command: 'load git github jupyter', result: 'dev environment ready' },
  { prefix: 'ok', command: 'open stitch', result: 'design exploration ready' },
]

export default function TerminalBoot() {
  const reduceMotion = useReducedMotion()
  const [visibleLines, setVisibleLines] = useState(reduceMotion ? bootLines.length : 0)
  const [bootId, setBootId] = useState(0)

  useEffect(() => {
    if (reduceMotion) return
    const timer = window.setInterval(() => {
      setVisibleLines((visible) => {
        if (visible >= bootLines.length) {
          window.clearInterval(timer)
          return visible
        }
        return visible + 1
      })
    }, 420)

    return () => window.clearInterval(timer)
  }, [reduceMotion, bootId])

  const displayedLines = reduceMotion ? bootLines.length : visibleLines
  const reboot = () => {
    setVisibleLines(0)
    setBootId((id) => id + 1)
  }

  return (
    <section className="lab-panel terminal-lab" aria-labelledby="tools-lab-title">
      <header className="lab-panel-heading">
        <div><span className="lab-index">03 / RUNTIME</span><h2 id="tools-lab-title">Tools & platforms</h2></div>
        <button className="terminal-reboot" type="button" onClick={reboot}><RotateCw size={13} /> REBOOT</button>
      </header>
      <div className="terminal-window" aria-live="polite">
        <div className="terminal-topbar"><span /><span /><span /><i>likhitaa@studio:~</i></div>
        <div className="terminal-log">
          {bootLines.slice(0, displayedLines).map((line, index) => (
            <div className="terminal-entry" key={line.command} style={{ animationDelay: `${index * 50}ms` }}>
              <p><span className="terminal-prompt">❯</span> {line.command}</p>
              <span className={line.prefix === 'ok' ? 'terminal-result is-ready' : 'terminal-result'}>{line.result}</span>
            </div>
          ))}
          {displayedLines < bootLines.length && <span className="terminal-cursor" aria-label="Boot sequence in progress" />}
          {displayedLines === bootLines.length && <p className="terminal-ready"><span>●</span> {portfolio.skills[2].items.length} tools in this workspace</p>}
        </div>
      </div>
      <div className="tool-ledger">{portfolio.skills[2].items.map((tool, index) => <span key={tool}><i>{String(index + 1).padStart(2, '0')}</i>{tool}</span>)}</div>
    </section>
  )
}

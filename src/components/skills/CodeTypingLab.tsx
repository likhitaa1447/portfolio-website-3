import { useEffect, useState } from 'react'
import { Play, RotateCw } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { portfolio } from '../../data/portfolio'

const snippet = `from ai import retrieve, reason

async def answer(question):
    context = await retrieve(question)
    return await reason(question, context)`

function colorize(code: string) {
  const tokens = code.split(/(\b(?:from|import|async|def|await|return)\b|["'][^"']*["']|[()[\].,:])/g)
  return tokens.map((token, index) => {
    let className = ''
    if (/^(from|import|async|def|await|return)$/.test(token)) className = 'syntax-keyword'
    else if (/^["']/.test(token)) className = 'syntax-string'
    else if (/^[()[\].,:]$/.test(token)) className = 'syntax-punctuation'
    return <span className={className} key={`${index}-${token}`}>{token}</span>
  })
}

export default function CodeTypingLab() {
  const reduceMotion = useReducedMotion()
  const [characters, setCharacters] = useState(0)
  const [runId, setRunId] = useState(0)

  useEffect(() => {
    if (reduceMotion) return

    let index = 0
    const timer = window.setInterval(() => {
      index += 1
      setCharacters(index)
      if (index >= snippet.length) window.clearInterval(timer)
    }, 22)

    return () => window.clearInterval(timer)
  }, [reduceMotion, runId])

  const visibleCharacters = reduceMotion ? snippet.length : characters
  const restart = () => {
    setCharacters(0)
    setRunId((id) => id + 1)
  }

  return (
    <section className="lab-panel code-lab" aria-labelledby="programming-lab-title">
      <header className="lab-panel-heading">
        <div><span className="lab-index">01 / INPUT</span><h2 id="programming-lab-title">Programming languages</h2></div>
        <span className="live-mark"><i /> EDITOR SESSION</span>
      </header>
      <div className="code-editor">
        <div className="editor-chrome"><span /><span /><span /><i>answer.py</i><button type="button" onClick={restart} aria-label="Run code typing animation"><RotateCw size={14} /></button></div>
        <div className="editor-body">
          <pre className="line-numbers" aria-hidden="true">{snippet.split('\n').map((_, index) => <span key={index}>{String(index + 1).padStart(2, '0')}</span>)}</pre>
          <pre className="code-content" aria-label={snippet}><code>{colorize(snippet.slice(0, visibleCharacters))}<i className="typing-caret" /></code></pre>
        </div>
        <div className="editor-status"><span><i /> PYTHON</span><span>{visibleCharacters >= snippet.length ? 'READY' : 'WRITING'}</span><span>UTF-8</span></div>
      </div>
      <div className="programming-footer">
        <p>Languages in the toolkit</p>
        <div className="language-pills">{portfolio.skills[0].items.map((language) => <span key={language}>{language}</span>)}</div>
        <button type="button" className="restart-link" onClick={restart}><Play size={13} /> Replay typing</button>
      </div>
    </section>
  )
}

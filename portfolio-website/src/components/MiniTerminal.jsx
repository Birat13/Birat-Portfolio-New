import { useState, useEffect } from 'react'
import './MiniTerminal.css'

const terminalData = [
  {
    title: 'quality — metrics',
    lines: [
      { text: '> Scanning quality gates...', type: 'cmd' },
      { text: 'Test Coverage    ████████░░  87%', type: 'pass' },
      { text: 'Code Quality     █████████░  94%', type: 'pass' },
      { text: 'Bug Density      ██████████  Low', type: 'pass' },
      { text: 'Performance      ███████░░░  72%', type: 'warn' },
      { text: 'Accessibility    █████████░  91%', type: 'pass' },
      { text: '', type: 'blank' },
      { text: '◆ Quality Score: A+', type: 'summary' },
    ],
  },
  {
    title: 'qa — workflow',
    lines: [
      { text: '> Initializing QA pipeline...', type: 'cmd' },
      { text: '① Requirements    ▸ Analyzed', type: 'pass' },
      { text: '② Test Planning   ▸ 48 cases written', type: 'pass' },
      { text: '③ Execution       ▸ Running...', type: 'warn' },
      { text: '④ Bug Reporting   ▸ 3 defects logged', type: 'fail' },
      { text: '⑤ Regression      ▸ Queued', type: 'cmd' },
      { text: '', type: 'blank' },
      { text: '◆ Sprint progress: 68% complete', type: 'summary' },
    ],
  },
]

export default function MiniTerminal({ variant = 0 }) {
  const [visibleLines, setVisibleLines] = useState([])
  const [index, setIndex] = useState(0)
  const data = terminalData[variant]

  useEffect(() => {
    if (index >= data.lines.length) {
      const timer = setTimeout(() => {
        setVisibleLines([])
        setIndex(0)
      }, 4000)
      return () => clearTimeout(timer)
    }

    const delay = data.lines[index].type === 'cmd' ? 700
      : data.lines[index].type === 'blank' ? 250
      : data.lines[index].type === 'summary' ? 500
      : 350 + Math.random() * 200

    const timer = setTimeout(() => {
      setVisibleLines(prev => [...prev, data.lines[index]])
      setIndex(prev => prev + 1)
    }, delay)

    return () => clearTimeout(timer)
  }, [index, data.lines])

  return (
    <div className="mini-terminal">
      <div className="mini-terminal-bar">
        <span className="mini-dot r"></span>
        <span className="mini-dot y"></span>
        <span className="mini-dot g"></span>
        <span className="mini-terminal-title">{data.title}</span>
      </div>
      <div className="mini-terminal-body">
        {visibleLines.map((line, i) => (
          <div key={i} className={`mt-line ${line.type}`}>
            {line.text || '\u00A0'}
          </div>
        ))}
        {index < data.lines.length && <span className="mt-cursor">▌</span>}
      </div>
    </div>
  )
}

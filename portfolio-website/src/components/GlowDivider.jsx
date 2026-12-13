import './GlowDivider.css'

export default function GlowDivider({ text }) {
  return (
    <div className="glow-divider">
      <div className="glow-line left"></div>
      {text && <span className="glow-text">{text}</span>}
      <div className="glow-line right"></div>
    </div>
  )
}

import './Marquee.css'

const items = [
  '🧪 Playwright', '🐛 Bug Hunting', '⚡ JMeter', '🌐 BrowserStack',
  '📋 JIRA', '🔄 Regression', '✅ Test Cases', '🔗 API Testing',
  '🏃 Agile', '📊 Postman', '🖥 E2E Testing', '⚙ CI/CD',
  '🛡 Security Testing', '📱 Mobile QA', '🎭 Playwright', '🔍 Code Review',
]

export default function Marquee() {
  return (
    <div className="marquee-strip">
      <div className="marquee-track">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="marquee-item">{item}</span>
        ))}
      </div>
    </div>
  )
}

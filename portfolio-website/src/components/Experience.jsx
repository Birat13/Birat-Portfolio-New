import './Experience.css'
import { useInView } from '../hooks/useInView'
import MiniTerminal from './MiniTerminal'

export default function Experience() {
  const { ref, inView } = useInView()

  const experiences = [
    {
      company: 'Yirifi.ai',
      position: 'QA Engineer',
      period: 'Feb 2025 - Present',
      icon: '🚀',
      responsibilities: [
        'Designed and executed detailed test cases based on functional requirements and edge scenarios to ensure full test coverage',
        'Performed daily end-to-end (E2E) testing to validate full system functionality and user workflows',
        'Conducted load testing using Apache JMeter to assess system behavior under stress and optimize performance',
        'Automated regression and functional tests using Playwright with Codegen, improving test efficiency and reducing manual effort',
        'Executed cross-browser UI testing using BrowserStack to ensure consistent user experience across different platforms and devices',
        'Actively tracked, documented, and prioritized bugs using JIRA, collaborating with development teams to resolve issues quickly'
      ]
    },
    {
      company: 'WIEXO Inc.',
      position: 'Intern & Junior QA Engineer',
      period: 'Aug 2023 - Jan 2025',
      icon: '📚',
      responsibilities: [
        'Developed and executed test cases to identify bugs and ensure optimal performance',
        'Conducted thorough regression and functional testing to maintain software standards',
        'Collaborated closely with the development and product teams to understand requirements and resolve issues promptly',
        'Documented detailed reports on test results, issues, and improvements',
        'Utilized bug tracking systems (JIRA) to manage and prioritize defects across sprints'
      ]
    }
  ]

  return (
    <section className={`experience ${inView ? 'in-view' : ''}`} id="experience" ref={ref}>
      <div className="experience-container">
        <div className="section-header">
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle experience-subtitle">EXPERIENCE</p>
        </div>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker">
                <span className="marker-icon">{exp.icon}</span>
              </div>

              <div className={`timeline-terminal ${index % 2 === 0 ? 'right' : 'left'}`}>
                <MiniTerminal variant={index} />
              </div>

              <div className="timeline-content">
                <div className="content-header">
                  <div className="company-badge">
                    <span className="company-icon">🏢</span>
                    {exp.company}
                  </div>
                  <span className="period-badge">{exp.period}</span>
                </div>
                <h3>{exp.position}</h3>
                <ul className="responsibilities">
                  {exp.responsibilities.map((resp, i) => (
                    <li key={i}>{resp}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

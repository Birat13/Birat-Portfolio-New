import './Skills.css'
import { useInView } from '../hooks/useInView'

export default function Skills() {
  const { ref, inView } = useInView()

  const skills = {
    testing: ['Manual Testing', 'Automation Testing', 'Playwright', 'BrowserStack', 'API Testing', 'Test Case Design', 'Functional Testing', 'Regression Testing', 'Smoke Testing', 'End-to-End Testing', 'Load Testing', 'Postman', 'Cross-browser Testing', 'Mobile Testing'],
    development: ['HTML & CSS', 'JavaScript', 'React.js', 'Node.js', 'MongoDB', 'MERN Stack', 'REST APIs', 'Swagger', 'Git & GitHub', 'Web Development', 'Full-stack Development'],
    soft: ['Communication', 'Teamwork', 'Problem Solving', 'Leadership', 'Critical Thinking', 'Attention to Detail', 'Time Management', 'Adaptability', 'Collaboration', 'Mentoring', 'Public Speaking']
  }

  const categories = [
    { key: 'testing', title: 'Testing & QA', icon: '🧪', color: 'testing' },
    { key: 'development', title: 'Development', icon: '💻', color: 'development' },
    { key: 'soft', title: 'Soft Skills', icon: '🤝', color: 'soft' }
  ]

  return (
    <section className={`skills ${inView ? 'in-view' : ''}`} id="skills" ref={ref}>
      <div className="skills-container">
        <div className="section-header">
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle skills-subtitle">SKILLS</p>
        </div>

        <div className="skills-grid">
          {categories.map((category) => (
            <div key={category.key} className={`skill-category category-${category.color}`}>
              <div className="category-header">
                <span className="category-icon">{category.icon}</span>
                <h3>{category.title}</h3>
              </div>
              <div className="skill-tags">
                {skills[category.key].map((skill, index) => (
                  <span key={index} className={`skill-tag ${category.color === 'soft' ? 'soft-skill' : ''}`}>
                    <span className="skill-content">{skill}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

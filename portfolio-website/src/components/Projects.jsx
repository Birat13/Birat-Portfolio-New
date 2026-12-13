import { useState } from 'react'
import './Projects.css'
import { useInView } from '../hooks/useInView'

export default function Projects() {
  const { ref, inView } = useInView()
  const [activeId, setActiveId] = useState(null)

  const projects = [
    {
      id: 1,
      title: 'Stock Market Prediction using LSTM ML Model',
      description: 'Advanced machine learning project using Long Short-Term Memory (LSTM) neural networks to predict stock market trends with high accuracy.',
      technologies: ['Python', 'LSTM', 'TensorFlow', 'Machine Learning', 'Data Analysis'],
      highlight: '85%+ accuracy rate',
      icon: '📈',
      year: '2023'
    },
    {
      id: 2,
      title: 'Blockchain-Based Ride Sharing Platform',
      description: 'Decentralized ride-sharing application leveraging blockchain technology for trustless, transparent peer-to-peer transactions.',
      technologies: ['Blockchain', 'Solidity', 'Web3', 'Smart Contracts', 'Ethereum'],
      highlight: 'Decentralized dispute resolution',
      icon: '⛓',
      year: '2023'
    },
    {
      id: 3,
      title: 'E-Commerce Testing Automation Suite',
      description: 'Comprehensive automated testing framework for e-commerce platform using Playwright with end-to-end, regression, and API testing.',
      technologies: ['Playwright', 'JavaScript', 'CI/CD', 'API Testing', 'Postman'],
      highlight: '100+ test cases, 90% coverage',
      icon: '🧪',
      year: '2024'
    },
    {
      id: 4,
      title: 'QA Testing Dashboard & Analytics',
      description: 'Full-stack web application for monitoring test metrics, tracking bugs, and visualizing quality analytics with real-time updates.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Chart.js'],
      highlight: 'Real-time QA metrics',
      icon: '📊',
      year: '2024'
    }
  ]

  return (
    <section className={`projects ${inView ? 'in-view' : ''}`} id="projects" ref={ref}>
      <div className="projects-container">
        <div className="section-header">
          <p className="section-subtitle projects-subtitle">PROJECTS</p>
        </div>

        <div className="projects-list">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`project-row ${activeId === project.id ? 'expanded' : ''}`}
              onMouseEnter={() => setActiveId(project.id)}
              onMouseLeave={() => setActiveId(null)}
            >
              {/* Left: Number + Icon */}
              <div className="project-number">
                <span className="project-num">0{project.id}</span>
                <span className="project-icon">{project.icon}</span>
              </div>

              {/* Center: Content */}
              <div className="project-info">
                <div className="project-top-row">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-year">{project.year}</span>
                </div>
                <p className="project-desc">{project.description}</p>
                <div className="project-highlight">
                  <span className="highlight-dot"></span>
                  {project.highlight}
                </div>
              </div>

              {/* Right: Tech stack */}
              <div className="project-tech">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="tech-pill">{tech}</span>
                ))}
              </div>

              {/* Hover glow effect */}
              <div className="project-glow"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

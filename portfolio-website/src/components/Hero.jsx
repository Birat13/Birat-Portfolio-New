import './Hero.css'
import profileImage from '../assets/profile.jpg'

export default function Hero() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="hero">
      <div className="hero-bg-shape shape1"></div>
      <div className="hero-bg-shape shape2"></div>
      <div className="hero-bg-shape shape3"></div>

      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">QA Engineer & Software Tester</div>
          <h1 className="hero-title">Birat Parajuli</h1>
          <p className="hero-subtitle">3+ Years of Testing Excellence</p>

          <p className="hero-description">
            Specialized in manual, automation, and API testing with expertise in Playwright,
            BrowserStack, and comprehensive test coverage. Dedicated to delivering quality software
            through meticulous testing and continuous improvement.
          </p>

          <div className="hero-stats">
            <div className="stat-item">
              <h3>3+</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat-item">
              <h3>15+</h3>
              <p>Projects Tested</p>
            </div>
            <div className="stat-item">
              <h3>95%</h3>
              <p>Test Coverage</p>
            </div>
          </div>

          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => scrollToSection('contact')}>
              Get In Touch
            </button>
            <button className="btn btn-secondary" onClick={() => scrollToSection('projects')}>
              View My Work
            </button>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <img src={profileImage} alt="Birat Parajuli - QA Engineer" className="hero-image" />
        </div>
      </div>
    </section>
  )
}

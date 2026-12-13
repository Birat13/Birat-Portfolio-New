import './About.css'
import { useInView } from '../hooks/useInView'

export default function About() {
  const { ref, inView } = useInView()

  return (
    <section className={`about ${inView ? 'in-view' : ''}`} id="about" ref={ref}>
      <div className="about-container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">Passionate QA Engineer & Full-Stack Developer</p>
        </div>
        <div className="about-content">
          <p>
            I'm a detail-oriented and self-motivated QA Engineer with 3+ years of hands-on experience in manual,
            automation, and API testing. I specialize in designing comprehensive test cases, ensuring full test coverage,
            and maintaining the highest quality standards across all testing phases.
          </p>
          <p>
            Currently working as a QA Engineer at Yirifi.ai, I previously served as an Intern and Junior QA Engineer at
            WIEXO Inc. My expertise spans end-to-end testing, regression testing, functional testing, and load testing
            using industry-standard tools.
          </p>
          <p>
            Beyond QA, I have a strong foundation in full-stack development through my MERN certification and a degree
            in Computer Engineering. I'm passionate about blockchain technology and web application development, and I'm
            committed to delivering exceptional results through meticulous attention to detail and continuous learning.
          </p>
        </div>
      </div>
    </section>
  )
}

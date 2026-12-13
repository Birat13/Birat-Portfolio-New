import './Footer.css'
import { useInView } from '../hooks/useInView'

const GmailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24">
    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 010 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" fill="#EA4335"/>
  </svg>
)

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="#0A66C2">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const GitHubIcon = ({ dark }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill={dark ? '#ffffff' : '#181717'}>
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
)

const TwitterIcon = ({ dark }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill={dark ? '#ffffff' : '#000000'}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)

export default function Footer({ theme }) {
  const currentYear = new Date().getFullYear()
  const { ref, inView } = useInView()
  const isDark = theme === 'dark'

  const socialLinks = [
    { label: 'Email', icon: <GmailIcon />, url: 'mailto:biratparajuli43@gmail.com' },
    { label: 'LinkedIn', icon: <LinkedInIcon />, url: 'https://linkedin.com/in/biratparajuli' },
    { label: 'GitHub', icon: <GitHubIcon dark={isDark} />, url: 'https://github.com/biratparajuli' },
    { label: 'Twitter', icon: <TwitterIcon dark={isDark} />, url: 'https://twitter.com/biratparajuli' }
  ]

  const quickLinks = [
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Experience', id: 'experience' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' }
  ]

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className={`footer ${inView ? 'in-view' : ''}`} ref={ref}>
      {/* Animated top border */}
      <div className="footer-glow-line"></div>

      <div className="footer-container">
        {/* Top section - 3 columns */}
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-col">
            <h3 className="footer-logo">Birat <span>(QA HUB)</span></h3>
            <p className="footer-tagline">Quality Assurance Excellence</p>
            <p className="footer-bio">
              Dedicated to delivering bug-free, reliable software through meticulous testing and automation.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Quick Links</h4>
            <nav className="footer-nav">
              {quickLinks.map((link) => (
                <button key={link.id} onClick={() => scrollToSection(link.id)} className="footer-nav-link">
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Connect */}
          <div className="footer-col">
            <h4 className="footer-col-title">Connect</h4>
            <div className="social-grid">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={link.label}
                  className="social-card"
                >
                  <span className="social-card-icon">{link.icon}</span>

                  <span className="social-card-label">{link.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-line"></div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>&copy; {currentYear} Birat Parajuli. All rights reserved.</p>
          <p className="made-with">
            Made with <span className="heart">❤</span> by a QA Enthusiast
          </p>
        </div>
      </div>
    </footer>
  )
}

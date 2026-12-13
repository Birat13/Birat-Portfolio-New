import { useState, useEffect } from 'react'
import './App.css'
import StarField from './components/StarField'
import LightField from './components/LightField'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import GlowDivider from './components/GlowDivider'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  }

  return (
    <div className="App">
      {theme === 'dark' ? <StarField /> : <LightField />}
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <Marquee />
      <About />
      <GlowDivider text="what i know" />
      <Skills />
      <GlowDivider text="where i worked" />
      <Experience />
      <GlowDivider text="what i built" />
      <Projects />
      <GlowDivider text="say hello" />
      <Contact />
      <Footer theme={theme} />
    </div>
  )
}

export default App

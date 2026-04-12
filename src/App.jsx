import Navbar from './components/Navbar/Navbar.jsx'
import Hero from './components/Hero/Hero.jsx'
import Statement from './components/Statement/Statement.jsx'
import About from './components/About/About.jsx'
import Skills from './components/Skills/Skills.jsx'
import Projects from './components/Projects/Projects.jsx'
import Experience from './components/Experience/Experience.jsx'
import Contact from './components/Contact/Contact.jsx'
import AnimatedSection from './components/AnimatedSection.jsx'

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Statement />
      <AnimatedSection><About /></AnimatedSection>
      <AnimatedSection><Skills /></AnimatedSection>
      <AnimatedSection><Projects /></AnimatedSection>
      <AnimatedSection><Experience /></AnimatedSection>
      <Contact />
      <footer style={{
        textAlign: 'center',
        padding: '2rem',
        borderTop: '1px solid rgba(167,139,250,0.06)',
        color: '#444',
        fontSize: '0.75rem',
        letterSpacing: '2px',
        background: '#06060f'
      }}>
        © 2026 Aditi Shastry — Built with React
      </footer>
    </div>
  )
}

export default App

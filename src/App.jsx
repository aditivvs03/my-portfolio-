import Navbar from './components/Navbar/Navbar.jsx'
import Hero from './components/Hero/Hero.jsx'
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
      <AnimatedSection><About /></AnimatedSection>
      <AnimatedSection><Skills /></AnimatedSection>
      <AnimatedSection><Projects /></AnimatedSection>
      <AnimatedSection><Experience /></AnimatedSection>
      <AnimatedSection><Contact /></AnimatedSection>
      <footer style={{
        textAlign: 'center',
        padding: '2rem',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        color: '#888',
        fontSize: '0.8rem',
        letterSpacing: '1px',
        background: '#0a0a0a'
      }}>
        © 2026 Aditi Shastry — Built with React
      </footer>
    </div>
  )
}

export default App
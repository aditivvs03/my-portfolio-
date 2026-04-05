import './Hero.css'
import { motion } from 'framer-motion'

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <motion.p className="hero-greeting"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}>
          Hi, I'm
        </motion.p>
        <motion.h1 className="hero-name"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}>
          Aditi Shastry
        </motion.h1>
        <motion.h2 className="hero-title"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}>
          Full Stack Developer &nbsp;/&nbsp; Data Analyst &nbsp;/&nbsp; Cyber Security
        </motion.h2>
        <motion.p className="hero-desc"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}>
          6th semester Information Science student at BIET, Davangere — building everything from full stack web apps to AI-powered cyber threat detection systems.
        </motion.p>
        <motion.div className="hero-btns"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}>
          <a href="#projects" className="btn-primary">View My Work</a>
          <a href="#contact" className="btn-secondary">Get In Touch</a>
        </motion.div>
      </div>
      <div className="hero-glow"></div>
    </section>
  )
}

export default Hero
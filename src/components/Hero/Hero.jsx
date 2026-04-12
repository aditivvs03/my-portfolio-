import './Hero.css'
import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'

function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animFrame
    let particles = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    class Particle {
      constructor() { this.reset() }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 1.5 + 0.3
        this.speedX = (Math.random() - 0.5) * 0.4
        this.speedY = (Math.random() - 0.5) * 0.4
        this.opacity = Math.random() * 0.5 + 0.1
        this.color = Math.random() > 0.6 ? '#a78bfa' : '#6ee7f7'
      }
      update() {
        this.x += this.speedX
        this.y += this.speedY
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset()
      }
      draw() {
        ctx.save()
        ctx.globalAlpha = this.opacity
        ctx.fillStyle = this.color
        ctx.shadowBlur = 6
        ctx.shadowColor = this.color
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
    }

    for (let i = 0; i < 120; i++) particles.push(new Particle())

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => { p.update(); p.draw() })
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 100) {
            ctx.save()
            ctx.globalAlpha = (1 - dist / 100) * 0.08
            ctx.strokeStyle = '#a78bfa'
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
            ctx.restore()
          }
        }
      }
      animFrame = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animFrame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="hero-particles" />
}

const nameLetters = "Aditi Shastry".split("")

function Hero() {
  return (
    <section className="hero" id="hero">
      <ParticleCanvas />
      <div className="hero-gradient-mesh" />

      <div className="hero-content">
        <motion.p className="hero-eyebrow"
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}>
          <span className="eyebrow-line" />
          Developer · Analyst · Builder
        </motion.p>

        <h1 className="hero-name">
          {nameLetters.map((char, i) => (
            <motion.span key={i}
              className={char === ' ' ? 'name-space' : 'name-char'}
              initial={{ opacity: 0, y: 60, rotateX: -90 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.04, ease: [0.215, 0.61, 0.355, 1] }}>
              {char}
            </motion.span>
          ))}
        </h1>

        <motion.div className="hero-role-line"
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }} />

        <motion.p className="hero-subtitle"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.4 }}>
          Full Stack Developer &nbsp;·&nbsp; Data Analyst &nbsp;·&nbsp; Cyber Security Enthusiast
        </motion.p>

        <motion.p className="hero-desc-text"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.6 }}>
          6th semester ISE student at BIET, Davangere — building full stack apps,
          AI-powered systems, and data-driven dashboards.
        </motion.p>

        <motion.div className="hero-btns"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.8 }}>
          <a href="#projects" className="btn-primary">View My Work</a>
          <a href="#contact" className="btn-ghost">Get In Touch</a>
        </motion.div>

        <motion.div className="hero-stats"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.2 }}>
          <div className="stat"><span className="stat-num">9.08</span><span className="stat-label">CGPA</span></div>
          <div className="stat-divider" />
          <div className="stat"><span className="stat-num">2+</span><span className="stat-label">Internships</span></div>
          <div className="stat-divider" />
          <div className="stat"><span className="stat-num">5+</span><span className="stat-label">Projects</span></div>
        </motion.div>
      </div>

      <motion.div className="hero-scroll-hint"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}>
        <div className="scroll-line" />
        <span>scroll</span>
      </motion.div>
    </section>
  )
}

export default Hero
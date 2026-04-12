import './Hero.css'
import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'

// ── CURSOR RIPPLE ──────────────────────────────────────────────
function CursorRipple() {
  useEffect(() => {
    const createRipple = (e) => {
      const ripple = document.createElement("div");
      ripple.className = "cursor-ripple";
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 900);
    };
    window.addEventListener("mousemove", createRipple);
    return () => window.removeEventListener("mousemove", createRipple);
  }, []);
  return null;
}

// ── PARTICLE CANVAS ────────────────────────────────────────────
function ParticleCanvas() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animFrame
    let particles = []
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    resize()
    window.addEventListener('resize', resize)
    class Particle {
      constructor() { this.reset() }
      reset() {
        this.x = Math.random() * canvas.width; this.y = Math.random() * canvas.height
        this.size = Math.random() * 1.5 + 0.3
        this.speedX = (Math.random() - 0.5) * 0.4; this.speedY = (Math.random() - 0.5) * 0.4
        this.opacity = Math.random() * 0.5 + 0.1
        this.color = Math.random() > 0.6 ? '#a78bfa' : '#6ee7f7'
      }
      update() {
        this.x += this.speedX; this.y += this.speedY
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset()
      }
      draw() {
        ctx.save(); ctx.globalAlpha = this.opacity; ctx.fillStyle = this.color
        ctx.shadowBlur = 6; ctx.shadowColor = this.color
        ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill(); ctx.restore()
      }
    }
    for (let i = 0; i < 120; i++) particles.push(new Particle())
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => { p.update(); p.draw() })
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx*dx + dy*dy)
          if (dist < 100) {
            ctx.save(); ctx.globalAlpha = (1 - dist/100)*0.08; ctx.strokeStyle = '#a78bfa'
            ctx.lineWidth = 0.5; ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke(); ctx.restore()
          }
        }
      }
      animFrame = requestAnimationFrame(animate)
    }
    animate()
    return () => { cancelAnimationFrame(animFrame); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={canvasRef} className="hero-particles" />
}

// ── AVATAR DOLL ────────────────────────────────────────────────
function AvatarDoll() {
  return (
    <div className="hero-doll-wrap">
      <div className="doll-glow-ring" />
      <div className="doll">
        <svg width="220" height="420" viewBox="0 0 220 420" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* glow defs */}
          <defs>
            <radialGradient id="skinGrad" cx="50%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#f5c6a0"/>
              <stop offset="100%" stopColor="#e8a87c"/>
            </radialGradient>
            <radialGradient id="hairGrad" cx="50%" cy="30%" r="60%">
              <stop offset="0%" stopColor="#3d2314"/>
              <stop offset="100%" stopColor="#1a0e08"/>
            </radialGradient>
            <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a78bfa"/>
              <stop offset="50%" stopColor="#7c3aed"/>
              <stop offset="100%" stopColor="#5b21b6"/>
            </linearGradient>
            <linearGradient id="legGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e1b4b"/>
              <stop offset="100%" stopColor="#0f0c2e"/>
            </linearGradient>
            <linearGradient id="shoeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c4b5fd"/>
              <stop offset="100%" stopColor="#a78bfa"/>
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          {/* ── Hair back ── */}
          <ellipse cx="110" cy="78" rx="40" ry="48" fill="url(#hairGrad)"/>
          {/* long hair strands */}
          <path d="M72 95 Q60 160 65 220" stroke="#1a0e08" strokeWidth="14" strokeLinecap="round" fill="none"/>
          <path d="M148 95 Q160 160 155 220" stroke="#1a0e08" strokeWidth="14" strokeLinecap="round" fill="none"/>
          <path d="M68 110 Q55 175 60 240" stroke="#261308" strokeWidth="10" strokeLinecap="round" fill="none"/>
          <path d="M152 110 Q165 175 160 240" stroke="#261308" strokeWidth="10" strokeLinecap="round" fill="none"/>

          {/* ── Neck ── */}
          <rect x="100" y="112" width="20" height="22" rx="6" fill="url(#skinGrad)"/>

          {/* ── Body / top ── */}
          <path d="M70 130 Q110 122 150 130 L158 230 Q110 238 62 230 Z" fill="url(#bodyGrad)" filter="url(#glow)"/>
          {/* collar */}
          <path d="M95 130 Q110 145 125 130" stroke="rgba(255,255,255,0.3)" strokeWidth="2" fill="none"/>
          {/* subtle fabric lines */}
          <path d="M80 155 Q110 150 140 155" stroke="rgba(255,255,255,0.08)" strokeWidth="1" fill="none"/>
          <path d="M78 175 Q110 170 142 175" stroke="rgba(255,255,255,0.08)" strokeWidth="1" fill="none"/>

          {/* ── Left arm ── */}
          <path d="M70 135 Q45 165 42 210" stroke="url(#bodyGrad)" strokeWidth="20" strokeLinecap="round" fill="none"/>
          {/* left hand */}
          <ellipse cx="41" cy="218" rx="10" ry="12" fill="url(#skinGrad)"/>

          {/* ── Right arm ── */}
          <path d="M150 135 Q175 165 178 210" stroke="url(#bodyGrad)" strokeWidth="20" strokeLinecap="round" fill="none"/>
          {/* right hand */}
          <ellipse cx="179" cy="218" rx="10" ry="12" fill="url(#skinGrad)"/>

          {/* ── Skirt ── */}
          <path d="M62 228 Q110 220 158 228 L168 320 Q110 332 52 320 Z" fill="#6d28d9" opacity="0.9"/>
          <path d="M62 228 Q110 220 158 228 L163 270 Q110 278 57 270 Z" fill="#7c3aed"/>
          {/* skirt shine */}
          <path d="M75 232 Q110 226 145 232 L148 258 Q110 264 72 258 Z" fill="rgba(255,255,255,0.06)"/>

          {/* ── Left leg ── */}
          <rect x="82" y="318" width="22" height="68" rx="10" fill="url(#legGrad)"/>
          {/* left shoe */}
          <ellipse cx="93" cy="388" rx="18" ry="10" fill="url(#shoeGrad)" filter="url(#glow)"/>
          <ellipse cx="98" cy="385" rx="12" ry="7" fill="#c4b5fd"/>

          {/* ── Right leg ── */}
          <rect x="116" y="318" width="22" height="68" rx="10" fill="url(#legGrad)"/>
          {/* right shoe */}
          <ellipse cx="127" cy="388" rx="18" ry="10" fill="url(#shoeGrad)" filter="url(#glow)"/>
          <ellipse cx="132" cy="385" rx="12" ry="7" fill="#c4b5fd"/>

          {/* ── Face ── */}
          <ellipse cx="110" cy="82" rx="32" ry="35" fill="url(#skinGrad)"/>

          {/* ── Eyes ── */}
          <ellipse cx="98" cy="80" rx="7" ry="8" fill="white"/>
          <ellipse cx="98" cy="81" rx="4.5" ry="5.5" fill="#2d1a0e"/>
          <ellipse cx="99.5" cy="80" rx="2" ry="2.5" fill="#0a0a1a"/>
          <ellipse cx="100.5" cy="78.5" rx="1" ry="1" fill="white"/>
          <path d="M91 75 Q94 72 98 74" stroke="#1a0e08" strokeWidth="1.5" fill="none" strokeLinecap="round"/>

          <ellipse cx="122" cy="80" rx="7" ry="8" fill="white"/>
          <ellipse cx="122" cy="81" rx="4.5" ry="5.5" fill="#2d1a0e"/>
          <ellipse cx="123.5" cy="80" rx="2" ry="2.5" fill="#0a0a1a"/>
          <ellipse cx="124.5" cy="78.5" rx="1" ry="1" fill="white"/>
          <path d="M115 75 Q118 72 122 74" stroke="#1a0e08" strokeWidth="1.5" fill="none" strokeLinecap="round"/>

          {/* ── Eyebrows ── */}
          <path d="M90 70 Q97 67 104 70" stroke="#3d2314" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          <path d="M116 70 Q123 67 130 70" stroke="#3d2314" strokeWidth="2.5" fill="none" strokeLinecap="round"/>

          {/* ── Nose ── */}
          <path d="M108 88 Q110 93 112 88" stroke="#c8906a" strokeWidth="1.5" fill="none" strokeLinecap="round"/>

          {/* ── Mouth ── */}
          <path d="M103 97 Q110 103 117 97" stroke="#c06060" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <path d="M105 97 Q110 100 115 97" fill="#e07070" opacity="0.5"/>

          {/* ── Blush ── */}
          <ellipse cx="92" cy="91" rx="7" ry="4" fill="#f4a0a0" opacity="0.35"/>
          <ellipse cx="128" cy="91" rx="7" ry="4" fill="#f4a0a0" opacity="0.35"/>

          {/* ── Hair front ── */}
          <ellipse cx="110" cy="58" rx="38" ry="30" fill="url(#hairGrad)"/>
          <path d="M72 68 Q78 48 94 52 Q88 65 82 72" fill="#1a0e08"/>
          <path d="M148 68 Q142 48 126 52 Q132 65 138 72" fill="#1a0e08"/>
          <path d="M88 50 Q110 38 132 50 Q120 55 110 54 Q100 55 88 50" fill="#261308"/>

          {/* ── Hair accessory: small star clip ── */}
          <path d="M130 55 L132 50 L134 55 L139 55 L135 58 L137 63 L132 60 L127 63 L129 58 L125 55 Z"
            fill="#c4b5fd" filter="url(#glow)" opacity="0.9"/>

          {/* laptop in left hand */}
          <rect x="28" y="200" width="28" height="20" rx="3" fill="#12121f" stroke="rgba(167,139,250,0.4)" strokeWidth="1"/>
          <rect x="30" y="202" width="24" height="14" rx="2" fill="#1e1b4b"/>
          <rect x="32" y="204" width="14" height="1.5" rx="1" fill="rgba(167,139,250,0.6)"/>
          <rect x="32" y="207" width="10" height="1.5" rx="1" fill="rgba(110,231,247,0.5)"/>
          <rect x="32" y="210" width="12" height="1.5" rx="1" fill="rgba(167,139,250,0.4)"/>
        </svg>
      </div>
    </div>
  )
}

// ── NAME LETTERS ───────────────────────────────────────────────
const nameLetters = "Aditi Shastry".split("")

// ── HERO ───────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="hero" id="hero">

      {/* 💧 Cursor water ripple effect */}
      <CursorRipple />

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

      {/* 🧍 Avatar with floating animation */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1, ease: [0.215, 0.61, 0.355, 1] }}>
        <motion.div
          animate={{ y: [0, -18, 0], rotate: [0, 1, -1, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
          <AvatarDoll />
        </motion.div>
      </motion.div>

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
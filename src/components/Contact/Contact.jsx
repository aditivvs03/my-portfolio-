import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import './Contact.css'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section className="contact" id="contact" ref={ref}>
      <div className="contact-bg-glow" />

      <div className="contact-container">
        <motion.p className="section-tag"
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}>
          // get in touch
        </motion.p>

        <div className="contact-headline-wrap">
          {["LET'S", "CONNECT"].map((word, i) => (
            <motion.div
              key={word}
              className="contact-headline"
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.15, ease: [0.215, 0.61, 0.355, 1] }}
            >
              {word}
            </motion.div>
          ))}
        </div>

        <motion.p className="contact-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}>
          Open to full-time roles, internships, and collaborations.
        </motion.p>

        <motion.div className="contact-links"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.8 }}>

          <a href="mailto:aditishastry672@gmail.com" className="contact-item">
            <span className="contact-icon">✉</span>
            <div className="contact-info">
              <span className="contact-label">Email</span>
              <span className="contact-value">aditishastry672@gmail.com</span>
            </div>
            <span className="contact-arrow">↗</span>
          </a>

          <a href="https://linkedin.com/in/aditi-shastry-66a831326" target="_blank" rel="noreferrer" className="contact-item">
            <span className="contact-icon">in</span>
            <div className="contact-info">
              <span className="contact-label">LinkedIn</span>
              <span className="contact-value">aditi-shastry</span>
            </div>
            <span className="contact-arrow">↗</span>
          </a>

          <a href="https://github.com/aditivvs03" target="_blank" rel="noreferrer" className="contact-item">
            <span className="contact-icon">⌥</span>
            <div className="contact-info">
              <span className="contact-label">GitHub</span>
              <span className="contact-value">aditivvs03</span>
            </div>
            <span className="contact-arrow">↗</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

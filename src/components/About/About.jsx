import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import './About.css'

const achievements = [
  { num: "01", title: "Dual Internships", detail: "Full Stack @ Prodigy InfoTech · Data Science @ Future Interns", year: "2026" },
  { num: "02", title: "AI Cyber Threat Detection", detail: "Final year project — ensemble ML (RF + XGBoost) + Gemini AI Chrome extension", year: "2026" },
  { num: "03", title: "9.04 CGPA", detail: "B.E. Information Science & Engineering — BIET, Davangere (VTU)", year: "2023–2027F" },
  { num: "04", title: "NASSCOM GenAI Hackathon", detail: "EchoVerse — AI audiobook tool using Streamlit, pdfplumber, gTTS", year: "2026" },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section className="about" id="about" ref={ref}>
      <div className="about-container">
        <div className="about-top">
          <motion.p className="section-tag"
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>
            // about me
          </motion.p>
          <motion.h2 className="section-title"
            initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}>
            Who I Am
          </motion.h2>
          <motion.p className="about-intro"
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}>
            7th semester ISE student at BIET, Davangere — building real products across full stack development,
            data analytics, and AI-powered cybersecurity. I learn by building.
          </motion.p>
        </div>

        <div className="achievements-list">
          {achievements.map((a, i) => (
            <motion.div
              key={i}
              className="achievement-row"
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
            >
              <span className="ach-num">{a.num}</span>
              <div className="ach-content">
                <h3 className="ach-title">{a.title}</h3>
                <p className="ach-detail">{a.detail}</p>
              </div>
              <span className="ach-year">{a.year}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

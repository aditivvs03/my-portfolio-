import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import './Skills.css'

const skillGroups = [
  {
    category: "Frontend",
    skills: ["React", "JavaScript", "HTML/CSS", "Vite", "Framer Motion"]
  },
  {
    category: "Backend",
    skills: ["FastAPI", "Node.js", "Express", "WebSockets", "REST APIs"]
  },
  {
    category: "Data & AI",
    skills: ["Python", "Pandas", "Scikit-learn", "Power BI", "SHAP", "XGBoost"]
  },
  {
    category: "Tools & Infra",
    skills: ["Git", "GitHub", "Docker", "Render", "Vercel", "MongoDB"]
  }
]

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section className="skills" id="skills" ref={ref}>
      <div className="skills-container">
        <motion.p className="section-tag"
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>
          // what I work with
        </motion.p>
        <motion.h2 className="section-title"
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}>
          Skills
        </motion.h2>

        <div className="skills-grid">
          {skillGroups.map((group, gi) => (
            <motion.div key={gi} className="skill-group"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + gi * 0.1 }}>
              <h3 className="skill-category">{group.category}</h3>
              <div className="skill-pills">
                {group.skills.map((s, si) => (
                  <motion.span key={si} className="skill-pill"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.3 + gi * 0.1 + si * 0.04 }}>
                    {s}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

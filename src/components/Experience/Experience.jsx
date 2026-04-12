import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import './Experience.css'

const experiences = [
  {
    role: "Full Stack Web Development Intern",
    company: "Prodigy InfoTech",
    duration: "Jan 2026 – Mar 2026",
    desc: "Built 4 full stack projects including Nexus Chat (React/FastAPI/WebSockets) and Vibe (social media platform with React/Node.js/MongoDB).",
    tags: ["React", "FastAPI", "Node.js", "MongoDB", "WebSockets"]
  },
  {
    role: "Data Science & Analytics Intern",
    company: "Future Interns",
    duration: "Jan 2026 – Mar 2026",
    desc: "Delivered 3 analytics projects — Power BI sales dashboard, customer churn analysis in Python, and marketing funnel analysis in Excel.",
    tags: ["Power BI", "Python", "Pandas", "Excel"]
  },
  {
    role: "Data Analytics Job Simulation",
    company: "Deloitte × Forage",
    duration: "Feb 2026",
    desc: "Completed virtual simulation on real business datasets — built dashboards and delivered data-driven insights.",
    tags: ["Data Analytics", "Dashboards", "Excel"]
  }
]

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section className="experience" id="experience" ref={ref}>
      <div className="experience-container">
        <motion.p className="section-tag"
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>
          // where I've worked
        </motion.p>
        <motion.h2 className="section-title"
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}>
          My Journey
        </motion.h2>

        <div className="timeline">
          {experiences.map((exp, i) => (
            <motion.div key={i} className="timeline-item"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}>
              <span className="timeline-duration">{exp.duration}</span>
              <h3 className="exp-role">{exp.role}</h3>
              <p className="exp-company">{exp.company}</p>
              <p className="exp-desc">{exp.desc}</p>
              <div className="exp-tags">
                {exp.tags.map(tag => <span className="exp-tag" key={tag}>{tag}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

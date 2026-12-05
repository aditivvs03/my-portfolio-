import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import './Projects.css'

const projects = [
  {
    num: "01",
    title: "AI Cyber Threat Detection",
    desc: "Chrome extension that checks URLs on hover using a calibrated Random Forest + XGBoost ensemble, with Gemini AI as a second reasoning layer. FastAPI backend, React dashboard, real-time email alerts. ~95.7% accuracy on 651K URLs.",
    tags: ["Python", "ML", "FastAPI", "React","Gemini", "Docker"],
    type: "Final Year Project",
    github: "https://github.com/aditivvs03/cybershield"
  },
  {
    num: "02",
    title: "Nexus Chat",
    desc: "Real-time chat application with React + FastAPI + WebSockets. Live messaging, user rooms, and clean modern UI. Built during Prodigy InfoTech internship.",
    tags: ["React", "FastAPI", "WebSockets", "Python"],
    type: "Prodigy InfoTech",
    github: "https://github.com/aditivvs03"
  },
  {
    num: "03",
    title: "Vibe",
    desc: "Full stack social media platform — post creation, auth, likes & follows. Built with React, Node.js and MongoDB.",
    tags: ["React", "Node.js", "MongoDB", "Express"],
    type: "Prodigy InfoTech",
    github: "https://github.com/aditivvs03"
  },
  {
    num: "04",
    title: "Personalised Story Generator",
    desc: "AI-powered story generator using GPT-Neo-125M and Streamlit. Input a prompt, get a unique AI-generated story. Deployed on Hugging Face Spaces.",
    tags: ["Python", "GPT-Neo", "Streamlit", "Hugging Face"],
    type: "Personal Project",
    github: "https://github.com/aditivvs03/personalised-story-generator"
  },
  {
    num: "05",
    title: "Sales Performance Dashboard",
    desc: "Interactive Power BI dashboard analyzing business sales with KPIs, trend analysis and regional breakdowns.",
    tags: ["Power BI", "Data Analytics", "Excel"],
    type: "Future Interns",
    github: "https://github.com/aditivvs03"
  }
]

function TiltCard({ project, index, inView }) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14
    setTilt({ x, y })
  }

  return (
    <motion.div
      ref={cardRef}
      className={`project-card ${hovered ? 'hovered' : ''}`}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false) }}
      style={{ transform: `perspective(800px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)` }}
    >
      <div className="card-glow" />
      <div className="project-num">{project.num}</div>
      <div className="project-header">
        <span className="project-type">{project.type}</span>
        <a href={project.github} target="_blank" rel="noreferrer" className="project-link">↗</a>
      </div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.desc}</p>
      <div className="project-tags">
        {project.tags.map(tag => <span className="project-tag" key={tag}>{tag}</span>)}
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section className="projects" id="projects" ref={ref}>
      <div className="projects-container">
        <motion.p className="section-tag"
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>
          // what I've built
        </motion.p>
        <motion.h2 className="section-title"
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}>
          Projects
        </motion.h2>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <TiltCard key={i} project={p} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}

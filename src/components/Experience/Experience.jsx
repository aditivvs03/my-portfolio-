import './Experience.css'

const experiences = [
  {
    role: "Full Stack Web Development Intern",
    company: "Prodigy InfoTech",
    duration: "Jan 2026 – Mar 2026",
    desc: "Built 4 full stack projects including a real-time chat app (Nexus Chat) and a social media platform (Vibe) using React, FastAPI, Node.js, MongoDB and WebSockets.",
    tags: ["React", "FastAPI", "Node.js", "MongoDB", "WebSockets"]
  },
  {
    role: "Data Science & Analytics Intern",
    company: "Future Interns",
    duration: "Jan 2026 – Mar 2026",
    desc: "Completed 3 data analytics projects covering sales performance (Power BI), customer churn analysis (Python) and marketing funnel analysis (Excel).",
    tags: ["Power BI", "Python", "Excel", "Data Analytics"]
  },
  {
    role: "Data Analytics Job Simulation",
    company: "Deloitte × Forage",
    duration: "Feb 2026",
    desc: "Completed Deloitte's virtual data analytics simulation — worked on real business datasets, created dashboards and delivered data-driven insights.",
    tags: ["Data Analytics", "Dashboards", "Excel"]
  }
]

function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="experience-container">
        <p className="section-tag">// where I've worked</p>
        <h2 className="section-title">Experience</h2>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div className="timeline-item" key={index}>
              <div className="timeline-left">
                <span className="timeline-duration">{exp.duration}</span>
              </div>
              <div className="timeline-dot"></div>
              <div className="timeline-right">
                <h3 className="exp-role">{exp.role}</h3>
                <p className="exp-company">{exp.company}</p>
                <p className="exp-desc">{exp.desc}</p>
                <div className="exp-tags">
                  {exp.tags.map(tag => (
                    <span className="exp-tag" key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
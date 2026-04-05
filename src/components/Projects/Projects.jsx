import './Projects.css'

const projects = [
  {
    title: "Personalised Story Generator",
    desc: "AI-powered story generator built with GPT-Neo-125M and Streamlit. Users input a prompt and get a unique AI-generated story. Deployed on Hugging Face Spaces.",
    tags: ["Python", "GPT-Neo", "Streamlit", "Hugging Face"],
    type: "Personal Project",
    github: "https://github.com/aditivvs03/personalised-story-generator"
  },
  {
    title: "Nexus Chat",
    desc: "Real-time chat application built with React and FastAPI using WebSockets. Features live messaging, user rooms and a clean modern UI.",
    tags: ["React", "FastAPI", "WebSockets", "Python"],
    type: "Prodigy InfoTech",
    github: "https://github.com/aditivvs03"
  },
  {
    title: "Vibe",
    desc: "Full stack social media platform with post creation, user authentication, likes and follows. Built with React, Node.js and MongoDB.",
    tags: ["React", "Node.js", "MongoDB", "Express"],
    type: "Prodigy InfoTech",
    github: "https://github.com/aditivvs03"
  },
  {
    title: "Customer Churn Analysis",
    desc: "End-to-end data analysis project analyzing customer retention patterns using Python, with visualizations and an HTML report.",
    tags: ["Python", "Pandas", "Matplotlib", "Data Analysis"],
    type: "Future Interns",
    github: "https://github.com/aditivvs03"
  },
  {
    title: "Sales Performance Dashboard",
    desc: "Interactive Power BI dashboard analyzing business sales performance with KPIs, trend analysis and regional breakdowns.",
    tags: ["Power BI", "Data Analytics", "Excel"],
    type: "Future Interns",
    github: "https://github.com/aditivvs03"
  }
]

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <p className="section-tag">// what I've built</p>
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-header">
                <span className="project-type">{project.type}</span>
                <a href={project.github} target="_blank" rel="noreferrer" className="project-link">↗</a>
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              <div className="project-tags">
                {project.tags.map(tag => (
                  <span className="project-tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
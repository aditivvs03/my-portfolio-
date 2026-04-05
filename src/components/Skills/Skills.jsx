import './Skills.css'

const skills = {
  "Frontend": ["React", "HTML", "CSS", "JavaScript"],
  "Backend": ["Node.js", "Express", "FastAPI", "Python"],
  "Database": ["MongoDB", "SQL"],
  "Data & Analytics": ["Power BI", "Pandas", "Matplotlib", "Excel"],
  "DevOps & Tools": ["Docker", "Git", "GitHub", "Render"],
  "Cyber Security": ["Threat Detection", "SHAP", "XGBoost", "LSTM"]
}

function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="skills-container">
        <p className="section-tag">// what I work with</p>
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {Object.entries(skills).map(([category, items]) => (
            <div className="skill-category" key={category}>
              <h3 className="category-title">{category}</h3>
              <div className="skill-tags">
                {items.map(skill => (
                  <span className="skill-tag" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
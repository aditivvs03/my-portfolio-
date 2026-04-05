import './About.css'

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-left">
          <p className="section-tag">// about me</p>
          <h2 className="section-title">Who I Am</h2>
          <p className="about-text">
            I'm Aditi Shastry, a 6th semester Information Science and Engineering student at Bapuji Institute of Engineering and Technology, Davangere — with a CGPA of 9.08.
          </p>
          <p className="about-text">
            I've completed dual internships in Full Stack Web Development at Prodigy InfoTech and Data Science & Analytics at Future Interns — building real products, not just tutorials.
          </p>
          <p className="about-text">
            My final year project is an AI-Based Cyber Threat Detection System — a Chrome extension that detects malicious URLs before you click them, using an ensemble of Random Forest, XGBoost and LSTM models.
          </p>
          <div className="about-facts">
            <div className="fact">
              <span className="fact-number">9.08</span>
              <span className="fact-label">CGPA</span>
            </div>
            <div className="fact">
              <span className="fact-number">2+</span>
              <span className="fact-label">Internships</span>
            </div>
            <div className="fact">
              <span className="fact-number">5+</span>
              <span className="fact-label">Projects</span>
            </div>
          </div>
        </div>
        <div className="about-right">
          <div className="about-card">
            <div className="card-item">
              <span className="card-label">Degree</span>
              <span className="card-value">B.E. Information Science</span>
            </div>
            <div className="card-item">
              <span className="card-label">University</span>
              <span className="card-value">VTU</span>
            </div>
            <div className="card-item">
              <span className="card-label">College</span>
              <span className="card-value">BIET, Davangere</span>
            </div>
            <div className="card-item">
              <span className="card-label">Graduating</span>
              <span className="card-value">2026</span>
            </div>
            <div className="card-item">
              <span className="card-label">Looking For</span>
              <span className="card-value">Full Time Roles</span>
            </div>
            <div className="card-item">
              <span className="card-label">Location</span>
              <span className="card-value">Davangere, Karnataka</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
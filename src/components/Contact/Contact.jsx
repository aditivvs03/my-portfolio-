import './Contact.css'

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <p className="section-tag">// get in touch</p>
        <h2 className="section-title">Contact</h2>
        <p className="contact-subtitle">
          I'm currently open to full time roles and internship opportunities. Feel free to reach out!
        </p>
        <div className="contact-links">
          <a href="mailto:aditishastry672@gmail.com" className="contact-item">
            <span className="contact-label">Email</span>
            <span className="contact-value">aditishastry672@gmail.com ↗</span>
          </a>
          <a href="mailto:4bd23is005@bietdvg.edu" className="contact-item">
            <span className="contact-label">College Email</span>
            <span className="contact-value">4bd23is005@bietdvg.edu ↗</span>
          </a>
          <a href="https://linkedin.com/in/aditi-shastry-66a831326" target="_blank" rel="noreferrer" className="contact-item">
            <span className="contact-label">LinkedIn</span>
            <span className="contact-value">aditi-shastry ↗</span>
          </a>
          <a href="https://github.com/aditivvs03" target="_blank" rel="noreferrer" className="contact-item">
            <span className="contact-label">GitHub</span>
            <span className="contact-value">aditivvs03 ↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
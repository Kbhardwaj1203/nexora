import { aboutContent } from '../data/content'
import './About.css'

function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about__grid">
          <div className="about__content">
            <p className="section-label">{aboutContent.title}</p>
            <h2 className="section-title">
              Building the <span className="gradient-text">Future</span> of Digital
            </h2>
            {aboutContent.paragraphs.map((p) => (
              <p key={p.slice(0, 30)} className="about__text">{p}</p>
            ))}
          </div>
          <div className="about__values">
            {aboutContent.values.map((value) => (
              <div key={value} className="glass-card about__value-card">
                <span className="about__value-dot" />
                <span>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

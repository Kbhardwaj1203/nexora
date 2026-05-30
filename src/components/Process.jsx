import { processSteps } from '../data/content'
import './Process.css'

const stepIcons = {
  search: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
    </svg>
  ),
  strategy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 20V10M18 20V4M6 20v-4" />
    </svg>
  ),
  palette: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="13.5" cy="6.5" r="2.5" /><circle cx="17.5" cy="10.5" r="2.5" />
      <circle cx="8.5" cy="7.5" r="2.5" /><circle cx="6.5" cy="12.5" r="2.5" />
      <path d="M12 22a10 10 0 01-8.87-5.3 10 10 0 011.87-10.7 10 10 0 0114 0 10 10 0 011.87 10.7A10 10 0 0112 22z" />
    </svg>
  ),
  code: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  rocket: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z" />
      <path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z" />
    </svg>
  ),
}

function Process() {
  return (
    <section className="section process">
      <div className="bg-glow bg-glow-cyan process__glow" />
      <div className="container">
        <div className="section-header">
          <div className="section-header-left">
            <p className="section-label">Our Process</p>
            <h2 className="section-title">
              Simple. Transparent. <span className="gradient-text">Effective.</span>
            </h2>
          </div>
          <a href="#contact" className="btn btn-primary">Start Your Project</a>
        </div>

        <div className="process__steps">
          {processSteps.map((step, i) => (
            <div key={step.num} className="process__step">
              {i < processSteps.length - 1 && <div className="process__connector" />}
              <div className="process__circle">
                <div className="process__icon">{stepIcons[step.icon]}</div>
                <span className="process__num">{step.num}</span>
              </div>
              <h3 className="process__title">{step.title}</h3>
              <p className="process__desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process

import { services, serviceDetails } from '../data/content'
import serviceIcons from './ServiceIcons'
import './Services.css'

const scopeIconMap = {
  'web-development': 'web',
  'app-development': 'mobile',
  'digital-marketing': 'marketing',
  'graphic-design': 'design',
  'it-support': 'cloud',
  'content-creation': 'contentCreation',
  'ai-chatbot': 'chatbot',
  recruitment: 'recruitment',
}

function Services() {
  return (
    <>
      <section id="services" className="section services">
        <div className="bg-glow bg-glow-purple services__glow" />
        <div className="container">
          <div className="section-header">
            <div className="section-header-left">
              <p className="section-label">What We Do</p>
              <h2 className="section-title">
                Complete <span className="gradient-text">Digital</span> Solutions
              </h2>
              <p className="section-desc">
                From concept to launch — we deliver end-to-end digital services
                organized into clear departments for maximum clarity and results.
              </p>
            </div>
            <a href="#contact" className="btn btn-outline">Get a Quote</a>
          </div>

          <div className="services__grid">
            {services.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="glass-card services__card"
                style={{ '--card-accent': service.color }}
              >
                <div className="services__icon">{serviceIcons[service.icon]}</div>
                <h3 className="services__title">{service.title}</h3>
                <p className="services__desc">{service.shortDesc}</p>
                <ul className="services__highlights">
                  {serviceDetails[service.id].items.slice(0, 3).map((item) => (
                    <li key={item}>
                      <span className="services__highlight-icon">
                        {serviceIcons[service.icon]}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <span className="services__link">
                  View all {serviceDetails[service.id].items.length} services
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {services.map((service) => {
        const detail = serviceDetails[service.id]
        const scopeIcon = scopeIconMap[service.id]
        return (
          <section
            key={service.id}
            id={service.id}
            className="section service-detail"
          >
            <div className="container">
              <div className="service-detail__inner glass-card">
                <div className="service-detail__header">
                  <div
                    className="service-detail__icon"
                    style={{ '--card-accent': service.color }}
                  >
                    {serviceIcons[service.icon]}
                  </div>
                  <div>
                    <p className="section-label">{service.title}</p>
                    <h2 className="service-detail__title">{detail.title}</h2>
                    <p className="service-detail__focus">{detail.focus}</p>
                  </div>
                </div>
                <ul className="service-detail__list">
                  {detail.items.map((item) => (
                    <li key={item}>
                      <span className="service-detail__item-icon" style={{ '--card-accent': service.color }}>
                        {serviceIcons[scopeIcon]}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="btn btn-primary service-detail__cta">
                  Get Started
                </a>
              </div>
            </div>
          </section>
        )
      })}
    </>
  )
}

export default Services

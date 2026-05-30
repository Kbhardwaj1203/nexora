import { useState } from 'react'
import { technologyStacks } from '../data/technologies'
import serviceIcons from './ServiceIcons'
import './TechStack.css'

function TechIcon({ tool }) {
  const [failed, setFailed] = useState(false)
  const iconUrl = `https://cdn.simpleicons.org/${tool.slug}/${tool.color.replace('#', '')}`

  if (failed) {
    return (
      <span className="tech__icon-fallback" aria-hidden="true">
        {tool.name.slice(0, 2).toUpperCase()}
      </span>
    )
  }

  return (
    <img
      src={iconUrl}
      alt=""
      className="tech__icon-img"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

function TechStack() {
  return (
    <section id="tech" className="section tech">
      <div className="container">
        <div className="tech__header">
          <p className="section-label">Our Toolkit</p>
          <h2 className="section-title tech__title">
            Technologies We Work With
          </h2>
          <p className="section-desc tech__desc">
            The platforms, frameworks, and tools we use across every service we offer.
          </p>
        </div>

        <div className="tech__stacks">
          {technologyStacks.map((stack) => (
            <div key={stack.serviceId} className="tech__stack glass-card">
              <div className="tech__stack-header">
                <div
                  className="tech__stack-icon"
                  style={{ '--stack-color': stack.color }}
                >
                  {serviceIcons[stack.icon]}
                </div>
                <h3 className="tech__stack-title">{stack.title}</h3>
              </div>
              <div className="tech__grid">
                {stack.tools.map((tool) => (
                  <div key={`${stack.serviceId}-${tool.name}`} className="tech__item">
                    <TechIcon tool={tool} />
                    <span className="tech__name">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TechStack

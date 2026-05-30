import { useState } from 'react'
import { projects, portfolioFilters } from '../data/content'
import ProjectLogo from './ProjectLogo'
import './Portfolio.css'

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.type === activeFilter)

  return (
    <section id="portfolio" className="section portfolio">
      <div className="bg-glow bg-glow-pink portfolio__glow" />
      <div className="container">
        <div className="section-header">
          <div className="section-header-left">
            <p className="section-label">Our Work</p>
            <h2 className="section-title">
              Digital Products That <span className="gradient-text">Inspire</span>
            </h2>
            <p className="section-desc">
              {projects.length}+ delivered projects across web platforms, mobile apps,
              and digital marketing campaigns.
            </p>
          </div>
        </div>

        <div className="portfolio__filters">
          {portfolioFilters.map((filter) => (
            <button
              key={filter.id}
              className={`portfolio__filter ${activeFilter === filter.id ? 'portfolio__filter--active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
              <span className="portfolio__filter-count">
                {filter.id === 'all'
                  ? projects.length
                  : projects.filter((p) => p.type === filter.id).length}
              </span>
            </button>
          ))}
        </div>

        <div className="portfolio__grid">
          {filtered.map((project) => (
            <article key={project.title} className="glass-card portfolio__card">
              <div
                className="portfolio__preview"
                style={{ background: project.gradient }}
              >
                <div className="portfolio__preview-inner">
                  <ProjectLogo project={project} />
                  <div className="portfolio__type-badge">
                    {project.type === 'web' && 'Website'}
                    {project.type === 'app' && 'Mobile App'}
                    {project.type === 'marketing' && 'Marketing'}
                  </div>
                </div>
              </div>
              <div className="portfolio__body">
                <span className="portfolio__category">{project.category}</span>
                <h3 className="portfolio__title">{project.title}</h3>
                <p className="portfolio__desc">{project.description}</p>
                <div className="portfolio__tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="portfolio__tag">{tag}</span>
                  ))}
                </div>
                <div className="portfolio__footer">
                  {project.url && project.url !== '#' ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="portfolio__link"
                    >
                      Visit Project
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>
                  ) : (
                    <span className="portfolio__link portfolio__link--muted">Case Study</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio

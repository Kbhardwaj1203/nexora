import { useEffect, useState } from 'react'
import { brand } from '../data/content'
import './Hero.css'

const floatingTags = [
  { label: 'Innovate', accent: '#00d4ff' },
  { label: 'Develop', accent: '#a855f7' },
  { label: 'Scale', accent: '#ec4899' },
  { label: 'Automate', accent: '#6366f1' },
]

function Hero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 80)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="home" className="hero">
      <div className="hero__mesh" aria-hidden="true" />
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="bg-glow bg-glow-purple hero__glow hero__glow--1" />
      <div className="bg-glow bg-glow-cyan hero__glow hero__glow--2" />
      <div className="bg-glow bg-glow-pink hero__glow hero__glow--3" />

      <div className="container hero__grid">
        <div className={`hero__content ${loaded ? 'hero__content--in' : ''}`}>
          <p className="section-label hero__label">We Build Digital Worlds</p>
          <h1 className="hero__title">
            <span className="hero__title-line">Futuristic Solutions.</span>
            <span className="hero__title-line hero__title-line--accent">
              <span className="gradient-text">Real Impact.</span>
            </span>
          </h1>
          <p className="hero__desc">{brand.description}</p>

          <div className="hero__actions">
            <a href="#portfolio" className="btn btn-primary hero__btn">
              Explore Our Work
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#services" className="btn btn-ghost hero__play">
              <span className="hero__play-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              View Services
            </a>
          </div>

          <div className="hero__chips">
            {['Web Dev', 'Mobile Apps', 'AI Bots', 'Marketing'].map((chip, i) => (
              <span key={chip} className="hero__chip" style={{ animationDelay: `${0.8 + i * 0.1}s` }}>
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div className={`hero__visual ${loaded ? 'hero__visual--in' : ''}`}>
          <div className="hero__rings" aria-hidden="true">
            <div className="hero__ring hero__ring--1" />
            <div className="hero__ring hero__ring--2" />
            <div className="hero__ring hero__ring--3" />
            <div className="hero__ring hero__ring--4" />
            <div className="hero__ring hero__ring--5" />
          </div>

          <div className="hero__image-wrap">
            <div className="hero__image-glow" aria-hidden="true" />
            <div className="hero__image-frame">
              <img
                src="/hero-it.png"
                alt="IT and software development — coding, servers, and digital innovation"
                className="hero__image"
              />
              <div className="hero__scanline" aria-hidden="true" />
            </div>

            <div className="hero__float-card hero__float-card--code">
              <span className="hero__float-dot hero__float-dot--green" />
              <code>&lt;Build /&gt;</code>
            </div>
            <div className="hero__float-card hero__float-card--stats">
              <span className="hero__float-num">99.9%</span>
              <span className="hero__float-label">Uptime</span>
            </div>
          </div>

          {floatingTags.map((tag, i) => (
            <span
              key={tag.label}
              className={`hero__tag hero__tag--${i + 1}`}
              style={{ '--tag-accent': tag.accent }}
            >
              <span className="hero__tag-dot" />
              {tag.label}
            </span>
          ))}
        </div>
      </div>

      <div className="hero__scroll">
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-wheel" />
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  )
}

export default Hero

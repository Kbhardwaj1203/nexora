import { useState, useEffect } from 'react'
import { brand, navLinks } from '../data/content'
import './Header.css'

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className={`header ${scrolled ? 'header--scrolled' : ''} ${menuOpen ? 'header--menu-open' : ''}`}>
        <div className="container header__inner">
          <a href="#home" className="header__logo" onClick={closeMenu}>
            <span className="header__logo-icon">N</span>
            <span className="header__logo-text">
              <strong>{brand.name}</strong>
              <small>{brand.tagline}</small>
            </span>
          </a>

          <nav className="header__nav header__nav--desktop" aria-label="Main navigation">
            <ul className="header__links">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <a href="#contact" className="btn btn-primary header__cta header__cta--desktop">
            Contact Us
          </a>

          <button
            type="button"
            className={`header__burger ${menuOpen ? 'header__burger--open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div
        className={`header__overlay ${menuOpen ? 'header__overlay--open' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <nav
        id="mobile-menu"
        className={`header__mobile ${menuOpen ? 'header__mobile--open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="header__mobile-head">
          <span className="header__mobile-title">Menu</span>
          <button
            type="button"
            className="header__mobile-close"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <ul className="header__mobile-links">
          {navLinks.map((link, i) => (
            <li key={link.href} style={{ '--i': i }}>
              <a href={link.href} onClick={closeMenu}>
                <span className="header__mobile-num">0{i + 1}</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="header__mobile-footer">
          <a href="#contact" className="btn btn-primary header__mobile-cta" onClick={closeMenu}>
            Contact Us
          </a>
          <p className="header__mobile-email">{brand.email}</p>
        </div>
      </nav>
    </>
  )
}

export default Header

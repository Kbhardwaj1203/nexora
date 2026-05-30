import { brand, navLinks, socialLinks } from '../data/content'
import './Footer.css'

const socialIcons = {
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.126 0 2.063 2.063 0 01-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
  ),
  twitter: (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
  ),
  dribbble: (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12s5.374 12 12 12 12-5.373 12-12S18.626 0 12 0zm9.885 11.441c-2.575-.422-4.943-.445-7.103-.073-.244-.563-.497-1.125-.767-1.68 2.31-1 4.165-2.358 5.548-4.082 1.35 1.594 2.197 3.619 2.322 5.835zm-3.842-7.282c-1.205 1.554-2.868 2.783-4.986 3.68a50.312 50.312 0 00-2.913-4.676c1.544-.192 3.122-.192 4.676 0 .718 1.192 1.38 2.432 1.976 3.707v-.711h.247zm-5.394-4.275a44.416 44.416 0 012.908 4.494c-2.239.548-4.658.548-7.01 0a44.416 44.416 0 012.908-4.494c.398.05.796.107 1.194.17.398-.063.796-.12 1.194-.17h.806zm-6.115 1.419c.596-1.275 1.258-2.515 1.976-3.707-1.554-.192-3.132-.192-4.676 0a50.312 50.312 0 002.913 4.676c.27.555.523 1.117.767 1.68 2.16-.372 4.528-.349 7.103.073-.125-2.216-.972-4.241-2.322-5.835h-.761zM2.115 12.441c2.575.422 4.943.445 7.103.073.244.563.497 1.125.767 1.68-2.31 1-4.165 2.358-5.548 4.082C3.087 16.702 2.24 14.677 2.115 12.441zm3.842 7.282c1.205-1.554 2.868-2.783 4.986-3.68a50.312 50.312 0 002.913 4.676c-1.544.192-3.122.192-4.676 0-.718-1.192-1.38-2.432-1.976-3.707v.711h-.247zm5.394 4.275a44.416 44.416 0 01-2.908-4.494c2.239-.548 4.658-.548 7.01 0a44.416 44.416 0 01-2.908 4.494 12.16 12.16 0 01-1.194-.17 12.16 12.16 0 01-1.194.17h-.806z"/></svg>
  ),
}

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="contact" className="footer">
      <div className="footer__cta">
        <div className="bg-glow bg-glow-purple footer__glow" />
        <div className="container footer__cta-inner">
          <h2 className="footer__cta-title">
            Ready to Build <span className="gradient-text">The Future</span> Together?
          </h2>
          <a href={`mailto:${brand.email}`} className="btn btn-primary footer__cta-btn">
            Let's Talk
          </a>
        </div>
      </div>

      <div className="container footer__main">
        <div className="footer__contact">
          <a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="footer__contact-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
            </svg>
            {brand.phone}
          </a>
          <a href={`mailto:${brand.email}`} className="footer__contact-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            {brand.email}
          </a>
          <span className="footer__contact-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {brand.location}
          </span>
        </div>

        <nav className="footer__nav">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {year} {brand.name} {brand.tagline}. All rights reserved.
          </p>
          <div className="footer__legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>
          <div className="footer__social">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="footer__social-link"
              >
                {socialIcons[social.icon]}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

import React from 'react'

// Footer with marquee text and nav links
function Footer() {
  const scrollTo = (e, id) => {
    e.preventDefault()
    const target = document.querySelector(id)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="footer-marquee">
        <div className="marquee-content">
          <span>Every <span className="highlight">V</span>ision Deser<span className="highlight">v</span>es to Be <span className="highlight">C</span>aptured</span>
          <span>Every <span className="highlight">V</span>ision Deser<span className="highlight">v</span>es to Be <span className="highlight">C</span>aptured</span>
          <span>Every <span className="highlight">V</span>ision Deser<span className="highlight">v</span>es to Be <span className="highlight">C</span>aptured</span>
        </div>
      </div>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#hero" className="footer-logo" onClick={(e) => scrollTo(e, '#hero')}>APERTURE</a>
            <p className="footer-tagline">Crafted with passion</p>
          </div>
          <div className="footer-nav">
            <div className="footer-nav-column">
              <a href="#hero" className="footer-link" onClick={(e) => scrollTo(e, '#hero')}>Home</a>
              <a href="#works" className="footer-link" onClick={(e) => scrollTo(e, '#works')}>Works</a>
              <a href="#about" className="footer-link" onClick={(e) => scrollTo(e, '#about')}>About</a>
            </div>
            <div className="footer-nav-column">
              <a href="#services" className="footer-link" onClick={(e) => scrollTo(e, '#services')}>Services</a>
              <a href="#" className="footer-link">Instagram</a>
              <a href="https://www.linkedin.com/in/daniel-agono-05851a439" className="footer-link">LinkedIn</a>
              <a href="mailto:agonod20@gmail.com" className="footer-link">agonod20@gmail.com</a>
            </div>
          </div>
          <div className="footer-cta">
            <a href="#contact" className="button-outline" onClick={(e) => scrollTo(e, '#contact')}>View More</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copyright">2024 Daniel.Dev. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
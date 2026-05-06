import React, { useEffect, useState } from 'react'

// Fixed nav with scroll background blur and mobile menu
function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    // Toggle background when scrolling past 100px
    const onScroll = () => setScrolled(window.scrollY > 100)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Smooth scroll to section on click
  const scrollTo = (e, id) => {
    e.preventDefault()
    const target = document.querySelector(id)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const links = [
    { href: '#works', label: 'Works' },
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#blog', label: 'Blog' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <nav className={`navigation ${scrolled ? 'scrolled' : ''}`} id="navigation">
      <div className="nav-container">
        <a href="#hero" className="nav-logo" onClick={(e) => scrollTo(e, '#hero')}>APERTURE</a>
        <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span />
          <span />
          <span />
        </button>
        <ul className={`nav-menu ${menuOpen ? 'active' : ''}`} id="nav-menu">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="nav-link" onClick={(e) => scrollTo(e, link.href)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Navigation
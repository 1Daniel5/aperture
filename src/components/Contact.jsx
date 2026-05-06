import React, { useEffect, useRef, useState } from 'react'

// Contact form with animated title and sticky image
function Contact() {
  const sectionRef = useRef(null)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    // Scroll reveal for contact image
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    const img = sectionRef.current?.querySelector('.contact-image')
    if (img) {
      img.classList.add('reveal-element')
      observer.observe(img)
    }

    // Animate title characters when section enters view
    const charObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const chars = entry.target.querySelectorAll('.char')
            chars.forEach((char, i) => {
              char.style.opacity = '0'
              char.style.transform = 'translateY(50px)'
              setTimeout(() => {
                char.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
                char.style.opacity = '1'
                char.style.transform = 'translateY(0)'
              }, i * 30)
            })
            charObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.5 }
    )

    const title = sectionRef.current?.querySelector('.contact-title')
    if (title) charObserver.observe(title)

    return () => {
      observer.disconnect()
      charObserver.disconnect()
    }
  }, [])

  const titleText = "Let's Create Together"

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    e.target.reset()
  }

  return (
    <section className="contact" id="contact" ref={sectionRef}>
      <div className="container">
        <div className="contact-grid">
          <div className="contact-content">
            <h2 className="section-title contact-title">
              {titleText.split('').map((char, i) => (
                <span className="char" key={i} style={{ display: 'inline-block' }}>
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </h2>
            <p className="section-subtitle">Your vision deserves an extraordinary presentation.</p>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input type="text" id="name" name="name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input type="email" id="email" name="email" required />
              </div>
              <div className="form-group">
                <label htmlFor="project-type">Project Type</label>
                <select id="project-type" name="project-type">
                  <option value="">Select...</option>
                  <option value="editorial">Editorial Photography</option>
                  <option value="commercial">Commercial Video</option>
                  <option value="portrait">Portrait Session</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="4" />
              </div>
              <button type="submit" className="button-primary">
                {submitted ? 'Message Sent!' : 'Send Message'}
              </button>
            </form>
          </div>
          <div className="contact-image">
            <img src="images/contact.jpg" alt="Contact" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
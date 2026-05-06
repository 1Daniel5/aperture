import React, { useEffect, useRef } from 'react'

// About section with scroll reveal on images and text
function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    // Use IntersectionObserver to fade in elements when they enter viewport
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

    const els = sectionRef.current?.querySelectorAll('.reveal-element')
    els?.forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.05}s`
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section className="about" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          <div className="about-images">
            <div className="about-image-primary reveal-element">
              <img src="images/about-1.jpg" alt="Studio workspace" />
            </div>
            <div className="about-image-secondary reveal-element">
              <img src="images/about-2.jpg" alt="Behind the scenes" />
            </div>
          </div>
          <div className="about-content">
            <h2 className="about-title">
              <span className="title-line reveal-element">We blend artistry with technical excellence,</span>
              <span className="title-line reveal-element">creating visual stories that captivate and endure.</span>
            </h2>
            <p className="about-description reveal-element">
              Founded in 2018, Aperture Studio has grown from a passion project into a full-service creative studio.
              We specialize in editorial photography, commercial campaigns, and cinematic video production.
              Our approach combines meticulous attention to detail with an intuitive understanding of light,
              composition, and emotion to create images that resonate.
            </p>
            <div className="about-author reveal-element">
              <img src="images/photographer.jpg" alt="Alex Chen" className="author-image" />
              <div className="author-info">
                <h4 className="author-name">Alex Chen</h4>
                <p className="author-bio">Lead Photographer & Creative Director with over 10 years of experience in fashion and commercial photography.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
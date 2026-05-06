import React, { useEffect, useRef } from 'react'

// Portfolio grid with staggered layout and hover overlay
function Works() {
  const sectionRef = useRef(null)

  useEffect(() => {
    // IntersectionObserver for scroll reveal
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

    // Animate each work item and title line
    const els = sectionRef.current?.querySelectorAll('.work-item, .title-line')
    els?.forEach((el, i) => {
      el.classList.add('reveal-element')
      el.style.transitionDelay = `${i * 0.05}s`
      observer.observe(el)
    })

    // Animate section title characters
    const chars = sectionRef.current?.querySelectorAll('.works-title .char')
    const charObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            chars?.forEach((char, i) => {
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

    const title = sectionRef.current?.querySelector('.works-title')
    if (title) charObserver.observe(title)

    return () => {
      observer.disconnect()
      charObserver.disconnect()
    }
  }, [])

  const works = [
    { title: 'Aurora Series', category: 'Editorial', img: 'images/work-1.jpg' },
    { title: 'Urban Elegance', category: 'Fashion', img: 'images/work-2.jpg' },
    { title: 'Brand Campaign', category: 'Commercial', img: 'images/work-3.jpg' },
    { title: 'Soul Sessions', category: 'Portrait', img: 'images/work-4.jpg' },
  ]

  const titleText = 'Selected Works'

  return (
    <section className="works" id="works" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title works-title">
            {titleText.split('').map((char, i) => (
              <span className="char" key={i} style={{ display: 'inline-block' }}>
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h2>
          <p className="section-subtitle">A curated collection of our finest work.</p>
        </div>
        <div className="works-grid">
          {works.map((work) => (
            <div className="work-item" data-category={work.category} key={work.title}>
              <div className="work-image">
                <img src={work.img} alt={work.title} />
                <div className="work-overlay">
                  <span className="work-view">View Project</span>
                </div>
              </div>
              <div className="work-info">
                <h3 className="work-title">{work.title}</h3>
                <span className="work-category">{work.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Works
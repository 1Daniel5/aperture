import React, { useEffect, useRef, useState } from 'react'

// Service list with floating preview image on hover
function Services() {
  const sectionRef = useRef(null)
  const [preview, setPreview] = useState({ src: '', x: 0, y: 0, active: false })

  useEffect(() => {
    // Scroll reveal for service items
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

    const els = sectionRef.current?.querySelectorAll('.service-item')
    els?.forEach((el, i) => {
      el.classList.add('reveal-element')
      el.style.transitionDelay = `${i * 0.05}s`
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const services = [
    { num: '01', title: 'Editorial Photography', desc: 'High-end fashion and commercial shoots for magazines, brands, and agencies.', img: 'images/service-1.jpg' },
    { num: '02', title: 'Commercial Video', desc: 'Cinematic video production for advertising, product launches, and brand stories.', img: 'images/service-2.jpg' },
    { num: '03', title: 'Portrait Sessions', desc: 'Personal and professional portraits that capture authentic personality and character.', img: 'images/service-3.jpg' },
    { num: '04', title: 'Post Production', desc: 'Expert color grading, retouching, and visual effects to perfect every frame.', img: 'images/service-4.jpg' },
  ]

  return (
    <section className="services" id="services" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Craft</h2>
          <p className="section-subtitle">Every project is an opportunity to push boundaries.</p>
        </div>
        <div className="services-list">
          {services.map((s) => (
            <div
              className="service-item"
              data-service={s.num}
              key={s.num}
              onMouseEnter={() => setPreview((p) => ({ ...p, src: s.img, active: true }))}
              onMouseLeave={() => setPreview((p) => ({ ...p, active: false }))}
              onMouseMove={(e) => setPreview((p) => ({ ...p, x: e.clientX + 20, y: e.clientY - 200 }))}
            >
              <div className="service-number">{s.num}</div>
              <div className="service-content">
                <h3 className="service-title">{s.title}</h3>
                <p className="service-description">{s.desc}</p>
              </div>
              <div className="service-preview" style={{ display: 'none' }}>
                <img src={s.img} alt={s.title} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating preview image follows mouse */}
      <div
        className={`service-preview ${preview.active ? 'active' : ''}`}
        style={{ left: preview.x, top: preview.y }}
      >
        {preview.src && <img src={preview.src} alt="" />}
      </div>
    </section>
  )
}

export default Services
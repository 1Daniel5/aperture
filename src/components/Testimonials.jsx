import React, { useEffect, useRef } from 'react'

// 3-column testimonial cards with hover lift
function Testimonials() {
  const sectionRef = useRef(null)

  useEffect(() => {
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

    const els = sectionRef.current?.querySelectorAll('.testimonial-card')
    els?.forEach((el, i) => {
      el.classList.add('reveal-element')
      el.style.transitionDelay = `${i * 0.05}s`
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const testimonials = [
    {
      quote: 'Working with Aperture was transformative. They understood our brand vision immediately and delivered images that exceeded every expectation.',
      name: 'Sarah Johnson',
      role: 'Creative Director, Vogue',
      img: 'images/testimonial-1.jpg',
    },
    {
      quote: 'The attention to detail is unmatched. Every shot tells a story, every frame is carefully composed. True artists behind the lens.',
      name: 'Michael Chen',
      role: 'CEO, Luxe Brand',
      img: 'images/testimonial-2.jpg',
    },
    {
      quote: 'Professional, creative, and incredibly easy to work with. Our campaign images drove engagement up by 300%. Highly recommend.',
      name: 'Emma Williams',
      role: 'Marketing Lead, Sephora',
      img: 'images/testimonial-3.jpg',
    },
  ]

  return (
    <section className="testimonials" id="testimonials" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title testimonials-title">Client Voices</h2>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div className="testimonial-card" key={t.name}>
              <div className="testimonial-content">
                <p className="testimonial-quote">"{t.quote}"</p>
              </div>
              <div className="testimonial-author">
                <img src={t.img} alt={t.name} className="testimonial-image" />
                <div className="testimonial-info">
                  <h4 className="testimonial-name">{t.name}</h4>
                  <span className="testimonial-role">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
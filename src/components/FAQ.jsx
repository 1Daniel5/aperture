import React, { useEffect, useRef, useState } from 'react'

// Accordion FAQ - only one item open at a time
function FAQ() {
  const sectionRef = useRef(null)
  const [openIndex, setOpenIndex] = useState(null)

  useEffect(() => {
    // Scroll reveal for FAQ items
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

    const els = sectionRef.current?.querySelectorAll('.faq-item')
    els?.forEach((el, i) => {
      el.classList.add('reveal-element')
      el.style.transitionDelay = `${i * 0.05}s`
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const faqs = [
    {
      q: 'What is your turnaround time?',
      a: 'Most projects complete within 2-4 weeks depending on scope and complexity. Editorial work typically takes 1-2 weeks, while full commercial campaigns may require 4-6 weeks including post-production.',
    },
    {
      q: 'Do you travel for shoots?',
      a: 'Absolutely. We regularly travel domestically and internationally for projects. Travel expenses are calculated based on location and included in the project quote.',
    },
    {
      q: 'What equipment do you use?',
      a: 'We shoot with professional full-frame cameras and cinema-grade lenses. Our lighting setup includes Profoto strobes, continuous LED panels, and modifiers for any scenario.',
    },
    {
      q: 'How do I book a session?',
      a: 'Simply fill out the contact form below or email us directly. We will schedule a consultation to discuss your vision, timeline, and deliverables before providing a detailed quote.',
    },
  ]

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="faq" id="faq" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title faq-title">FAQ</h2>
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <div className={`faq-item ${openIndex === i ? 'active' : ''}`} key={i}>
              <button className="faq-question" onClick={() => toggle(i)}>
                <span>{faq.q}</span>
                <span className="faq-icon" />
              </button>
              <div className="faq-answer">
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
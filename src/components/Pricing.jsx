import React, { useEffect, useRef } from 'react'

// Pricing cards with animated number counter on scroll
function Pricing() {
  const sectionRef = useRef(null)
  const priceRefs = useRef([])

  useEffect(() => {
    // Scroll reveal for cards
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

    const els = sectionRef.current?.querySelectorAll('.pricing-card')
    els?.forEach((el, i) => {
      el.classList.add('reveal-element')
      el.style.transitionDelay = `${i * 0.05}s`
      observer.observe(el)
    })

    // Animate price numbers counting up when visible
    const priceObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target
            const target = parseInt(el.dataset.price)
            const duration = 2000
            const start = performance.now()

            const animate = (now) => {
              const elapsed = now - start
              const progress = Math.min(elapsed / duration, 1)
              // Ease out quad
              const ease = 1 - (1 - progress) * (1 - progress)
              el.textContent = Math.round(ease * target).toLocaleString()
              if (progress < 1) requestAnimationFrame(animate)
            }
            requestAnimationFrame(animate)
            priceObserver.unobserve(el)
          }
        })
      },
      { threshold: 0.5 }
    )

    priceRefs.current.forEach((ref) => {
      if (ref) priceObserver.observe(ref)
    })

    return () => {
      observer.disconnect()
      priceObserver.disconnect()
    }
  }, [])

  const plans = [
    {
      name: 'Essential',
      price: 500,
      unit: 'per session',
      featured: false,
      features: ['2-hour photo session', '20 edited photos', 'Online gallery', 'Basic retouching'],
    },
    {
      name: 'Professional',
      price: 1500,
      unit: 'per session',
      featured: true,
      features: ['4-hour photo session', '50 edited photos', 'Online gallery', 'Advanced retouching', 'Hair & makeup included'],
    },
    {
      name: 'Enterprise',
      price: 5000,
      unit: 'per project',
      featured: false,
      features: ['Full-day production', '100+ edited photos', 'Commercial license', 'Premium retouching', 'Full crew included', 'Rush delivery available'],
    },
  ]

  return (
    <section className="pricing" id="pricing" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Investment</h2>
          <p className="section-subtitle">Premium packages crafted for exceptional results.</p>
        </div>
        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <div className={`pricing-card ${plan.featured ? 'featured' : ''}`} key={plan.name}>
              {plan.featured && <div className="pricing-badge">Most Popular</div>}
              <div className="pricing-header">
                <h3 className="pricing-name">{plan.name}</h3>
                <div className="pricing-price">
                  <span className="price-currency">$</span>
                  <span
                    className="price-value"
                    data-price={plan.price}
                    ref={(el) => (priceRefs.current[i] = el)}
                  >
                    0
                  </span>
                </div>
                <span className="pricing-unit">{plan.unit}</span>
              </div>
              <ul className="pricing-features">
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <button className="pricing-button">Choose Plan</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing
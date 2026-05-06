import React, { useEffect, useRef } from 'react'

// Fullscreen hero with animated title characters and parallax
function Hero() {
  const heroRef = useRef(null)
  const imageRef = useRef(null)
  const redRef = useRef(null)
  const blueRef = useRef(null)

  useEffect(() => {
    // Animate title letters one by one with stagger
    const chars = document.querySelectorAll('.hero-title .char')
    chars.forEach((char, i) => {
      setTimeout(() => {
        char.style.transition = 'all 1s cubic-bezier(0.16, 1, 0.3, 1)'
        char.style.opacity = '1'
        char.style.transform = 'translateY(0)'
      }, 500 + i * 50)
    })

    // Fade in subtitle after title finishes
    const subtitle = document.querySelector('.hero-subtitle')
    if (subtitle) {
      setTimeout(() => {
        subtitle.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
        subtitle.style.opacity = '1'
        subtitle.style.transform = 'translateY(0)'
      }, 500 + chars.length * 50 + 200)
    }

    // Parallax on scroll - image moves slower, chromatic layers shift
    const onScroll = () => {
      const scrollY = window.scrollY
      const heroHeight = heroRef.current?.offsetHeight || 1
      const progress = Math.min(scrollY / heroHeight, 1)

      if (imageRef.current) {
        imageRef.current.style.transform = `translateY(${progress * 30}%)`
      }
      if (redRef.current) {
        redRef.current.style.opacity = progress * 0.3
        redRef.current.style.transform = `translateX(${-5 - progress * 5}px)`
      }
      if (blueRef.current) {
        blueRef.current.style.opacity = progress * 0.3
        blueRef.current.style.transform = `translateX(${5 + progress * 5}px)`
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const titleChars = 'APERTURE'.split('')

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <div className="hero-background">
        <img src="images/hero-main.jpg" alt="Hero background" className="hero-image" ref={imageRef} />
        <div className="hero-chromatic">
          <div className="chromatic-layer chromatic-red" ref={redRef} />
          <div className="chromatic-layer chromatic-blue" ref={blueRef} />
        </div>
      </div>
      <div className="hero-content">
        <div className="hero-services-label">Photography | Video | Post</div>
        <h1 className="hero-title">
          {titleChars.map((char, i) => (
            <span className="char" key={i}>{char}</span>
          ))}
        </h1>
        <p className="hero-subtitle">Capture Your Vision</p>
      </div>
      <div className="hero-copyright">2024 Aperture Studio</div>
    </section>
  )
}

export default Hero
import React from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Works from './components/Works'
import Services from './components/Services'
import FAQ from './components/FAQ'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import Blog from './components/Blog'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ParticleField from './components/ParticleField'
import CustomCursor from './components/CustomCursor'
import NoiseOverlay from './components/NoiseOverlay'

// Main app component - renders all sections
function App() {
  return (
    <>
      <NoiseOverlay />
      <CustomCursor />
      <ParticleField />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Works />
        <Services />
        <FAQ />
        <Testimonials />
        <Pricing />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
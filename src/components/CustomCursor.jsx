import React, { useEffect, useRef } from 'react'

// Custom cursor that follows mouse with smooth lag
function CustomCursor() {
  const cursorRef = useRef(null)
  const posRef = useRef({ x: 0, y: 0 })
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    // Skip on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return

    // Track mouse position
    const onMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }
    document.addEventListener('mousemove', onMove)

    // Smooth follow animation loop
    let animId
    const animate = () => {
      // Lerp - move cursor 15% toward mouse each frame
      posRef.current.x += (mouseRef.current.x - posRef.current.x) * 0.15
      posRef.current.y += (mouseRef.current.y - posRef.current.y) * 0.15
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`
      }
      animId = requestAnimationFrame(animate)
    }
    animate()

    // Enlarge cursor on hover over links and buttons
    const hoverEls = document.querySelectorAll('a, button, .work-item, .service-item')
    const onEnter = () => cursorRef.current?.classList.add('hover')
    const onLeave = () => cursorRef.current?.classList.remove('hover')
    hoverEls.forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(animId)
      hoverEls.forEach(el => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])

  return (
    <div className="custom-cursor" ref={cursorRef}>
      <div className="cursor-dot" />
      <div className="cursor-circle" />
    </div>
  )
}

export default CustomCursor
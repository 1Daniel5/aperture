import React, { useEffect, useRef } from 'react'

// Blog cards with image zoom on hover
function Blog() {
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

    const els = sectionRef.current?.querySelectorAll('.blog-card')
    els?.forEach((el, i) => {
      el.classList.add('reveal-element')
      el.style.transitionDelay = `${i * 0.05}s`
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const posts = [
    {
      img: 'images/blog-1.jpg',
      category: 'Tips',
      date: 'Mar 15, 2024',
      readtime: 'Read 5 min',
      title: 'The Art of Natural Light',
      excerpt: 'Mastering natural light photography requires understanding how light behaves throughout the day and how to use it to your advantage.',
    },
    {
      img: 'images/blog-2.jpg',
      category: 'Behind the Scenes',
      date: 'Mar 8, 2024',
      readtime: 'Read 8 min',
      title: 'Behind the Lens: Our Latest Campaign',
      excerpt: 'A deep dive into the creative process behind our recent fashion campaign, from concept to final delivery.',
    },
  ]

  return (
    <section className="blog" id="blog" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title blog-title">Studio Notes</h2>
          <p className="section-subtitle">Insights from our creative journey.</p>
        </div>
        <div className="blog-grid">
          {posts.map((post) => (
            <article className="blog-card" key={post.title}>
              <div className="blog-image">
                <img src={post.img} alt={post.title} />
                <span className="blog-category">{post.category}</span>
              </div>
              <div className="blog-content">
                <div className="blog-meta">
                  <span className="blog-date">{post.date}</span>
                  <span className="blog-readtime">{post.readtime}</span>
                </div>
                <h3 className="blog-title">{post.title}</h3>
                <p className="blog-excerpt">{post.excerpt}</p>
                <a href="#" className="blog-link">Read More</a>
              </div>
            </article>
          ))}
        </div>
        <div className="blog-footer">
          <a href="#" className="button-outline">All Posts</a>
        </div>
      </div>
    </section>
  )
}

export default Blog
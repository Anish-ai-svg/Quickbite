import "../styles/about.css"

function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>About QuickBite</h1>
          <p>Good food, good people, and a genuine love for getting it to you fast.</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-layout">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80"
              alt="Chefs preparing food in a kitchen"
            />
          </div>

          <div className="about-text">
            <span className="eyebrow">Our Story</span>
            <h2>Bringing local kitchens to your doorstep</h2>
            <p>
              QuickBite started as a small college project with one simple idea:
              ordering food online should feel effortless. We built a platform that
              connects hungry people with the local restaurants and home kitchens
              they love, without any of the usual hassle.
            </p>
            <p>
              Every dish on our menu is prepared fresh, and every order is tracked
              from the kitchen to your door. We care about speed, but never at the
              cost of quality.
            </p>
          </div>
        </div>
      </section>

      <section className="section about-values">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">What We Stand For</span>
            <h2>Our Mission &amp; Values</h2>
          </div>

          <div className="values-grid">
            <div className="value-card">
              <h3>🍽️ Quality First</h3>
              <p>We only partner with kitchens that meet our freshness standards.</p>
            </div>
            <div className="value-card">
              <h3>⏱️ Always On Time</h3>
              <p>Reliable delivery windows so you always know when your food will arrive.</p>
            </div>
            <div className="value-card">
              <h3>🤝 Community Driven</h3>
              <p>Supporting local restaurants and home chefs is at the heart of what we do.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default About

import { Link } from "react-router-dom"
import FoodCard from "../components/FoodCard"
import foodItems from "../data/foodItems"
import "../styles/home.css"

function Home() {
  // Only show the first 4 items on the home page as "featured"
  const featuredItems = foodItems.slice(0, 4)

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text fade-up">
            <span className="hero-eyebrow">Hungry? We've got you.</span>
            <h1>
              Great food, <br />
              delivered <span>fast.</span>
            </h1>
            <p>
              Order from your favorite local kitchens and get piping-hot meals at
              your doorstep in under 30 minutes.
            </p>
            <div className="hero-actions">
              <Link to="/menu" className="btn btn-primary">
                Order Now
              </Link>
              <Link to="/about" className="btn btn-outline">
                Learn More
              </Link>
            </div>

            <div className="hero-stats">
              <div>
                <h4>500+</h4>
                <p>Dishes delivered daily</p>
              </div>
              <div>
                <h4>30 min</h4>
                <p>Average delivery time</p>
              </div>
              <div>
                <h4>4.8★</h4>
                <p>Average customer rating</p>
              </div>
            </div>
          </div>

          <div className="hero-image fade-up">
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=650&q=80"
              alt="Delicious food spread"
            />
            <div className="hero-badge">
              <span>🔥</span>
              <div>
                <strong>Chef's Special</strong>
                <p>New dish every week</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Items Section */}
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Fan Favorites</span>
            <h2>Featured Dishes</h2>
            <p>A quick taste of what's cooking on QuickBite right now.</p>
          </div>

          <div className="food-grid">
            {featuredItems.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>

          <div className="view-menu-link">
            <Link to="/menu" className="btn btn-outline">
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section why-us">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Why QuickBite</span>
            <h2>Why Choose Us</h2>
            <p>The little things that make ordering with us a good decision.</p>
          </div>

          <div className="why-grid">
            <div className="why-card">
              <div className="why-icon">⚡</div>
              <h3>Lightning Fast</h3>
              <p>Our delivery partners get your food to you while it's still hot.</p>
            </div>
            <div className="why-card">
              <div className="why-icon">🥗</div>
              <h3>Fresh Ingredients</h3>
              <p>We partner only with kitchens that cook with fresh, quality produce.</p>
            </div>
            <div className="why-card">
              <div className="why-icon">💳</div>
              <h3>Easy Ordering</h3>
              <p>A simple, no-fuss interface that gets your order placed in seconds.</p>
            </div>
            <div className="why-card">
              <div className="why-icon">📍</div>
              <h3>Live Tracking</h3>
              <p>Know exactly where your order is, from kitchen to doorstep.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home

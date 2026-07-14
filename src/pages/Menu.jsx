import { useState } from "react"
import FoodCard from "../components/FoodCard"
import foodItems from "../data/foodItems"
import "../styles/menu.css"

function Menu() {
  // Tracks which category filter is currently selected. "All" shows everything.
  const [activeCategory, setActiveCategory] = useState("All")

  // Build a unique list of categories from the food data, with "All" first
  const categories = ["All", ...new Set(foodItems.map((food) => food.category))]

  // Filter the items based on the selected category
  const filteredItems =
    activeCategory === "All"
      ? foodItems
      : foodItems.filter((food) => food.category === activeCategory)

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Our Menu</h1>
          <p>Browse our full menu and add your favorite dishes to the cart.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="menu-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={`filter-pill ${activeCategory === category ? "active" : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="food-grid menu-grid">
            {filteredItems.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Menu

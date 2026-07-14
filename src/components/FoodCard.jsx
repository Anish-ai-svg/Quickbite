import { useCart } from "../context/CartContext"
import "../styles/foodcard.css"

// A reusable card that displays a single food item.
// It receives the food data as a prop, so the same component
// can be used on the Home page and the Menu page.
function FoodCard({ food }) {
  const { addToCart } = useCart()

  return (
    <div className="food-card fade-up">
      <div className="food-card-image">
        <img src={food.image} alt={food.name} loading="lazy" />
        <span className="food-card-category">{food.category}</span>
      </div>

      <div className="food-card-body">
        <div className="food-card-top">
          <h3>{food.name}</h3>
          <span className="food-card-price">₹{food.price}</span>
        </div>
        <p className="food-card-description">{food.description}</p>

        <button className="btn btn-primary btn-block" onClick={() => addToCart(food)}>
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default FoodCard

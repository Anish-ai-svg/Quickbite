import { useCart } from "../context/CartContext"

// Displays a single item row inside the Cart page, with
// quantity controls and a remove button.
function CartItem({ item }) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart()

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />

      <div className="cart-item-info">
        <h3>{item.name}</h3>
        <p className="cart-item-price">₹{item.price} each</p>
      </div>

      <div className="cart-item-quantity">
        <button onClick={() => decreaseQuantity(item.id)} aria-label="Decrease quantity">
          −
        </button>
        <span>{item.quantity}</span>
        <button onClick={() => increaseQuantity(item.id)} aria-label="Increase quantity">
          +
        </button>
      </div>

      <p className="cart-item-subtotal">₹{item.price * item.quantity}</p>

      <button
        className="cart-item-remove"
        onClick={() => removeFromCart(item.id)}
        aria-label={`Remove ${item.name} from cart`}
      >
        ✕
      </button>
    </div>
  )
}

export default CartItem

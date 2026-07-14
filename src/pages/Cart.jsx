import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext"
import CartItem from "../components/CartItem"
import "../styles/cart.css"

function Cart() {
  const { cartItems, getCartTotal } = useCart()

  const deliveryFee = cartItems.length > 0 ? 40 : 0
  const total = getCartTotal() + deliveryFee

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Your Cart</h1>
          <p>Review your order before checking out.</p>
        </div>
      </section>

      <section className="section">
        <div className="container cart-layout">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <p className="empty-cart-icon">🛒</p>
              <h3>Your cart is empty</h3>
              <p>Looks like you haven't added anything yet.</p>
              <Link to="/menu" className="btn btn-primary">
                Browse Menu
              </Link>
            </div>
          ) : (
            <>
              <div className="cart-items-list">
                {cartItems.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>

              {/* Order summary styled like a receipt / order ticket */}
              <div className="order-summary">
                <h3>Order Summary</h3>

                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>₹{getCartTotal()}</span>
                </div>
                <div className="summary-row">
                  <span>Delivery Fee</span>
                  <span>₹{deliveryFee}</span>
                </div>

                <div className="summary-divider"></div>

                <div className="summary-row summary-total">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>

                <button className="btn btn-primary btn-block checkout-btn">
                  Proceed to Checkout
                </button>
                <p className="checkout-note">
                  This is a UI-only demo — no real payment will be processed.
                </p>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}

export default Cart

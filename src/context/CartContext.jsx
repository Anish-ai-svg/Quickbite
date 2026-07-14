import { createContext, useContext, useState } from "react"

// CartContext lets any page or component access the cart data
// without passing props down manually through every level.
const CartContext = createContext()

// Custom hook so components can simply call useCart() instead of
// importing useContext + CartContext every time.
export function useCart() {
  return useContext(CartContext)
}

export function CartProvider({ children }) {
  // cartItems holds objects like: { id, name, price, image, quantity }
  const [cartItems, setCartItems] = useState([])

  // Adds an item to the cart, or increases its quantity if it already exists
  function addToCart(food) {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === food.id)

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }

      return [...prevItems, { ...food, quantity: 1 }]
    })
  }

  // Increases the quantity of a specific item by 1
  function increaseQuantity(id) {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    )
  }

  // Decreases the quantity of a specific item by 1.
  // If quantity would drop to 0, the item is removed instead.
  function decreaseQuantity(id) {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  // Removes an item from the cart completely
  function removeFromCart(id) {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id))
  }

  // Calculates the total price of everything in the cart
  function getCartTotal() {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  // Calculates the total number of items (used for the navbar badge)
  function getCartCount() {
    return cartItems.reduce((count, item) => count + item.quantity, 0)
  }

  const value = {
    cartItems,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    getCartTotal,
    getCartCount,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

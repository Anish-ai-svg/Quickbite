import { useState } from "react"
import { NavLink } from "react-router-dom"
import { useCart } from "../context/CartContext"
import "../styles/navbar.css"

function Navbar() {
  // Controls whether the mobile menu is open or closed
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { getCartCount } = useCart()

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="navbar-logo" onClick={closeMenu}>
          Quick<span>Bite</span>
        </NavLink>

        <nav className={`navbar-links ${isMenuOpen ? "open" : ""}`}>
          <NavLink to="/" className="nav-link" onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/menu" className="nav-link" onClick={closeMenu}>
            Menu
          </NavLink>
          <NavLink to="/about" className="nav-link" onClick={closeMenu}>
            About
          </NavLink>
          <NavLink to="/contact" className="nav-link" onClick={closeMenu}>
            Contact
          </NavLink>
          <NavLink to="/cart" className="nav-link cart-link" onClick={closeMenu}>
            Cart
            {getCartCount() > 0 && <span className="cart-badge">{getCartCount()}</span>}
          </NavLink>
        </nav>

        <button
          className={`menu-toggle ${isMenuOpen ? "open" : ""}`}
          aria-label="Toggle navigation menu"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}

export default Navbar

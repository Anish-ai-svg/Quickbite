import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Menu from "./pages/Menu"
import Cart from "./pages/Cart"
import About from "./pages/About"
import Contact from "./pages/Contact"
import { CartProvider } from "./context/CartContext"

function App() {
  return (
    // CartProvider wraps the whole app so every page can access
    // the cart state through the useCart() hook.
    <CartProvider>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </CartProvider>
  )
}

export default App

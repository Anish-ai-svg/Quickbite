import { Link } from "react-router-dom"
import "../styles/footer.css"

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <h3>
            Quick<span>Bite</span>
          </h3>
          <p>Fresh food, fast delivery, straight to your door.</p>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <p>hello@quickbite.com</p>
          <p>+91 98765 43210</p>
          <p>Ludhiana, Punjab, India</p>
        </div>

        <div className="footer-col">
          <h4>Follow Us</h4>
          <p>Instagram</p>
          <p>Twitter</p>
          <p>Facebook</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} QuickBite. Built for a college frontend project.</p>
      </div>
    </footer>
  )
}

export default Footer

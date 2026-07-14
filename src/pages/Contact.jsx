import { useState } from "react"
import "../styles/contact.css"

function Contact() {
  // Holds the values typed into the form fields
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  // Shows a thank-you message after the form is "submitted"
  const [isSubmitted, setIsSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    // This is a frontend-only demo, so we simply show a confirmation
    // message instead of sending the data anywhere.
    setIsSubmitted(true)
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Get in Touch</h1>
          <p>Questions, feedback, or partnership ideas? We'd love to hear from you.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <div className="contact-info">
            <h2>Contact Information</h2>
            <p>Reach out to us directly, or fill out the form and we'll get back to you.</p>

            <div className="info-item">
              <span className="info-icon">📍</span>
              <div>
                <h4>Address</h4>
                <p>123 Food Street, Ludhiana, Punjab, India</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">📞</span>
              <div>
                <h4>Phone</h4>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">✉️</span>
              <div>
                <h4>Email</h4>
                <p>hello@quickbite.com</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">🕒</span>
              <div>
                <h4>Hours</h4>
                <p>Everyday, 9:00 AM – 11:00 PM</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            {isSubmitted && (
              <div className="form-success">
                Thanks for reaching out! This is a UI-only demo, so no message was
                actually sent.
              </div>
            )}

            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Tell us what's on your mind..."
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit" className="btn btn-primary btn-block">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </>
  )
}

export default Contact

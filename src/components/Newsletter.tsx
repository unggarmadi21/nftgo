import { useState } from 'react'
import '../styles/Newsletter.css'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail('')
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <section className="newsletter">
      <div className="newsletter-container">
        <div className="newsletter-content">
          <h2>Stay Updated</h2>
          <p>Get the latest NFT drops, trending collections, and exclusive offers delivered to your inbox.</p>
          
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary">
                Subscribe
              </button>
            </div>
            {submitted && <p className="success-message">✓ Thanks for subscribing!</p>}
          </form>

          <p className="newsletter-note">We never share your email. Unsubscribe at any time.</p>
        </div>

        <div className="newsletter-visual">
          <div className="newsletter-card">
            <div className="card-icon">📧</div>
            <div className="card-detail">
              <p>Join 50K+ collectors</p>
            </div>
          </div>
          <div className="newsletter-card secondary">
            <div className="card-icon">🎁</div>
            <div className="card-detail">
              <p>Get exclusive perks</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

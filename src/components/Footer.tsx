import '../styles/Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <div className="footer-logo">
              <span>NFT</span>
              <span className="logo-accent">GO</span>
            </div>
            <p>The most user-friendly NFT marketplace for collectors and creators.</p>
            <div className="social-links">
              <a href="#" aria-label="Twitter">𝕏</a>
              <a href="#" aria-label="Discord">💬</a>
              <a href="#" aria-label="Instagram">📸</a>
              <a href="#" aria-label="GitHub">🐙</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Marketplace</h4>
            <ul>
              <li><a href="#collections">Collections</a></li>
              <li><a href="#creators">Creators</a></li>
              <li><a href="#">Trending</a></li>
              <li><a href="#">How It Works</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Community</h4>
            <ul>
              <li><a href="#">Discord</a></li>
              <li><a href="#">Twitter</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Events</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Developers</h4>
            <ul>
              <li><a href="#">API Docs</a></li>
              <li><a href="#">Smart Contracts</a></li>
              <li><a href="#">GitHub</a></li>
              <li><a href="#">Bug Bounty</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 NFTGO. All rights reserved.</p>
          <div className="footer-badges">
            <span className="badge">🔒 Secure</span>
            <span className="badge">✓ Verified</span>
            <span className="badge">⚡ Fast</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

import '../styles/Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Discover Digital <span className="gradient-text">Masterpieces</span>
          </h1>
          <p className="hero-subtitle">
            Explore exclusive NFT collections from world-class creators. Buy, sell, and trade unique digital assets on the most user-friendly platform.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Explore Collections</button>
            <button className="btn-secondary">Create NFT</button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <h3>50K+</h3>
              <p>Artworks</p>
            </div>
            <div className="stat">
              <h3>30K+</h3>
              <p>Creators</p>
            </div>
            <div className="stat">
              <h3>$2.3B</h3>
              <p>Trading Volume</p>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="nft-card featured">
            <div className="card-image">
              <img src="https://images.unsplash.com/photo-1618005182384-a83a8e7b9b63?w=400&h=400&fit=crop" alt="Cosmic Dreams NFT" />
              <div className="nft-badge">1/1</div>
            </div>
            <div className="card-info">
              <h4>Cosmic Dreams</h4>
              <p>by Luna Studios</p>
              <div className="price">3.5 ETH</div>
            </div>
          </div>
          <div className="nft-card secondary">
            <div className="card-image">
              <img src="https://images.unsplash.com/photo-1579783902614-e3fb5141b0cb?w=400&h=400&fit=crop" alt="Digital Art NFT" />
              <div className="nft-badge">2/5</div>
            </div>
            <div className="card-info">
              <h4>Digital Art #1</h4>
              <p>by Alex Chen</p>
              <div className="price">2.1 ETH</div>
            </div>
          </div>
          <div className="nft-card tertiary">
            <div className="card-image">
              <img src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=400&fit=crop" alt="Cyber Realm NFT" />
              <div className="nft-badge">3/10</div>
            </div>
            <div className="card-info">
              <h4>Cyber Realm</h4>
              <p>by Studio Z</p>
              <div className="price">1.8 ETH</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

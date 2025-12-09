import '../styles/About.css'

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-hero">
          <h1>About NFTGo</h1>
          <p className="subtitle">Empowering Artists & Collectors in the Digital Age</p>
        </div>

        <div className="about-content">
          <div className="about-section">
            <div className="section-text">
              <h2>Our Mission</h2>
              <p>
                At NFTGo, we believe in democratizing digital art and ownership. Our platform connects talented artists 
                with passionate collectors, creating a vibrant ecosystem where creativity thrives and innovation flourishes. 
                We're building the future of digital ownership, one NFT at a time.
              </p>
            </div>
            <div className="section-image">
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop" alt="Our Mission" />
            </div>
          </div>

          <div className="about-section reverse">
            <div className="section-text">
              <h2>Why Choose NFTGo?</h2>
              <ul className="features-list">
                <li><span className="feature-icon">🎨</span> <strong>Artist First:</strong> Fair royalties and revenue sharing for all creators</li>
                <li><span className="feature-icon">🔒</span> <strong>Secure Transactions:</strong> Blockchain-verified ownership and authenticity</li>
                <li><span className="feature-icon">🌍</span> <strong>Global Community:</strong> Connect with artists and collectors worldwide</li>
                <li><span className="feature-icon">⚡</span> <strong>Lightning Fast:</strong> Low gas fees and instant transactions</li>
                <li><span className="feature-icon">💡</span> <strong>Innovation Focused:</strong> Cutting-edge features and tools for creators</li>
              </ul>
            </div>
            <div className="section-image">
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop" alt="Why Choose Us" />
            </div>
          </div>

          <div className="about-section">
            <div className="section-text">
              <h2>Our Journey</h2>
              <p>
                Founded in 2023, NFTGo started with a simple vision: make NFT creation and trading accessible to everyone. 
                What began as a passion project has evolved into a thriving platform serving thousands of artists and collectors 
                across the globe. With a dedicated team of blockchain enthusiasts and design innovators, we continue to push 
                the boundaries of what's possible in the digital art space.
              </p>
              <div className="stats-grid">
                <div className="stat">
                  <h3>15K+</h3>
                  <p>Active Creators</p>
                </div>
                <div className="stat">
                  <h3>50K+</h3>
                  <p>NFT Collections</p>
                </div>
                <div className="stat">
                  <h3>$50M+</h3>
                  <p>Total Volume</p>
                </div>
                <div className="stat">
                  <h3>180+</h3>
                  <p>Countries</p>
                </div>
              </div>
            </div>
          </div>

          <div className="team-section">
            <h2>Meet Our Team</h2>
            <p className="section-subtitle">Passionate innovators driving the future of NFTs</p>
            <div className="team-grid">
              <div className="team-member">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop" alt="Team Member" />
                <h3>Sarah Johnson</h3>
                <p className="role">CEO & Founder</p>
                <p className="bio">Blockchain enthusiast with 10+ years in fintech</p>
              </div>
              <div className="team-member">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop" alt="Team Member" />
                <h3>Marcus Chen</h3>
                <p className="role">CTO</p>
                <p className="bio">Smart contract expert & blockchain architect</p>
              </div>
              <div className="team-member">
                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop" alt="Team Member" />
                <h3>Elena Rodriguez</h3>
                <p className="role">Head of Design</p>
                <p className="bio">Award-winning designer with creative vision</p>
              </div>
              <div className="team-member">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop" alt="Team Member" />
                <h3>David Kim</h3>
                <p className="role">Community Manager</p>
                <p className="bio">Building vibrant communities across platforms</p>
              </div>
            </div>
          </div>
        </div>

        <div className="about-cta">
          <h2>Join Our Mission</h2>
          <p>Be part of the digital revolution. Start creating, trading, and collecting NFTs today.</p>
          <div className="cta-buttons">
            <button className="btn btn-primary">Start Creating</button>
            <button className="btn btn-secondary">Browse Collections</button>
          </div>
        </div>
      </div>
    </section>
  )
}

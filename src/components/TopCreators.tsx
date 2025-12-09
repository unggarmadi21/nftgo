import '../styles/TopCreators.css'

interface Creator {
  id: number
  name: string
  handle: string
  followers: number
  sales: string
  image: string
  verified: boolean
}

const creators: Creator[] = [
  {
    id: 1,
    name: 'Luna Studios',
    handle: '@lunastudios',
    followers: 24500,
    sales: '$2.4M',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
    verified: true
  },
  {
    id: 2,
    name: 'Alex Chen',
    handle: '@alexchen',
    followers: 18900,
    sales: '$1.8M',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
    verified: true
  },
  {
    id: 3,
    name: 'Digital Dreams',
    handle: '@digitaldreams',
    followers: 15600,
    sales: '$1.5M',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
    verified: true
  },
  {
    id: 4,
    name: 'Future Minds',
    handle: '@futureminds',
    followers: 12300,
    sales: '$1.2M',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop',
    verified: false
  },
  {
    id: 5,
    name: 'Cyber Art Co',
    handle: '@cyberart',
    followers: 10800,
    sales: '$980K',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
    verified: true
  },
  {
    id: 6,
    name: 'Neon Collective',
    handle: '@neoncollective',
    followers: 9500,
    sales: '$850K',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
    verified: false
  },
]

export default function TopCreators() {
  return (
    <section className="top-creators" id="creators">
      <div className="creators-container">
        <div className="section-header">
          <div>
            <h2>Top Creators</h2>
            <p>Meet the talented artists shaping the NFT space</p>
          </div>
          <a href="#" className="view-all">View All Creators →</a>
        </div>

        <div className="creators-grid">
          {creators.map((creator) => (
            <div key={creator.id} className="creator-card">
              <div className="creator-image">
                <img src={creator.image} alt={creator.name} />
              </div>
              <div className="creator-info">
                <div className="creator-header">
                  <h3>
                    {creator.name}
                    {creator.verified && <span className="verified-badge">✓</span>}
                  </h3>
                  <p className="handle">{creator.handle}</p>
                </div>

                <div className="creator-stats">
                  <div className="stat-item">
                    <span className="stat-label">Followers</span>
                    <span className="stat-value">{(creator.followers / 1000).toFixed(1)}K</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Total Sales</span>
                    <span className="stat-value">{creator.sales}</span>
                  </div>
                </div>

                <button className="follow-btn">Follow</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

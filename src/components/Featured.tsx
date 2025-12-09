import '../styles/Featured.css'

interface FeaturedItem {
  id: number
  title: string
  creator: string
  price: string
  image: string
  likes: number
  trending: boolean
}

const featuredItems: FeaturedItem[] = [
  {
    id: 1,
    title: 'Abstract Universe',
    creator: 'Maria Design',
    price: '4.2 ETH',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8e7b9b63?w=300&h=300&fit=crop',
    likes: 234,
    trending: true
  },
  {
    id: 2,
    title: 'Neon Lights',
    creator: 'Alex Turner',
    price: '3.8 ETH',
    image: 'https://images.unsplash.com/photo-1579783902614-e3fb5141b0cb?w=300&h=300&fit=crop',
    likes: 189,
    trending: true
  },
  {
    id: 3,
    title: 'Nature Essence',
    creator: 'Green Studio',
    price: '2.9 ETH',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=300&fit=crop',
    likes: 156,
    trending: false
  },
  {
    id: 4,
    title: 'Digital Waves',
    creator: 'Wave Collective',
    price: '5.1 ETH',
    image: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=300&h=300&fit=crop',
    likes: 312,
    trending: true
  },
  {
    id: 5,
    title: 'Pixel Paradise',
    creator: 'Retro Vibes',
    price: '1.6 ETH',
    image: 'https://images.unsplash.com/photo-1516937941344-00b4b8c900ad?w=300&h=300&fit=crop',
    likes: 124,
    trending: false
  },
  {
    id: 6,
    title: 'Cyber Nexus',
    creator: 'Tech Visionaries',
    price: '3.3 ETH',
    image: 'https://images.unsplash.com/photo-1599304169712-6cb79847524b?w=300&h=300&fit=crop',
    likes: 267,
    trending: true
  },
]

export default function Featured() {
  return (
    <section className="featured">
      <div className="featured-container">
        <div className="section-header">
          <div>
            <h2>Featured NFTs</h2>
            <p>Check out the hottest NFTs trending this week</p>
          </div>
          <a href="#" className="view-all">View All →</a>
        </div>

        <div className="featured-grid">
          {featuredItems.map((item) => (
            <div key={item.id} className="featured-card">
              {item.trending && <div className="trending-badge">🔥 Trending</div>}
              <div className="card-image">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="card-content">
                <h3>{item.title}</h3>
                <p className="creator">{item.creator}</p>
                <div className="card-footer">
                  <div className="price">{item.price}</div>
                  <div className="likes">❤️ {item.likes}</div>
                </div>
              </div>
              <button className="card-action">Place Bid</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

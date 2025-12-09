import '../styles/Collections.css'

interface Collection {
  id: number
  name: string
  creator: string
  items: number
  floorPrice: string
  volume: string
  image: string
}

const collections: Collection[] = [
  {
    id: 1,
    name: 'Ethereal Beings',
    creator: 'Luna Studio',
    items: 5000,
    floorPrice: '2.1 ETH',
    volume: '450 ETH',
    image: 'https://images.unsplash.com/photo-1620519486362-94efbe1ccc96?w=300&h=300&fit=crop'
  },
  {
    id: 2,
    name: 'Digital Canvas',
    creator: 'ArtFlow Co',
    items: 3200,
    floorPrice: '1.8 ETH',
    volume: '320 ETH',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=300&h=300&fit=crop'
  },
  {
    id: 3,
    name: 'Crypto Creatures',
    creator: 'Beast Labs',
    items: 8500,
    floorPrice: '0.9 ETH',
    volume: '280 ETH',
    image: 'https://images.unsplash.com/photo-1608848461950-0280d7ede313?w=300&h=300&fit=crop'
  },
  {
    id: 4,
    name: 'Quantum Art',
    creator: 'Future Minds',
    items: 2100,
    floorPrice: '3.5 ETH',
    volume: '580 ETH',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8e7b9b63?w=300&h=300&fit=crop'
  },
]

export default function Collections() {
  return (
    <section className="collections" id="collections">
      <div className="collections-container">
        <div className="section-header">
          <div>
            <h2>Popular Collections</h2>
            <p>Explore the most sought-after NFT collections</p>
          </div>
          <a href="#" className="view-all">See All Collections →</a>
        </div>

        <div className="collections-grid">
          {collections.map((collection) => (
            <div key={collection.id} className="collection-card">
              <div className="collection-image">
                <img src={collection.image} alt={collection.name} />
              </div>
              <div className="collection-info">
                <h3>{collection.name}</h3>
                <p className="creator-name">by {collection.creator}</p>
                
                <div className="collection-stats">
                  <div className="stat-item">
                    <span className="stat-label">Items</span>
                    <span className="stat-value">{collection.items.toLocaleString()}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Floor</span>
                    <span className="stat-value">{collection.floorPrice}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Volume</span>
                    <span className="stat-value">{collection.volume}</span>
                  </div>
                </div>

                <button className="explore-btn">Explore Collection</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

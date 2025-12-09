import '../styles/HowItWorks.css'

interface Step {
  number: number
  title: string
  description: string
  icon: string
}

const steps: Step[] = [
  {
    number: 1,
    title: 'Connect Wallet',
    description: 'Link your crypto wallet to get started. We support MetaMask, WalletConnect, and more.',
    icon: '🔗'
  },
  {
    number: 2,
    title: 'Explore NFTs',
    description: 'Browse through thousands of unique digital assets from verified creators.',
    icon: '🔍'
  },
  {
    number: 3,
    title: 'Make an Offer',
    description: 'Place bids or buy NFTs directly. Negotiate prices with sellers.',
    icon: '💰'
  },
  {
    number: 4,
    title: 'Secure & Own',
    description: 'Complete the transaction and own your NFT. Stored safely on the blockchain.',
    icon: '🛡️'
  },
]

export default function HowItWorks() {
  return (
    <section className="how-it-works">
      <div className="how-it-works-container">
        <div className="section-header centered">
          <h2>How It Works</h2>
          <p>Simple steps to start your NFT journey</p>
        </div>

        <div className="steps-grid">
          {steps.map((step, index) => (
            <div key={step.number} className="step-card">
              <div className="step-number">{step.number}</div>
              <div className="step-icon">{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              {index < steps.length - 1 && <div className="step-connector"></div>}
            </div>
          ))}
        </div>

        <div className="cta-section">
          <h3>Ready to start collecting?</h3>
          <button className="btn-primary-large">Get Started Now</button>
        </div>
      </div>
    </section>
  )
}

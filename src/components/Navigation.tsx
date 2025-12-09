import { useState } from 'react'
import '../styles/Navigation.css'

interface NavigationProps {
  currentPage: 'home' | 'about' | 'contact'
  setCurrentPage: (page: 'home' | 'about' | 'contact') => void
}

export default function Navigation({ currentPage, setCurrentPage }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const handleNavClick = (page: 'home' | 'about' | 'contact') => {
    setCurrentPage(page)
    setIsMenuOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => handleNavClick('home')}>
          <div className="logo-icon">
            <span>NFT</span>
            <span className="logo-accent">GO</span>
          </div>
        </div>

        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <button 
            onClick={() => handleNavClick('home')} 
            className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
          >
            Home
          </button>
          <a href="#collections" className="nav-link">Collections</a>
          <a href="#creators" className="nav-link">Creators</a>
          <button 
            onClick={() => handleNavClick('about')} 
            className={`nav-link ${currentPage === 'about' ? 'active' : ''}`}
          >
            About
          </button>
          <button 
            onClick={() => handleNavClick('contact')} 
            className={`nav-link ${currentPage === 'contact' ? 'active' : ''}`}
          >
            Contact
          </button>
        </div>

        <div className="nav-actions">
          <button className="btn-secondary">Connect Wallet</button>
          <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </nav>
  )
}

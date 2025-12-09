import './App.css'
import { useState } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Featured from './components/Featured'
import Collections from './components/Collections'
import HowItWorks from './components/HowItWorks'
import TopCreators from './components/TopCreators'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import About from './components/About'
import Contact from './components/Contact'

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'contact'>('home')

  return (
    <div className="app">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {currentPage === 'home' && (
        <>
          <Hero />
          <Featured />
          <Collections />
          <HowItWorks />
          <TopCreators />
          <Newsletter />
        </>
      )}
      {currentPage === 'about' && <About />}
      {currentPage === 'contact' && <Contact />}
      <Footer />
    </div>
  )
}

export default App

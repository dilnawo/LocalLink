
import { useState } from 'react'
import './App.css'

import HeroSection from './components/HeroSection'
import ServiceCategories from './components/ServiceCategories'
import FeaturedProviders from './components/FeaturedProviders'
import WhyChooseUs from './components/WhyChooseUs'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="app">
      <nav className="navbar">
        <a href="#" className="brand" onClick={closeMenu}>
          <span className="brand-icon">L</span>
          Local<span>Link</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#categories" onClick={closeMenu}>Categories</a>
          <a href="#providers" onClick={closeMenu}>Find Providers</a>
          <a href="#about" onClick={closeMenu}>About Us</a>
          <div className="mobile-nav-actions">
  <button className="login-btn" onClick={closeMenu}>
    Log In
  </button>

  <button className="signup-btn" onClick={closeMenu}>
    Get Started ↗
  </button>
</div>
        </div>

        <div className="nav-actions">
          <button className="login-btn">Log In</button>
          <button className="signup-btn">Get Started ↗</button>
        </div>
      </nav>

      <HeroSection />
      <ServiceCategories />
      <FeaturedProviders />
      <WhyChooseUs />
      <CTASection />
      <Footer />
    </div>
  )
}

export default App

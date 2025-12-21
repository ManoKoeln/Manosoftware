import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import './Header.css'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => {
    return location.pathname === path ? 'active' : ''
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <Link to="/" className="logo" onClick={closeMenu}>
            <span className="logo-text">Mano</span>
            <span className="logo-accent">Software</span>
          </Link>

          <button 
            className={`menu-toggle ${isMenuOpen ? 'open' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li>
              <Link 
                to="/" 
                className={`nav-link ${isActive('/')}`}
                onClick={closeMenu}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/about" 
                className={`nav-link ${isActive('/about')}`}
                onClick={closeMenu}
              >
                Über Uns
              </Link>
            </li>
            <li>
              <Link 
                to="/services" 
                className={`nav-link ${isActive('/services')}`}
                onClick={closeMenu}
              >
                Dienstleistungen
              </Link>
            </li>
            <li>
              <Link 
                to="/portfolio" 
                className={`nav-link ${isActive('/portfolio')}`}
                onClick={closeMenu}
              >
                Portfolio
              </Link>
            </li>
            <li>
              <Link 
                to="/contact" 
                className={`nav-link nav-link-button ${isActive('/contact')}`}
                onClick={closeMenu}
              >
                Kontakt
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header

import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Company Info */}
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-text">Mano</span>
              <span className="logo-accent">Software</span>
            </div>
            <p className="footer-description">
              Ihr Partner für innovative Softwarelösungen. Wir entwickeln 
              maßgeschneiderte Anwendungen, die Ihr Business auf das nächste Level bringen.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">Über Uns</Link></li>
              <li><Link to="/services">Dienstleistungen</Link></li>
              <li><Link to="/contact">Kontakt</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-section">
            <h3 className="footer-title">Services</h3>
            <ul className="footer-links">
              <li><Link to="/services">Web Development</Link></li>
              <li><Link to="/services">Mobile Apps</Link></li>
              <li><Link to="/services">Cloud Solutions</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h3 className="footer-title">Kontakt</h3>
            <ul className="footer-contact">
              <li>
                <span className="contact-icon">📍</span>
                Sterntalerweg 13<br />
                51469 Bergisch Gladbach, Deutschland
              </li>
              <li>
                <span className="contact-icon">📧</span>
                <a href="mailto:info@manosoftware.de">info@manosoftware.de</a>
              </li>
              <li>
                <span className="contact-icon">📞</span>
                <a href="tel:+491758837226">+49 175 8837226</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {currentYear} ManoSoftware. Alle Rechte vorbehalten.
            </p>
            <div className="footer-legal">
              <Link to="/impressum">Impressum</Link>
              <span className="separator">•</span>
              <Link to="/datenschutz">Datenschutz</Link>
              <span className="separator">•</span>
              <Link to="/agb">AGB</Link>
              <span className="separator">•</span>
              <Link to="/nutzungsbedingungen">Nutzungsbedingungen</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

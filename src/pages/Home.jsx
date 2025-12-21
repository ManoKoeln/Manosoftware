import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Innovative Software<br />
              für Ihr Unternehmen
            </h1>
            <p className="hero-subtitle">
              Wir entwickeln maßgeschneiderte Softwarelösungen, die Ihr Business 
              auf das nächste Level bringen. Von Web-Apps bis zu Enterprise-Systemen.
            </p>
            <div className="hero-buttons">
              <Link to="/contact" className="btn btn-primary">
                Projekt starten
              </Link>
              <Link to="/portfolio" className="btn btn-secondary">
                Unsere Projekte
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-image-placeholder">
              <svg viewBox="0 0 500 400" xmlns="http://www.w3.org/2000/svg">
                <rect x="50" y="50" width="400" height="300" rx="10" fill="#2563eb" opacity="0.1"/>
                <rect x="80" y="80" width="150" height="100" rx="5" fill="#2563eb" opacity="0.3"/>
                <rect x="250" y="80" width="170" height="100" rx="5" fill="#3b82f6" opacity="0.3"/>
                <rect x="80" y="200" width="340" height="120" rx="5" fill="#1e40af" opacity="0.3"/>
                <circle cx="150" cy="130" r="20" fill="#2563eb"/>
                <circle cx="335" cy="130" r="20" fill="#3b82f6"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features section">
        <div className="container">
          <div className="section-title">
            <h2>Warum ManoSoftware?</h2>
            <p>Wir bieten erstklassige Softwareentwicklung mit modernsten Technologien</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Schnelle Entwicklung</h3>
              <p>Agile Methoden für effiziente und zeitnahe Projektumsetzung</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Maßgeschneidert</h3>
              <p>Individuelle Lösungen perfekt auf Ihre Anforderungen zugeschnitten</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Sicher & Zuverlässig</h3>
              <p>Höchste Sicherheitsstandards und verlässliche Performance</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💡</div>
              <h3>Innovation</h3>
              <p>Modernste Technologien und innovative Ansätze</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤝</div>
              <h3>Partnerschaft</h3>
              <p>Langfristige Betreuung und Support für Ihr Projekt</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <h3>Skalierbar</h3>
              <p>Lösungen, die mit Ihrem Unternehmen wachsen</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="services-overview section" style={{backgroundColor: 'var(--bg-light)'}}>
        <div className="container">
          <div className="section-title">
            <h2>Unsere Expertise</h2>
            <p>Umfassende Softwarelösungen aus einer Hand</p>
          </div>
          <div className="services-grid">
            <div className="service-item">
              <h3>Web Development</h3>
              <p>Moderne, responsive Webanwendungen mit React, Vue und Angular</p>
              <Link to="/services" className="service-link">Mehr erfahren →</Link>
            </div>
            <div className="service-item">
              <h3>Mobile Apps</h3>
              <p>Native und Cross-Platform Apps für iOS und Android</p>
              <Link to="/services" className="service-link">Mehr erfahren →</Link>
            </div>
            <div className="service-item">
              <h3>Cloud Solutions</h3>
              <p>Skalierbare Cloud-Infrastrukturen und Microservices</p>
              <Link to="/services" className="service-link">Mehr erfahren →</Link>
            </div>
            <div className="service-item">
              <h3>Enterprise Software</h3>
              <p>Maßgeschneiderte Business-Anwendungen und ERP-Systeme</p>
              <Link to="/services" className="service-link">Mehr erfahren →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta section">
        <div className="container">
          <div className="cta-content">
            <h2>Bereit für Ihr nächstes Projekt?</h2>
            <p>Lassen Sie uns gemeinsam Ihre Vision in die Realität umsetzen</p>
            <Link to="/contact" className="btn btn-primary">
              Jetzt Kontakt aufnehmen
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

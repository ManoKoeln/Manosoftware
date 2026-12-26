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
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-image-placeholder">
              <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
                {/* Background circles */}
                <defs>
                  <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#2563eb', stopOpacity: 0.8}} />
                    <stop offset="100%" style={{stopColor: '#7c3aed', stopOpacity: 0.8}} />
                  </linearGradient>
                  <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#3b82f6', stopOpacity: 0.6}} />
                    <stop offset="100%" style={{stopColor: '#8b5cf6', stopOpacity: 0.6}} />
                  </linearGradient>
                  <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#06b6d4', stopOpacity: 0.5}} />
                    <stop offset="100%" style={{stopColor: '#3b82f6', stopOpacity: 0.5}} />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                
                {/* Animated background circles */}
                <circle cx="300" cy="300" r="200" fill="url(#grad1)" opacity="0.2" className="hero-circle-1"/>
                <circle cx="300" cy="300" r="150" fill="url(#grad2)" opacity="0.3" className="hero-circle-2"/>
                <circle cx="300" cy="300" r="100" fill="url(#grad3)" opacity="0.4" className="hero-circle-3"/>
                
                {/* Floating elements */}
                <g className="hero-float-1">
                  <rect x="120" y="150" width="80" height="80" rx="12" fill="#2563eb" opacity="0.7" filter="url(#glow)"/>
                  <circle cx="160" cy="190" r="8" fill="#fff" opacity="0.9"/>
                </g>
                
                <g className="hero-float-2">
                  <rect x="400" y="200" width="100" height="100" rx="15" fill="#7c3aed" opacity="0.7" filter="url(#glow)"/>
                  <path d="M 425 225 L 475 225 L 450 265 Z" fill="#fff" opacity="0.8"/>
                </g>
                
                <g className="hero-float-3">
                  <circle cx="200" cy="400" r="40" fill="#06b6d4" opacity="0.7" filter="url(#glow)"/>
                  <circle cx="200" cy="400" r="20" fill="#fff" opacity="0.6"/>
                </g>
                
                <g className="hero-float-4">
                  <rect x="420" y="420" width="70" height="70" rx="10" fill="#3b82f6" opacity="0.7" filter="url(#glow)"/>
                  <rect x="440" y="440" width="30" height="30" rx="5" fill="#fff" opacity="0.8"/>
                </g>
                
                {/* Central code-like elements */}
                <g className="hero-code">
                  <rect x="240" y="260" width="120" height="8" rx="4" fill="#2563eb" opacity="0.8"/>
                  <rect x="240" y="280" width="90" height="8" rx="4" fill="#3b82f6" opacity="0.7"/>
                  <rect x="240" y="300" width="140" height="8" rx="4" fill="#7c3aed" opacity="0.6"/>
                  <rect x="240" y="320" width="100" height="8" rx="4" fill="#06b6d4" opacity="0.7"/>
                </g>
                
                {/* Connecting lines */}
                <line x1="160" y1="230" x2="300" y2="280" stroke="#2563eb" strokeWidth="2" opacity="0.3" className="hero-line-1"/>
                <line x1="450" y1="250" x2="350" y2="290" stroke="#7c3aed" strokeWidth="2" opacity="0.3" className="hero-line-2"/>
                <line x1="240" y1="400" x2="300" y2="330" stroke="#06b6d4" strokeWidth="2" opacity="0.3" className="hero-line-3"/>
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
              <p>Moderne, responsive Webanwendungen mit React, PHP</p>
              <Link to="/services" className="service-link">Mehr erfahren →</Link>
            </div>
            <div className="service-item">
              <h3>Mobile Apps</h3>
              <p>Native und Cross-Platform Apps für iOS und Android</p>
              <Link to="/services" className="service-link">Mehr erfahren →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Referenz */}
      <section className="reference section">
        <div className="container">
          <div className="section-title">
            <h2>Referenz</h2>
            <p>Eine App aus unserer eigenen Entwicklung</p>
          </div>
          <div className="reference-card">
            <img
              className="reference-screenshot"
              src="/referenzen/swapmycontact-app.jpg"
              alt="Startbildschirm der App SwapMyContact mit einem QR-Code für das Profil „Firma“"
              width="506"
              height="1100"
              loading="lazy"
            />
            <div className="reference-content">
              <div className="reference-heading">
                <img src="/referenzen/swapmycontact-icon.png" alt="" width="64" height="64" />
                <h3>SwapMyContact</h3>
              </div>
              <p>
                Kontaktdaten weitergeben per QR-Code: App öffnen, Handy hinhalten, fertig. Das
                Gegenüber scannt den Code mit der Kamera und speichert den Kontakt direkt im Adressbuch.
              </p>
              <ul>
                <li>Sie bestimmen, welche Angaben im QR-Code stehen</li>
                <li>Profildaten bleiben auf dem Gerät, ohne Benutzerkonto</li>
                <li>Mehrere Profile mit Premium, zum Beispiel für Beruf, Privates und Verein</li>
              </ul>
              <div className="reference-links">
                <a
                  href="https://play.google.com/store/apps/details?id=com.businesscard2025.swapcontactnew"
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bei Google Play ansehen
                </a>
                <a
                  href="https://swapmycontact.de/"
                  className="btn btn-secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Zur Website
                </a>
              </div>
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

import './About.css'

function About() {
  return (
    <div className="about">
      {/* About Hero */}
      <section className="about-hero section">
        <div className="container">
          <div className="section-title">
            <h1>Über ManoSoftware</h1>
            <p>Ihr Partner für innovative Softwarelösungen</p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="company-story section">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Unsere Geschichte</h2>
              <p>
                ManoSoftware wurde mit der Vision gegründet, Unternehmen durch 
                maßgeschneiderte Softwarelösungen zu transformieren.
              </p>
              <p>
                Wir glauben daran, dass großartige Software das Ergebnis von technischer 
                Exzellenz, kreativem Denken und echter Partnerschaft ist. Jedes Projekt 
                ist für uns eine Gelegenheit, die Grenzen des Möglichen neu zu definieren.
              </p>
            </div>
            <div className="story-image">
              <div className="image-placeholder">
                <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
                  <rect width="400" height="300" fill="#e0f2fe"/>
                  <circle cx="200" cy="150" r="80" fill="#2563eb" opacity="0.3"/>
                  <circle cx="150" cy="120" r="50" fill="#3b82f6" opacity="0.5"/>
                  <circle cx="250" cy="180" r="60" fill="#1e40af" opacity="0.4"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values section" style={{backgroundColor: 'var(--bg-light)'}}>
        <div className="container">
          <div className="section-title">
            <h2>Unsere Werte</h2>
            <p>Die Prinzipien, die uns leiten</p>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🎯</div>
              <h3>Qualität</h3>
              <p>
                Höchste Standards in Code-Qualität, Design und Performance
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">🚀</div>
              <h3>Innovation</h3>
              <p>
                Ständige Weiterentwicklung und Einsatz modernster Technologien
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Vertrauen</h3>
              <p>
                Transparente Kommunikation und verlässliche Zusammenarbeit
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">💪</div>
              <h3>Verantwortung</h3>
              <p>
                Volle Verantwortung für den Erfolg Ihrer Projekte
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats section" style={{backgroundColor: 'var(--primary-color)', color: 'white'}}>
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">150+</div>
              <div className="stat-label">Projekte</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Zufriedene Kunden</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">8+</div>
              <div className="stat-label">Jahre Erfahrung</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">20+</div>
              <div className="stat-label">Team-Mitglieder</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About

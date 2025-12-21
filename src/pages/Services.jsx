import './Services.css'

function Services() {
  return (
    <div className="services-page">
      {/* Services Hero */}
      <section className="services-hero section">
        <div className="container">
          <div className="section-title">
            <h1>Unsere Dienstleistungen</h1>
            <p>Umfassende Softwarelösungen für Ihren Erfolg</p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="main-services section">
        <div className="container">
          <div className="services-list">
            {/* Web Development */}
            <div className="service-detail">
              <div className="service-detail-icon">🌐</div>
              <div className="service-detail-content">
                <h2>Web Development</h2>
                <p className="service-description">
                  Moderne, skalierbare Webanwendungen, die Ihre Nutzer begeistern. 
                  Wir entwickeln mit den neuesten Technologien und Best Practices.
                </p>
                <div className="service-features">
                  <h4>Was wir bieten:</h4>
                  <ul>
                    <li>Single Page Applications (SPA) mit React</li>
                    <li>Progressive Web Apps (PWA)</li>
                    <li>Responsive Design für alle Geräte</li>
                    <li>Performance-Optimierung und SEO</li>
                  </ul>
                </div>
                <div className="tech-stack">
                  <span className="tech-badge">React</span>
                  <span className="tech-badge">Next.js</span>
                  <span className="tech-badge">TypeScript</span>
                  <span className="tech-badge">Node.js</span>
                </div>
              </div>
            </div>

            {/* Mobile Development */}
            <div className="service-detail">
              <div className="service-detail-icon">📱</div>
              <div className="service-detail-content">
                <h2>Mobile App Development</h2>
                <p className="service-description">
                  Native und Cross-Platform Apps für iOS und Android mit erstklassiger 
                  User Experience und Performance.
                </p>
                <div className="service-features">
                  <h4>Was wir bieten:</h4>
                  <ul>
                    <li>Native iOS und Android Apps</li>
                    <li>Cross-Platform mit React Native</li>
                    <li>App Store Optimierung</li>
                    <li>Push-Benachrichtigungen</li>
                    <li>Offline-Funktionalität</li>
                    <li>API-Integration</li>
                  </ul>
                </div>
                <div className="tech-stack">
                  <span className="tech-badge">React Native</span>
                  <span className="tech-badge">Kotlin</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="process section" style={{backgroundColor: 'var(--bg-light)'}}>
        <div className="container">
          <div className="section-title">
            <h2>Unser Entwicklungsprozess</h2>
            <p>Agile Methoden für optimale Ergebnisse</p>
          </div>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>Discovery</h3>
              <p>Anforderungsanalyse und Projektplanung</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>Design</h3>
              <p>UI/UX Design und Prototyping</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>Development</h3>
              <p>Agile Entwicklung in Sprints</p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>Testing</h3>
              <p>Qualitätssicherung und Tests</p>
            </div>
            <div className="process-step">
              <div className="step-number">5</div>
              <h3>Deployment</h3>
              <p>Launch und Go-Live</p>
            </div>
            <div className="process-step">
              <div className="step-number">6</div>
              <h3>Support</h3>
              <p>Wartung und kontinuierliche Verbesserung</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services

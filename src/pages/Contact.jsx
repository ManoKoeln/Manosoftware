import { useState } from 'react'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Hier würde normalerweise die Formular-Daten an ein Backend gesendet
    console.log('Form submitted:', formData)
    setSubmitted(true)
    
    // Reset nach 3 Sekunden
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        service: '',
        message: ''
      })
    }, 3000)
  }

  return (
    <div className="contact-page">
      {/* Contact Hero */}
      <section className="contact-hero section">
        <div className="container">
          <div className="section-title">
            <h1>Kontaktieren Sie uns</h1>
            <p>Lassen Sie uns gemeinsam Ihr nächstes Projekt starten</p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-content section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <h2>Schreiben Sie uns</h2>
              <p className="form-intro">
                Füllen Sie das Formular aus und wir melden uns innerhalb von 24 Stunden bei Ihnen.
              </p>
              
              {submitted && (
                <div className="success-message">
                  <span className="success-icon">✓</span>
                  Vielen Dank für Ihre Nachricht! Wir melden uns bald bei Ihnen.
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Ihr vollständiger Name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">E-Mail *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="ihre.email@beispiel.de"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="company">Unternehmen</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Ihr Unternehmen"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Telefon</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+49 123 456789"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="service">Interessiert an</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option value="">Bitte auswählen</option>
                    <option value="web">Web Development</option>
                    <option value="mobile">Mobile App Development</option>
                    <option value="cloud">Cloud Solutions</option>
                    <option value="enterprise">Enterprise Software</option>
                    <option value="consulting">IT Consulting</option>
                    <option value="design">UI/UX Design</option>
                    <option value="other">Sonstiges</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Ihre Nachricht *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    placeholder="Beschreiben Sie Ihr Projekt oder Ihre Anfrage..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary submit-btn">
                  Nachricht senden
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="contact-info">
              <h2>Kontaktinformationen</h2>
              
              <div className="info-block">
                <div className="info-icon">📍</div>
                <div className="info-content">
                  <h3>Adresse</h3>
                  <p>
                    ManoSoftware GmbH<br />
                    Musterstraße 123<br />
                    10115 Berlin, Deutschland
                  </p>
                </div>
              </div>

              <div className="info-block">
                <div className="info-icon">📧</div>
                <div className="info-content">
                  <h3>E-Mail</h3>
                  <p>
                    <a href="mailto:info@manosoftware.de">info@manosoftware.de</a><br />
                    <a href="mailto:support@manosoftware.de">support@manosoftware.de</a>
                  </p>
                </div>
              </div>

              <div className="info-block">
                <div className="info-icon">📞</div>
                <div className="info-content">
                  <h3>Telefon</h3>
                  <p>
                    <a href="tel:+4930123456789">+49 30 123 456 789</a><br />
                    Mo - Fr: 9:00 - 18:00 Uhr
                  </p>
                </div>
              </div>

              <div className="info-block">
                <div className="info-icon">💬</div>
                <div className="info-content">
                  <h3>Social Media</h3>
                  <div className="social-links">
                    <a href="#" className="social-link">LinkedIn</a>
                    <a href="#" className="social-link">Twitter</a>
                    <a href="#" className="social-link">GitHub</a>
                    <a href="#" className="social-link">Facebook</a>
                  </div>
                </div>
              </div>

              <div className="business-hours">
                <h3>Öffnungszeiten</h3>
                <div className="hours-grid">
                  <span>Montag - Freitag:</span>
                  <span>9:00 - 18:00</span>
                  <span>Samstag:</span>
                  <span>Nach Vereinbarung</span>
                  <span>Sonntag:</span>
                  <span>Geschlossen</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="map-placeholder">
          <div className="map-content">
            <svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
              <rect width="800" height="400" fill="#e0f2fe"/>
              <circle cx="400" cy="200" r="50" fill="#2563eb" opacity="0.3"/>
              <circle cx="400" cy="200" r="30" fill="#2563eb" opacity="0.5"/>
              <circle cx="400" cy="200" r="15" fill="#2563eb"/>
              <text x="400" y="280" textAnchor="middle" fill="#1f2937" fontSize="24" fontWeight="bold">
                ManoSoftware GmbH
              </text>
              <text x="400" y="310" textAnchor="middle" fill="#6b7280" fontSize="16">
                Musterstraße 123, 10115 Berlin
              </text>
            </svg>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact

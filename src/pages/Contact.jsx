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
    const serviceSelect = e.target.elements.service
    const service = formData.service && serviceSelect.options[serviceSelect.selectedIndex].text
    const lines = [
      `Name: ${formData.name}`,
      `E-Mail: ${formData.email}`,
      formData.company && `Unternehmen: ${formData.company}`,
      formData.phone && `Telefon: ${formData.phone}`,
      service && `Interessiert an: ${service}`
    ].filter(Boolean)
    const body = `${lines.join('\n')}\n\n${formData.message}`.replace(/\r?\n/g, '\r\n')
    const subject = `Anfrage von ${formData.name}`

    window.location.href =
      `mailto:info@manosoftware.de?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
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
                Füllen Sie das Formular aus. Beim Absenden öffnet sich Ihr E-Mail-Programm mit der
                fertigen Nachricht. Wir melden uns innerhalb von 24 Stunden bei Ihnen.
              </p>
              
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
                  Im E-Mail-Programm öffnen
                </button>

                {submitted && (
                  <p className="mail-hint" role="status">
                    Bitte senden Sie die Nachricht jetzt in Ihrem E-Mail-Programm ab. Hat sich keines
                    geöffnet? Dann schreiben Sie uns direkt an{' '}
                    <a href="mailto:info@manosoftware.de">info@manosoftware.de</a>.
                  </p>
                )}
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
                    ManoSoftware<br />
                    Sterntalerweg 13<br />
                    51469 Bergisch Gladbach, Deutschland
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
                    <a href="tel:+491758837226">+49 175 8837226</a><br />
                    Mo - Fr: 9:00 - 18:00 Uhr
                  </p>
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
                ManoSoftware
              </text>
              <text x="400" y="310" textAnchor="middle" fill="#6b7280" fontSize="16">
                Sterntalerweg 13, 51469 Bergisch Gladbach
              </text>
            </svg>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact

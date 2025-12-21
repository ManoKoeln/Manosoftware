import { useState } from 'react'
import './Portfolio.css'

function Portfolio() {
  const [filter, setFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'web',
      description: 'Moderne Online-Shopping-Plattform mit über 10.000 Produkten',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: '🛒'
    },
    {
      id: 2,
      title: 'Fitness Tracking App',
      category: 'mobile',
      description: 'Mobile App für Fitness-Tracking und Workout-Planung',
      tech: ['React Native', 'Firebase', 'Redux'],
      image: '💪'
    },
    {
      id: 3,
      title: 'Cloud HR System',
      category: 'enterprise',
      description: 'Umfassendes HR-Management-System für mittelständische Unternehmen',
      tech: ['Angular', '.NET', 'Azure', 'SQL Server'],
      image: '👥'
    },
    {
      id: 4,
      title: 'Restaurant Booking',
      category: 'web',
      description: 'Reservierungssystem für Restaurantketten',
      tech: ['Vue.js', 'Express', 'PostgreSQL'],
      image: '🍽️'
    },
    {
      id: 5,
      title: 'Banking App',
      category: 'mobile',
      description: 'Sichere Mobile-Banking-Lösung mit biometrischer Authentifizierung',
      tech: ['Flutter', 'Dart', 'AWS'],
      image: '🏦'
    },
    {
      id: 6,
      title: 'Logistics Dashboard',
      category: 'enterprise',
      description: 'Echtzeit-Dashboard für Logistik und Lieferkettenmanagement',
      tech: ['React', 'Python', 'Docker', 'Kubernetes'],
      image: '📦'
    },
    {
      id: 7,
      title: 'Social Media Platform',
      category: 'web',
      description: 'Soziales Netzwerk für kreative Professionals',
      tech: ['Next.js', 'GraphQL', 'Redis', 'AWS'],
      image: '📱'
    },
    {
      id: 8,
      title: 'Healthcare Portal',
      category: 'enterprise',
      description: 'Patientenportal mit Terminverwaltung und Videosprechstunde',
      tech: ['React', 'Java Spring', 'MySQL'],
      image: '🏥'
    },
    {
      id: 9,
      title: 'Travel Booking App',
      category: 'mobile',
      description: 'All-in-One Reise-App für Flüge, Hotels und Aktivitäten',
      tech: ['React Native', 'Node.js', 'MongoDB'],
      image: '✈️'
    }
  ]

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter)

  return (
    <div className="portfolio-page">
      {/* Portfolio Hero */}
      <section className="portfolio-hero section">
        <div className="container">
          <div className="section-title">
            <h1>Unsere Projekte</h1>
            <p>Erfolgreiche Projekte, die wir mit unseren Kunden realisiert haben</p>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="portfolio-content section">
        <div className="container">
          <div className="portfolio-filter">
            <button 
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              Alle Projekte
            </button>
            <button 
              className={`filter-btn ${filter === 'web' ? 'active' : ''}`}
              onClick={() => setFilter('web')}
            >
              Web Development
            </button>
            <button 
              className={`filter-btn ${filter === 'mobile' ? 'active' : ''}`}
              onClick={() => setFilter('mobile')}
            >
              Mobile Apps
            </button>
            <button 
              className={`filter-btn ${filter === 'enterprise' ? 'active' : ''}`}
              onClick={() => setFilter('enterprise')}
            >
              Enterprise
            </button>
          </div>

          {/* Projects Grid */}
          <div className="projects-grid">
            {filteredProjects.map(project => (
              <div key={project.id} className="project-card">
                <div className="project-image">
                  <div className="project-icon">{project.image}</div>
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((tech, index) => (
                      <span key={index} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="portfolio-stats section" style={{backgroundColor: 'var(--bg-light)'}}>
        <div className="container">
          <div className="section-title">
            <h2>Projekte in Zahlen</h2>
          </div>
          <div className="stats-grid">
            <div className="stat-box">
              <div className="stat-icon">🚀</div>
              <div className="stat-number">150+</div>
              <div className="stat-text">Erfolgreiche Projekte</div>
            </div>
            <div className="stat-box">
              <div className="stat-icon">⭐</div>
              <div className="stat-number">98%</div>
              <div className="stat-text">Kundenzufriedenheit</div>
            </div>
            <div className="stat-box">
              <div className="stat-icon">⏱️</div>
              <div className="stat-number">95%</div>
              <div className="stat-text">Pünktliche Lieferung</div>
            </div>
            <div className="stat-box">
              <div className="stat-icon">🏆</div>
              <div className="stat-number">25+</div>
              <div className="stat-text">Auszeichnungen</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials section">
        <div className="container">
          <div className="section-title">
            <h2>Was unsere Kunden sagen</h2>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-rating">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "ManoSoftware hat unsere E-Commerce-Plattform in Rekordzeit entwickelt. 
                Die Qualität und Professionalität sind herausragend!"
              </p>
              <div className="testimonial-author">
                <strong>Maria Schmidt</strong>
                <span>CEO, ShopExpress GmbH</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-rating">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "Exzellente Beratung und technische Umsetzung. Das Team hat unsere 
                Anforderungen perfekt verstanden und umgesetzt."
              </p>
              <div className="testimonial-author">
                <strong>Thomas Bauer</strong>
                <span>CTO, FinTech Solutions</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-rating">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "Die entwickelte Mobile App übertrifft alle Erwartungen. 
                Sehr empfehlenswert für anspruchsvolle Projekte!"
              </p>
              <div className="testimonial-author">
                <strong>Lisa Wagner</strong>
                <span>Product Manager, HealthTech AG</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Portfolio

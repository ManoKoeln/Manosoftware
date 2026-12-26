import { Link } from 'react-router-dom'
import './Datenschutz.css'

function Nutzungsbedingungen() {
  return (
    <div className="nutzungsbedingungen-page">
      <section className="legal-hero section">
        <div className="container">
          <div className="section-title">
            <h1>Nutzungs&shy;bedingungen</h1>
          </div>
        </div>
      </section>

      <section className="legal-content section">
        <div className="container">
          <div className="legal-text">
            <p>Stand: 26. Dezember 2026</p>

            <h2>1. Geltungsbereich</h2>
            <p>
              Diese Bedingungen gelten für die Nutzung der Website manosoftware.de. Anbieter ist
              Matthias Nowack, ManoSoftware (siehe <Link to="/impressum">Impressum</Link>).
            </p>
            <p>
              Für Aufträge über Softwareentwicklung und Beratung gelten unsere{' '}
              <Link to="/agb">AGB</Link>. Für unsere Apps gelten eigene Bedingungen:
            </p>
            <ul>
              <li><a href="/kerze/nutzungsbedingungen.html">Nutzungsbedingungen der App Kerze</a></li>
              <li>
                <a href="https://swapmycontact.de/terms.html" target="_blank" rel="noopener noreferrer">
                  Nutzungsbedingungen der App SwapMyContact
                </a>
              </li>
            </ul>

            <h2>2. Angebot der Website</h2>
            <p>
              Die Website informiert über ManoSoftware, unsere Leistungen und unsere Apps. Die Nutzung
              ist kostenlos und ohne Registrierung möglich. Die Darstellung unserer Leistungen ist
              kein verbindliches Angebot. Ein Vertrag entsteht erst durch eine gesonderte Vereinbarung.
            </p>

            <h2>3. Zulässige Nutzung</h2>
            <p>
              Sie dürfen die Website nicht missbräuchlich verwenden. Dazu gehören insbesondere Angriffe
              auf ihre Sicherheit oder Verfügbarkeit und das Übermitteln von Schadsoftware.
            </p>

            <h2>4. Urheberrecht und Marken</h2>
            <p>
              Texte, Bilder, Grafiken und Logos auf dieser Website sind geschützt, soweit das Gesetz
              dies vorsieht. Eine Verwendung über die gesetzlich erlaubten Fälle hinaus braucht unsere
              vorherige Zustimmung. Genannte Marken anderer Unternehmen gehören ihren jeweiligen
              Inhabern.
            </p>

            <h2>5. Verfügbarkeit und Inhalte</h2>
            <p>
              Wir pflegen die Inhalte sorgfältig, können aber nicht zusichern, dass sie jederzeit
              vollständig und aktuell sind. Wir können die Website ändern, unterbrechen oder
              einstellen.
            </p>

            <h2>6. Externe Links</h2>
            <p>
              Für Inhalte verlinkter Websites sind deren Betreiber verantwortlich. Werden uns
              Rechtsverletzungen bekannt, entfernen wir den betreffenden Link umgehend.
            </p>

            <h2>7. Haftung</h2>
            <ul>
              <li>
                Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei Verletzung von
                Leben, Körper oder Gesundheit und nach dem Produkthaftungsgesetz.
              </li>
              <li>
                Bei einfacher Fahrlässigkeit haften wir sonst nur für die Verletzung wesentlicher
                Pflichten, auf deren Einhaltung Sie vertrauen dürfen. Die Haftung ist dann auf den
                typischen, vorhersehbaren Schaden begrenzt.
              </li>
              <li>Im Übrigen ist die Haftung ausgeschlossen.</li>
            </ul>

            <h2>8. Datenschutz</h2>
            <p>
              Wie wir mit Daten umgehen, steht in unserer{' '}
              <Link to="/datenschutz">Datenschutzerklärung</Link>.
            </p>

            <h2>9. Änderungen</h2>
            <p>
              Wir können diese Bedingungen für die künftige Nutzung anpassen. Es gilt die Fassung, die
              bei Ihrem Besuch auf dieser Seite veröffentlicht ist.
            </p>

            <h2>10. Anwendbares Recht</h2>
            <p>
              Es gilt deutsches Recht. Wenn Sie Verbraucher sind, bleiben zwingende Schutzvorschriften
              des Staates bestehen, in dem Sie Ihren gewöhnlichen Aufenthalt haben. Für
              Streitigkeiten gelten die gesetzlichen Gerichtsstände.
            </p>

            <h2>11. Kontakt</h2>
            <p>
              Fragen zu diesen Bedingungen beantworten wir unter{' '}
              <a href="mailto:info@manosoftware.de">info@manosoftware.de</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Nutzungsbedingungen

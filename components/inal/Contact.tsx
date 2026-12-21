export default function Contact() {
  return (
    <section id="kontakt" className="light">
      <div className="shell">
        <h2>Kontakt &amp; Anfahrt</h2>
        <div className="contact-grid">
          <div>
            <h3>
              <svg>
                <use href="#tel" />
              </svg>
              Werkstatt
            </h3>
            <a className="number" href="tel:+498935657285">
              089 356 572 85
            </a>
            <a className="textlink" href="mailto:rengin-al@gmx.de">
              rengin-al@gmx.de
            </a>
          </div>
          <div>
            <h3>
              <svg>
                <use href="#clock" />
              </svg>
              Öffnungszeiten
            </h3>
            <p>Montag bis Freitag</p>
            <p>
              08:00 – 12:00 Uhr
              <br />
              13:00 – 17:00 Uhr
            </p>
          </div>
          <div>
            <h3>
              <svg>
                <use href="#pin" />
              </svg>
              Adresse
            </h3>
            <address>
              Tagetesstraße 7<br />
              80935 München
            </address>
            <a
              className="textlink"
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.google.com/maps/dir/?api=1&amp;destination=Tagetesstra%C3%9Fe+7%2C+80935+M%C3%BCnchen"
            >
              Route in Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

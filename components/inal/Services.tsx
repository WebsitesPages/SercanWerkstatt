import { asset } from '@/lib/inal/asset'

export default function Services() {
  return (
    <section id="leistungen" className="light">
      <div className="shell offerings">
        <div className="service-lead">
          <h2>Leistungen</h2>
          <div className="options">
            <details name="angebote" open>
              <summary>
                <svg>
                  <use href="#bodywork" />
                </svg>
                Unfallinstandsetzung
                <svg>
                  <use href="#chevron" />
                </svg>
              </summary>
              <div className="service-text">
                <p>
                  Wir helfen bei der Abholung, bei Gutachten und bei Fragen zur Versicherung. Nach einem
                  Aufprall prüfen wir bei Bedarf auch die Achsen und vermessen den Rahmen.
                </p>
                <a className="textlink" href="#werkstatt">
                  Reparatur am BMW ansehen
                </a>
                <img src={asset('blech.webp')} alt="Schweißarbeiten an einem Radlauf" loading="lazy" />
              </div>
            </details>
            <details name="angebote">
              <summary>
                <svg>
                  <use href="#spray" />
                </svg>
                Lackierung &amp; Smart Repair
                <svg>
                  <use href="#chevron" />
                </svg>
              </summary>
              <div className="service-text">
                <p>
                  Kleine Kratzer und Dellen lassen sich oft punktuell beheben. Für die Lackierung messen
                  wir den Farbton am Fahrzeug und mischen ihn mit Wasserbasislacken von Lesonal nach.
                </p>
                <a className="textlink" href="#galerie" data-category="Lack">
                  Lackierungen ansehen
                </a>
                <img
                  src={asset('lack.webp')}
                  alt="Spritzpistole beim Lackieren einer Tür"
                  loading="lazy"
                />
              </div>
            </details>
            <details name="angebote">
              <summary>
                <svg>
                  <use href="#tire" />
                </svg>
                Felgen &amp; Reifen
                <svg>
                  <use href="#chevron" />
                </svg>
              </summary>
              <div className="service-text">
                <p>
                  Nach einem Bordsteinkontakt prüfen wir, ob sich die Felge aufarbeiten lässt. Je nach
                  Oberfläche kommen Polieren, Lackieren oder Glanzdrehen infrage. Zum Saisonwechsel
                  montieren wir Ihre Sommer- oder Winterräder.
                </p>
                <a className="textlink" href="#galerie" data-category="Felgen">
                  Felgen ansehen
                </a>
                <img
                  src={asset('work10.webp')}
                  alt="Aufgereihte Leichtmetallfelgen in der Lackierkabine"
                  loading="lazy"
                />
              </div>
            </details>
            <details name="angebote">
              <summary>
                <svg>
                  <use href="#tool" />
                </svg>
                Wartung &amp; Reparatur
                <svg>
                  <use href="#chevron" />
                </svg>
              </summary>
              <div className="service-text">
                <p>
                  Wir führen Inspektionen und Ölwechsel durch, prüfen Bremsen und warten Klimaanlagen.
                  Den Termin für die Haupt- und Abgasuntersuchung können Sie telefonisch mit uns
                  abstimmen.
                </p>
                <img
                  src={asset('disc.webp')}
                  alt="Bremsanlage bei abgenommenem Vorderrad"
                  loading="lazy"
                />
              </div>
            </details>
            <details name="angebote">
              <summary>
                <svg>
                  <use href="#wrap" />
                </svg>
                Folierung &amp; Scheibentönung
                <svg>
                  <use href="#chevron" />
                </svg>
              </summary>
              <div className="service-text">
                <p>
                  Transparente Lackschutzfolie schützt besonders beanspruchte Stellen wie die
                  Frontschürze. Wir folieren auch ganze Fahrzeuge, bringen Firmenbeschriftungen an und
                  tönen Scheiben.
                </p>
                <img
                  src={asset('folie.webp')}
                  alt="Lackschutzfolie an der Fahrzeugfront"
                  loading="lazy"
                />
              </div>
            </details>
            <details name="angebote">
              <summary>
                <svg>
                  <use href="#wash" />
                </svg>
                Fahrzeugaufbereitung
                <svg>
                  <use href="#chevron" />
                </svg>
              </summary>
              <div className="service-text">
                <p>
                  Wir reinigen Polster, Leder, Dachhimmel und Felgen und entfernen Tierhaare. Auf Wunsch
                  schützen wir den frisch polierten Lack mit Wachs oder einer Nano- oder
                  Keramikversiegelung.
                </p>
                <a className="textlink" href="#vergleich" data-example="teppich">
                  Fußraum vor und nach der Reinigung
                </a>
                <img src={asset('pflege.webp')} alt="Poliermaschine auf der Motorhaube" loading="lazy" />
              </div>
            </details>
          </div>
        </div>
        <div id="service-photo" aria-hidden="true">
          <img src={asset('blech.webp')} alt="" loading="lazy" />
        </div>
      </div>
    </section>
  )
}

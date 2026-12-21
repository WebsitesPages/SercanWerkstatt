import { asset } from '@/lib/inal/asset'

export default function Gallery() {
  return (
    <section id="galerie" aria-labelledby="gallery-title">
      <div className="shell">
        <div className="gallery-head">
          <h2 id="gallery-title">Galerie</h2>
          <div className="filters" role="group" aria-label="Bilder nach Leistung filtern">
            <button data-filter="Alle" aria-pressed="true">
              Alle
            </button>
            <button data-filter="Karosserie" aria-pressed="false">
              Karosserie
            </button>
            <button data-filter="Lack" aria-pressed="false">
              Lack
            </button>
            <button data-filter="Felgen" aria-pressed="false">
              Felgen
            </button>
            <button data-filter="Aufbereitung" aria-pressed="false">
              <span>Aufbereitung</span>
            </button>
          </div>
        </div>
        <div className="showroom">
          <div className="turntable" data-vehicle="audi" data-total="7">
            <div className="turn-photo">
              <div className="orbit interactive">
                <div
                  className="angles"
                  role="slider"
                  tabIndex={0}
                  aria-label="Audi e-tron GT drehen"
                  aria-valuemin={1}
                  aria-valuenow={1}
                  aria-valuemax={7}
                >
                  <img
                    src={asset('projekte/audi1.webp')}
                    loading="lazy"
                    draggable={false}
                    alt="Schwarzer Audi e-tron GT schräg von vorne"
                  />
                </div>
                <span className="tag tag-left">
                  <svg>
                    <use href="#rotate" />
                  </svg>
                  360°<span className="rotate-hint">Zum Drehen ziehen</span>
                </span>
                <button
                  className="enlarge"
                  aria-label="Audi e-tron GT vergrößern"
                  aria-haspopup="dialog"
                >
                  <svg>
                    <use href="#expand" />
                  </svg>
                </button>
                <div className="dots" role="group" aria-label="Blickwinkel auswählen"></div>
              </div>
            </div>
            <div className="model">
              <h3>Audi e-tron GT</h3>
              <span className="angle-count">1 / 7</span>
            </div>
          </div>
          <div className="turntable" data-vehicle="bmw" data-total="5">
            <div className="turn-photo">
              <div className="orbit interactive">
                <div
                  className="angles"
                  role="slider"
                  tabIndex={0}
                  aria-label="BMW M4 Competition drehen"
                  aria-valuemin={1}
                  aria-valuenow={1}
                  aria-valuemax={5}
                >
                  <img
                    src={asset('projekte/bmw1.webp')}
                    loading="lazy"
                    draggable={false}
                    alt="Gelber BMW M4 Competition schräg von vorne"
                  />
                </div>
                <span className="tag tag-left">
                  <svg>
                    <use href="#rotate" />
                  </svg>
                  360°<span className="rotate-hint">Zum Drehen ziehen</span>
                </span>
                <button
                  className="enlarge"
                  aria-label="BMW M4 Competition vergrößern"
                  aria-haspopup="dialog"
                >
                  <svg>
                    <use href="#expand" />
                  </svg>
                </button>
                <div className="dots" role="group" aria-label="Blickwinkel auswählen"></div>
              </div>
            </div>
            <div className="model">
              <h3>BMW M4 Competition</h3>
              <span className="angle-count">1 / 5</span>
            </div>
          </div>
        </div>
        <div className="film">
          <div id="photos" role="region" aria-label="Werkstattfotos" tabIndex={0}>
            <noscript>
              <img src={asset('work8.webp')} loading="lazy" alt="Silberner BMW-Oldtimer" />
              <img loading="lazy" src={asset('work4.webp')} alt="Dachlackierung" />
            </noscript>
          </div>
          <div className="pager">
            <button id="backward" aria-label="Vorige Fotos" aria-controls="photos">
              Zurück
            </button>
            <div className="rail" aria-hidden="true">
              <i></i>
            </div>
            <button id="forward" aria-label="Weitere Fotos" aria-controls="photos">
              Weiter
            </button>
          </div>
          <span className="assist" role="status" id="matches"></span>
        </div>
      </div>
    </section>
  )
}

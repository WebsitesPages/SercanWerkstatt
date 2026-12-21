import { asset } from '@/lib/inal/asset'

export default function Comparison() {
  return (
    <section id="vergleich" aria-labelledby="compare-title">
      <div className="shell before-after">
        <h2 id="compare-title">
          Vorher <br />
          <em>&amp; Nachher</em>
        </h2>
        <div className="compare-wrap">
          <div id="comparison" className="interactive">
            <div className="split">
              <div className="pair" data-job="seite">
                <img
                  loading="lazy"
                  decoding="async"
                  src={asset('projekte/seite-nachher.webp')}
                  alt="BMW 5er mit instand gesetzter Fahrerseite"
                />
                <div className="before">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={asset('projekte/seite-vorher.webp')}
                    alt="BMW 5er mit eingedrückten Türen und beschädigter Seitenwand"
                  />
                </div>
              </div>
              <span className="tag tag-left">Vorher</span>
              <span className="tag tag-right">Nachher</span>
              <div className="divider" aria-hidden="true">
                <span>
                  <svg>
                    <use href="#grip" />
                  </svg>
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                defaultValue="61"
                aria-label="Vorher und nachher vergleichen"
                aria-describedby="compare-tip"
              />
            </div>
            <button className="enlarge" aria-label="Vergleich vergrößern" aria-haspopup="dialog">
              <svg>
                <use href="#expand" />
              </svg>
            </button>
          </div>
        </div>
        <p className="tip" id="compare-tip">
          Zum Vergleichen den Regler verschieben.
        </p>
        <div className="jobs" role="group" aria-label="Motiv auswählen">
          <button aria-pressed="true" data-job="seite">
            <img src={asset('projekte/mini-seite-vorher.webp')} alt="" />
            <span>
              BMW 5er<small>Unfallschaden an der Fahrerseite</small>
            </span>
          </button>
          <button aria-pressed="false" data-job="tuer">
            <img loading="lazy" src={asset('projekte/mini-tuer-vorher.webp')} alt="" />
            <span>
              Tür &amp; Radlauf<small>Karosserie und Lack hinten rechts</small>
            </span>
          </button>
          <button aria-pressed="false" data-job="teppich">
            <img loading="lazy" src={asset('projekte/mini-teppich-vorher.webp')} alt="" />
            <span>
              Fußraum<small>Reinigung von Teppich und Fußmatte</small>
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}

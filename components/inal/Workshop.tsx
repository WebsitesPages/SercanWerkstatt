import { asset } from '@/lib/inal/asset'

export default function Workshop() {
  return (
    <section id="werkstatt" aria-labelledby="job-title">
      <div className="shell">
        <div className="workshop">
          <div className="case-copy">
            <div className="label">Aus der Werkstatt</div>
            <h2 id="job-title">
              Eine neue <br />
              Seitenwand <br />
              für den BMW
            </h2>
            <div className="steps" role="group" aria-label="Reparaturschritt">
              <button aria-pressed="true" data-photo="5">
                Ausbau
              </button>
              <button aria-pressed="false" data-photo="3">
                Einbau
              </button>
              <button aria-pressed="false" data-photo="6">
                Ergebnis
              </button>
            </div>
            <div className="step-copy" aria-live="polite">
              <p>
                Um die beschädigte Seitenwand hinten rechts herauszutrennen, haben wir Rad, Rückleuchte,
                Seitenscheibe und Stoßfänger ausgebaut.
              </p>
              <p hidden>
                Das schwarze Blech ist die neue Seitenwand. Beim Einpassen haben wir die Spaltmaße an der
                hinteren Tür und den Sitz der Rückleuchte geprüft.
              </p>
              <p hidden>
                Die Seitenwand ist jetzt in Wagenfarbe lackiert. Scheibe, Rückleuchte, Stoßfänger und Rad
                sitzen wieder an ihrem Platz.
              </p>
            </div>
          </div>
          <button id="case-photo" className="zoom" data-photo="5" aria-label="Reparaturfoto vergrößern">
            <img
              src={asset('work5.webp')}
              alt="Weißer BMW mit ausgebauter Seitenwand"
              loading="lazy"
              width="1024"
              height="768"
            />
            <span>
              <svg>
                <use href="#expand" />
              </svg>
            </span>
          </button>
        </div>
        <div className="process">
          <h3>So läuft eine Unfallreparatur ab</h3>
          <ol>
            <li>
              <svg>
                <use href="#tel" />
              </svg>
              <h4>Erster Anruf</h4>
              <p>
                Was ist passiert und wo steht das Auto? Wenn Sie es nicht selbst bringen können, klären
                wir die Abholung.
              </p>
            </li>
            <li>
              <svg>
                <use href="#checkcar" />
              </svg>
              <h4>Begutachtung</h4>
              <p>
                Wir prüfen den Schaden am Fahrzeug und besprechen mit Ihnen, welche Teile wir richten und
                welche wir ersetzen.
              </p>
            </li>
            <li>
              <svg>
                <use href="#tool" />
              </svg>
              <h4>Reparatur</h4>
              <p>
                Nach Ihrer Freigabe setzen wir die Karosserie instand und stimmen den Lack auf den
                Farbton Ihres Autos ab.
              </p>
            </li>
            <li>
              <svg>
                <use href="#key" />
              </svg>
              <h4>Übergabe</h4>
              <p>
                Wenn Sie Ihr Auto abholen, zeigen wir Ihnen direkt am Fahrzeug, was wir repariert haben.
              </p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}

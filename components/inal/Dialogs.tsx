export default function Dialogs() {
  return (
    <>
      <dialog id="focus-photo" aria-labelledby="focus-title">
        <div className="viewbar">
          <h3 id="focus-title"></h3>
          <button className="exit" aria-label="Großansicht schließen">
            <svg>
              <use href="#x" />
            </svg>
          </button>
        </div>
        <div id="focus-target"></div>
        <div className="viewbar">
          <button id="focus-prev">Zurück</button>
          <p aria-live="polite"></p>
          <button id="focus-next">Weiter</button>
        </div>
      </dialog>
      <dialog id="viewer" aria-label="Fotos aus der Werkstatt">
        <div className="viewbar">
          <span id="position"></span>
          <button className="exit" aria-label="Foto schließen">
            <svg>
              <use href="#x" />
            </svg>
          </button>
        </div>
        <div className="frame">
          <img alt="" />
        </div>
        <div className="viewbar">
          <button id="prev">Zurück</button>
          <p aria-live="polite"></p>
          <button id="next">Weiter</button>
        </div>
      </dialog>
      <dialog className="legal" id="impressum" aria-labelledby="imprint-title">
        <button className="exit" aria-label="Schließen">
          <svg>
            <use href="#x" />
          </svg>
        </button>
        <h2 id="imprint-title">Impressum</h2>
        <h3>INAL Unfallinstandsetzung &amp; Fahrzeuglackierung</h3>
        <p>
          Sermin Inal
          <br />
          Tagetesstraße 7<br />
          80935 München
        </p>
        <p>
          Telefon <a href="tel:+498935657285">089 356 572 85</a>
          <br />
          Telefax 089 356 572 86
          <br />
          E-Mail <a href="mailto:rengin-al@gmx.de">rengin-al@gmx.de</a>
        </p>
        <p>
          Umsatzsteuer-ID DE265764096
          <br />
          Kraftfahrzeugtechniker-Handwerk, Deutschland
          <br />
          Zuständig ist die Handwerkskammer
        </p>
        <p>
          Der Betrieb nimmt nicht an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
          teil.
        </p>
        <a
          className="textlink"
          href="http://www.rengin-al.de/index.php/impressum-datenschutz"
          target="_blank"
          rel="noopener noreferrer"
        >
          Anbieterangaben von INAL
        </a>
      </dialog>
      <dialog className="legal" id="datenschutz" aria-labelledby="privacy-title">
        <button className="exit" aria-label="Schließen">
          <svg>
            <use href="#x" />
          </svg>
        </button>
        <h2 id="privacy-title">Datenschutz</h2>
        <h3>Besuch der Website</h3>
        <p>
          Beim Abruf dieser Seite erhält der Hostingdienst technische Angaben wie Ihre IP-Adresse und die
          angeforderte Datei. Die Seite selbst bindet keine Werbe- oder Analysedienste ein. Bilder und
          Schriften werden direkt mit der Seite geladen.
        </p>
        <h3>Kontakt und Anfahrt</h3>
        <p>
          Die Telefon- und E-Mail-Links öffnen die passende App auf Ihrem Gerät. Erst wenn Sie anrufen
          oder eine E-Mail absenden, erreichen Ihre Angaben die Werkstatt. Die Routenplanung öffnet
          Google Maps erst nach einem Klick. Dort gelten die{' '}
          <a href="https://policies.google.com/privacy?hl=de" rel="noopener noreferrer" target="_blank">
            Datenschutzhinweise von Google
          </a>
          .
        </p>
        <h3>Kontakt zum Betrieb</h3>
        <p>
          Sermin Inal, Tagetesstraße 7, 80935 München
          <br />
          <a href="mailto:rengin-al@gmx.de">rengin-al@gmx.de</a>
        </p>
        <a
          className="textlink"
          href="http://www.rengin-al.de/index.php/impressum-datenschutz"
          target="_blank"
          rel="noopener noreferrer"
        >
          Datenschutzhinweise von INAL
        </a>
      </dialog>
    </>
  )
}

import { asset } from '@/lib/inal/asset'

export default function Header() {
  return (
    <>
      <a className="skip" href="#leistungen">
        Direkt zu den Leistungen
      </a>
      <header className="top">
        <div className="shell bar">
          <a className="brand" href="#start" aria-label="INAL – Startseite">
            <img src={asset('inal.jpg')} alt="INAL" width="380" height="100" />
          </a>
          <nav id="nav" aria-label="Hauptnavigation">
            <a href="#start" aria-current="location">
              Start
            </a>
            <a href="#vergleich">Vorher &amp; Nachher</a>
            <a href="#leistungen">Leistungen</a>
            <a href="#werkstatt">Werkstatt</a>
            <a href="#galerie">Galerie</a>
            <a href="#kontakt">Kontakt</a>
          </nav>
          <a className="call" href="tel:+498935657285" aria-label="INAL anrufen, 089 356 572 85">
            <svg>
              <use href="#tel" />
            </svg>
            <span>089 356 572 85</span>
          </a>
          <button id="menu" aria-label="Menü öffnen" aria-controls="nav" aria-expanded="false">
            <i></i>
            <i></i>
          </button>
        </div>
      </header>
    </>
  )
}

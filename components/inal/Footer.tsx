import { asset } from '@/lib/inal/asset'

export default function Footer() {
  return (
    <footer>
      <div className="shell foot">
        <a className="brand" href="#start" aria-label="INAL – zurück zum Seitenanfang">
          <img src={asset('inal.jpg')} alt="INAL" width="380" height="100" />
        </a>
        <span>© INAL München</span>
        <noscript>
          <a href="http://www.rengin-al.de/index.php/impressum-datenschutz">
            Impressum &amp; Datenschutz
          </a>
        </noscript>
        <button data-legal="impressum">Impressum</button>
        <button data-legal="datenschutz">Datenschutz</button>
      </div>
    </footer>
  )
}

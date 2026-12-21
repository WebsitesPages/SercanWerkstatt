import { asset } from '@/lib/inal/asset'

export default function CarStory() {
  return (
    <div id="start">
      <div className="stage">
        <div className="media" aria-hidden="true">
          <div className="car">
            <img id="closed" src={asset('blau.webp')} alt="" width="1672" height="941" />
            <img id="base" src={asset('engine.webp')} alt="" width="1672" height="941" />
            <canvas width="1672" height="941" id="hood"></canvas>
            <div id="primer">
              <img src={asset('closed.webp')} fetchPriority="high" alt="" width="1672" height="941" />
              <div id="impact">
                <img src={asset('damage.webp')} alt="" width="1672" height="941" />
              </div>
            </div>
            <div className="reflection"></div>
          </div>
          <div className="detail" id="brake">
            <img src={asset('disc.webp')} width="1254" height="1254" alt="" />
            <div className="arch-shadow"></div>
            <div className="wheel">
              <img src={asset('rim.webp')} width="1254" height="1254" alt="" />
            </div>
          </div>
          <div className="detail" id="oil">
            <img src={asset('oil.webp')} alt="" />
            <div id="flow"></div>
            <i className="stream"></i>
            <i className="drop"></i>
          </div>
        </div>
        <div className="shade"></div>
        <div className="shell story">
          <div className="copy">
            <div className="label">München · Seit 2005</div>
            <h1>
              Karosserie
              <br />
              <em>&amp; Lack.</em>
            </h1>
            <p>Unfallinstandsetzung, Fahrzeuglackierung und Kfz-Service im Münchner Norden.</p>
          </div>
          <div className="baseline">
            <div className="scroll" aria-hidden="true">
              <i></i>Scrollen
            </div>
            <div className="ruler" aria-hidden="true">
              <i></i>
            </div>
            <a className="peek" href="#vergleich">
              <span aria-hidden="true">
                <img src={asset('projekte/mini-seite-nachher.webp')} alt="" />
                <img src={asset('projekte/mini-seite-vorher.webp')} alt="" />
              </span>
              Vorher &amp; Nachher
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

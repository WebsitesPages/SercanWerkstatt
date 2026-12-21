# INAL München

Die Seite wird mit Next.js 14 und React 18 statisch für [GitHub Pages](https://websitespages.github.io/SercanWerkstatt/) gebaut. Bilder und Schriften liegen im Projekt. Für die Kontaktaufnahme stehen Telefon, E-Mail und ein Link zur Routenplanung bereit.

## Lokal starten

Mit der im GitHub-Workflow verwendeten Node-Version 20 im Projektordner ausführen.

```sh
npm ci
npm run dev
```

Die lokale Seite ist unter [localhost:3000/SercanWerkstatt/](http://localhost:3000/SercanWerkstatt/) erreichbar.

## Änderungen prüfen

```sh
npm run build
```

Der Export liegt in `out/`. Bei einer lokalen Vorschau des Exports muss dieses Verzeichnis unter `/SercanWerkstatt/` erreichbar sein. Den Pfad legt `next.config.mjs` fest. Die Funktion `asset()` in `lib/inal/asset.ts` verwendet denselben Pfad für nachgeladene Fotos und die Motorhaube.

- Unter `#start` vorwärts und rückwärts scrollen. Die Haube soll sich vor dem Radwechsel schließen.
- Unter `#vergleich` alle drei Motive aufrufen und den Regler auch in der Großansicht bewegen.
- Unter `#galerie` beide Fahrzeuge drehen, eine Kategorie auswählen und die Fotos durchblättern.
- Unter `#kontakt` die Telefon-, E-Mail- und Anfahrtslinks kontrollieren.

## Dateien bearbeiten

| Bereich | Dateien |
| --- | --- |
| Reihenfolge, Metadaten und strukturierte Daten | `app/page.tsx`, `app/layout.tsx` |
| Texte, Kontaktdaten und Seitenelemente | `components/inal/` |
| Gestaltung und mobile Ansichten | `app/inal.css`, `app/projekte.css` |
| Scrollanimation und Motorhaube | `lib/inal/animation.js`, `hood.js`, `mesh.js` |
| Bildvergleich und Fahrzeugansichten | `lib/inal/projekte.js` |
| Navigation, Galerie und Dialoge | `lib/inal/app.js` |
| Bilder und Schriftlizenz | `public/inal/` |

## Veröffentlichung

Der Workflow in `.github/workflows/deploy.yml` baut bei einem Push auf `main` die Seite und veröffentlicht den Inhalt von `out/`. Auf einem Arbeitsbranch können Änderungen vor der Veröffentlichung geprüft werden. Der Workflow lässt sich auch manuell auslösen.

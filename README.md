# vanilla-js-portfolio-spa_UA

Eigene Single-Page-Application ohne Frameworks (HTML5, CSS3, ES6-Module) zur Darstellung meines Profils und meiner Unterrichtsprojekte.

## Inhalt & Aufbau

* **`index.html` & `style.css`** – Grundgerüst mit fester Navigationsleiste, Flexbox/Grid-Layout und responsivem Hamburger-Menü ab `850px`.
* **`script.js`** – Asynchrones Nachladen der Unterseiten (`html/*.html`) in `<main>` per `fetch()`, Steuerung der Ampel-Simulation und Sprachwechsel.
* **`js/text_system.js`** – Clientseitige Mehrsprachigkeit (DE, EN, ES, FR, AR) über `data-i18n`-Attribute und Browser-Spracherkennung.
* **`js/phasen.js`** – Phasenmatrix der achtphasigen Ampelsteuerung (Umsetzung des Raspberry-Pi-5-Projekts als Browser-Simulation via CSS-Variablen).
# vanilla-js-portfolio-spa_UA

Eigene Single-Page-Application ohne Frameworks (HTML5, CSS3, ES6-Module) zur Darstellung meines Profils und meiner Unterrichtsprojekte.

## Inhalt & Aufbau

* **[`index.html`](./index.html) & [`style.css`](./style.css)** – Grundgerüst mit fester Navigationsleiste, Flexbox/Grid-Layout und responsivem Hamburger-Menü ab `850px`.
* **[`script.js`](./script.js)** – Asynchrones Nachladen der Unterseiten (`html/*.html`) in `<main>` per `fetch()`, Steuerung der Ampel-Simulation und Sprachwechsel.
* **[`js/text_system.js`](./js/text_system.js)** – Clientseitige Mehrsprachigkeit (DE, EN, ES, FR, AR) über `data-i18n`-Attribute und Browser-Spracherkennung.
* **[`js/phasen.js`](./js/phasen.js)** – Phasenmatrix der achtphasigen Ampelsteuerung (Browser-Simulation meines [Raspberry-Pi-5-Projekts](https://github.com/UAndrich/python-cli-gui-projects_UA/tree/main/CPS-Projekt_IT-VII_UA) via CSS-Variablen).

## Vorschau

### Startseite (Desktop)
![Startseite Desktop](./website_main.png)

### Interaktive 8-Phasen-Ampelsimulation
![JavaScript Ampelsimulation](./website_js.png)

### Responsive Layout & Mehrsprachigkeit (Tablet / Mobile)

| Tablet-Ansicht (FR) | Mobile-Ansicht (EN) |
| :---: | :---: |
| <img src="./website_tablet.png" alt="Tablet Ansicht Französisch" width="320"> | <img src="./website_mobile.png" alt="Mobile Ansicht Englisch" width="220"> |
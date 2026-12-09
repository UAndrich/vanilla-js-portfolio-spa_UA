import { translations } from './js/text_system.js';
import { sequence } from './js/phasen.js';

// ################################
// Nachladen der Unterseiten von <main> (Asynchrone Seitensteuerung):
// Mit Methoden: fetch() > .text > .getElementById > .innerHTML

let aktuelleSprache = 'de';

async function changeMain(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP-Fehler! Status: ${response.status}`);
        
        const data = await response.text();
        document.getElementById('main-placeholder').innerHTML = data;
        
        // wenn js.html geladen wurde, wird die Phasentabelle befüllt
        initialisierePhaseTabelle();
        
        // wenn eine alternative .html in <main> gefetcht wird, wird die aktuelle Sprache nachgeladen.
        changeLanguage(aktuelleSprache);

    } catch (error) {
        console.error('Fehler beim Laden des Contents:', error);
    }
}

// ################################
// AMPEL-PHASEN-FUNKTION (js.html File)

// 01 Globale Variablen

let ampelTimer = null;
let aktuellePhaseNummer = 1;
let istAmpelAktiv = false;

// 02 Funktionen

// 02.a - Funktion startet oder pausiert die Ampelsteuerung
function startAmpel() {
    const btn = document.getElementById('ampel-control-btn');
    
        if (istAmpelAktiv) {
        istAmpelAktiv = false;
        clearTimeout(ampelTimer);
        if (btn) {         
            btn.setAttribute('data-i18n', 'ampel_resume');
            btn.textContent = translations[aktuelleSprache]?.ampel_resume || "Ampel Fortsetzen";
        }
        return;
    }

    istAmpelAktiv = true;           // Ampel starten bzw. fortsetzen
    if (btn) {
        btn.setAttribute('data-i18n', 'ampel_pause');
        btn.textContent = translations[aktuelleSprache]?.ampel_pause || "Ampel Pausieren";
    }

    fuehrePhaseAus();
}

// 02.b - Ausführung der nächsten Ampelphase
function fuehrePhaseAus() {
    if (!istAmpelAktiv) return;

    const phasenName = `phase${aktuellePhaseNummer}`;
    const phasenDaten = sequence[phasenName];

    if (phasenDaten) {
        updateAmpelAnzeige(phasenName);

        aktuellePhaseNummer++;
        if (aktuellePhaseNummer > 8) {
            aktuellePhaseNummer = 1;
        }

        const wartezeit = (phasenDaten.t > 0 ? phasenDaten.t : 1) * 1000;
        ampelTimer = setTimeout(fuehrePhaseAus, wartezeit);
    }
}

// 02.c Aktualisiert die Ampel-Anzeige (Nimmt die Werte aus der sequence() (1,0)
// und setzt sie in die CSS-Variablen an die Stelle der Alpha-Transparenz von den Ampel-LEDs)
function updateAmpelAnzeige(phasenName) {
    const phase = sequence[phasenName];
    if (!phase) return;

    // Ampel 1 wird hier gesetzt
    const red1 = document.getElementById('red1');
    const yellow1 = document.getElementById('yellow1');
    const green1 = document.getElementById('green1');
    if (red1) red1.style.setProperty('--r1', phase.r1);
    if (yellow1) yellow1.style.setProperty('--y1', phase.y1);
    if (green1) green1.style.setProperty('--g1', phase.g1);

    // Ampel 2 wird hier gesetzt.
    const red2 = document.getElementById('red2');
    const yellow2 = document.getElementById('yellow2');
    const green2 = document.getElementById('green2');
    if (red2) red2.style.setProperty('--r2', phase.r2);
    if (yellow2) yellow2.style.setProperty('--y2', phase.y2);
    if (green2) green2.style.setProperty('--g2', phase.g2);

    // Tabellenzeilen zurücksetzen
    for (let i = 1; i <= 8; i++) {
        const zeile = document.getElementById(`row-phase${i}`);
        if (zeile) {
            zeile.style.fontWeight = "normal";
            zeile.style.color = "";
        }
    }

    // Aktive Phase werden fett und rot markiert
    const aktiveZeile = document.getElementById(`row-${phasenName}`);
    if (aktiveZeile) {
        aktiveZeile.style.fontWeight = "bold";
        aktiveZeile.style.color = "red";
    }
}

// 02.d Initialisiert die Phase-Tabelle mit den Werten aus der phasen.js Datei
function initialisierePhaseTabelle() {
    for (let i = 1; i <= 8; i++) {
        const phasenName = `phase${i}`;
        const daten = sequence[phasenName];
        const zeile = document.getElementById(`row-${phasenName}`);

        if (daten && zeile) {
            const zellen = zeile.getElementsByTagName('td');
            if (zellen.length >= 8) {
                zellen[1].textContent = daten.r1;
                zellen[2].textContent = daten.y1;
                zellen[3].textContent = daten.g1;
                zellen[4].textContent = daten.r2;
                zellen[5].textContent = daten.y2;
                zellen[6].textContent = daten.g2;
                zellen[7].textContent = `${daten.t}s`;
            }
        }
    }
}


// ################################
// Hamburger-Menü steuern (Toggeln der Klasse '.pageLinks.active' > Display:none zu Display:flex)

const pageMenu = document.getElementById('nav-menu');
const pageLinks = document.getElementById('nav-links');

if (pageMenu && pageLinks) {
    pageMenu.addEventListener('click', () => {  //Callback-Funktion bei Klick: "page-links.active" in style.css wird geschaltet
        pageLinks.classList.toggle('active');
    });
}

// ################################
// Sprachwechselfunktion (ausgeführt bei Klick auf Buttons in der Sprachleiste)

function changeLanguage(lang) {
    if (!translations[lang]) return;
    aktuelleSprache = lang;
    document.documentElement.lang = lang;

    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
}

// ################################
// Initialisierung der Seite, wenn sie erstmalig geladen wird

document.addEventListener("DOMContentLoaded", () => {
    const userLang = navigator.language.split('-')[0];
    aktuelleSprache = translations[userLang] ? userLang : 'de';
    
    changeLanguage(aktuelleSprache);
    changeMain('html/main.html');
});

// ################################
// Funktionen werden allgemein verfügbar gemacht. (für 'click'-Events) 

window.startAmpel = startAmpel;
window.changeLanguage = changeLanguage;
window.changeMain = changeMain;
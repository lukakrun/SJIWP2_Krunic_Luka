// ============================================================
// ZADATAK 3 - KVIZ S VREMENSKIM OGRANIČENJEM
// Datoteka: script.js  (mapa: 3_kviz)
// ============================================================

// ---------- 1) PODACI: polje objekata s pitanjima ----------
// "tocan" je indeks točnog odgovora u polju "odgovori" (0, 1 ili 2)
const pitanja = [
  {
    tekst: "Koji je glavni grad Hrvatske?",
    odgovori: ["Split", "Zagreb", "Osijek"],
    tocan: 1
  },
  {
    tekst: "Koja metoda povezuje događaj s elementom u JavaScriptu?",
    odgovori: ["addEventListener()", "getElementById()", "appendChild()"],
    tocan: 0
  },
  {
    tekst: "Koliko je 7 × 8?",
    odgovori: ["54", "56", "64"],
    tocan: 1
  },
  {
    tekst: "Koja rijeka teče kroz Osijek?",
    odgovori: ["Sava", "Drava", "Kupa"],
    tocan: 1
  },
  {
    tekst: "Koja funkcija odgađa izvršavanje koda?",
    odgovori: ["setTimeout()", "parseInt()", "querySelector()"],
    tocan: 0
  }
];

// ---------- 2) KONSTANTE ----------
const VRIJEME_ODGOVORA = 10;   // sekundi po pitanju (dodatni izazov)
const PAUZA_NAKON_ODGOVORA = 2000; // 2 sekunde do sljedećeg pitanja

// ---------- 3) DOHVAT DOM ELEMENATA ----------
const kvizSekcija = document.getElementById("kviz");
const rezultatSekcija = document.getElementById("rezultat");
const brojPitanjaEl = document.getElementById("brojPitanja");
const vrijemeEl = document.getElementById("vrijeme");
const pitanjeEl = document.getElementById("pitanje");
const odgovoriEl = document.getElementById("odgovori");
const porukaEl = document.getElementById("poruka");
const rezultatTekstEl = document.getElementById("rezultatTekst");
const gumbNovaIgra = document.getElementById("gumbNovaIgra");

// ---------- 4) STANJE IGRE ----------
let trenutnoPitanje = 0;
let brojTocnih = 0;
let odgovoreno = false;     // je li na trenutno pitanje već odgovoreno
let preostaloVrijeme = VRIJEME_ODGOVORA;
let intervalId = null;      // odbrojavanje
let sljedecePitanjeId = null; // setTimeout za sljedeće pitanje

// ---------- 5) FUNKCIJE ----------

// Pokreće (ili ponovno pokreće) cijelu igru
function pokreniIgru() {
  trenutnoPitanje = 0;
  brojTocnih = 0;
  kvizSekcija.classList.remove("skriveno");
  rezultatSekcija.classList.add("skriveno");
  prikaziPitanje();
}

// Prikazuje trenutno pitanje i izrađuje gumbe s odgovorima
function prikaziPitanje() {
  const p = pitanja[trenutnoPitanje];
  odgovoreno = false;

  brojPitanjaEl.textContent = `Pitanje ${trenutnoPitanje + 1} / ${pitanja.length}`;
  pitanjeEl.textContent = p.tekst;
  porukaEl.textContent = "";
  porukaEl.className = "poruka";
  odgovoriEl.innerHTML = "";

  // Za svaki odgovor izradi gumb i poveži callback funkciju
  p.odgovori.forEach(function (tekst, indeks) {
    const gumb = document.createElement("button");
    gumb.textContent = tekst;
    gumb.classList.add("odgovor");
    gumb.addEventListener("click", function () {
      obradiOdgovor(indeks);
    });
    odgovoriEl.appendChild(gumb);
  });

  pokreniOdbrojavanje();
}

// DODATNI IZAZOV: odbrojavanje 10 sekundi
function pokreniOdbrojavanje() {
  clearInterval(intervalId);
  preostaloVrijeme = VRIJEME_ODGOVORA;
  osvjeziVrijeme();

  intervalId = setInterval(function () {
    preostaloVrijeme--;
    osvjeziVrijeme();

    if (preostaloVrijeme <= 0) {
      clearInterval(intervalId);
      vrijemeIsteklo();
    }
  }, 1000);
}

function osvjeziVrijeme() {
  vrijemeEl.textContent = `Preostalo: ${preostaloVrijeme} s`;
  vrijemeEl.classList.toggle("upozorenje", preostaloVrijeme <= 3);
}

// Obrada klika na odgovor (callback funkcija)
function obradiOdgovor(odabrani) {
  if (odgovoreno) return; // dopušten samo jedan odgovor
  odgovoreno = true;
  clearInterval(intervalId);

  const p = pitanja[trenutnoPitanje];
  const gumbi = odgovoriEl.querySelectorAll(".odgovor");

  // Onemogući sve gumbe i označi točan odgovor
  gumbi.forEach(function (g) { g.disabled = true; });
  gumbi[p.tocan].classList.add("tocno");

  // ZAHTJEV 2: prikaži je li odgovor točan ili netočan
  if (odabrani === p.tocan) {
    brojTocnih++;
    porukaEl.textContent = "Točno! ✔";
    porukaEl.classList.add("tocno");
  } else {
    gumbi[odabrani].classList.add("netocno");
    porukaEl.textContent = "Netočno! ✘";
    porukaEl.classList.add("netocno");
  }

  najaviSljedece();
}

// Poziva se kad istekne vrijeme (dodatni izazov)
function vrijemeIsteklo() {
  if (odgovoreno) return;
  odgovoreno = true;

  const p = pitanja[trenutnoPitanje];
  const gumbi = odgovoriEl.querySelectorAll(".odgovor");
  gumbi.forEach(function (g) { g.disabled = true; });
  gumbi[p.tocan].classList.add("tocno");

  porukaEl.textContent = "Vrijeme je isteklo! ⏰";
  porukaEl.classList.add("netocno");

  najaviSljedece();
}

// ZAHTJEV 3: nakon 2 sekunde automatski sljedeće pitanje (setTimeout)
function najaviSljedece() {
  sljedecePitanjeId = setTimeout(function () {
    trenutnoPitanje++;
    if (trenutnoPitanje < pitanja.length) {
      prikaziPitanje();
    } else {
      prikaziRezultat();
    }
  }, PAUZA_NAKON_ODGOVORA);
}

// ZAHTJEV 4: na kraju prikaži broj točnih odgovora i gumb za novu igru
function prikaziRezultat() {
  kvizSekcija.classList.add("skriveno");
  rezultatSekcija.classList.remove("skriveno");
  rezultatTekstEl.textContent = `Točnih odgovora: ${brojTocnih} od ${pitanja.length}`;
}

// ---------- 6) DOGAĐAJI ----------
gumbNovaIgra.addEventListener("click", pokreniIgru);

// ---------- 7) START ----------
pokreniIgru();
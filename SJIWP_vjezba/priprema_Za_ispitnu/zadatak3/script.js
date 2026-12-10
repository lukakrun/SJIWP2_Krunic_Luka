// ============================================================
// ZADATAK 4 - DIGITALNI TERMOSTAT
// Datoteka: script.js  (mapa: 4_termostat)
// ============================================================

// ---------- 1) OBJEKT TERMOSTAT (objektni literal) ----------
const Termostat = {
  // --- svojstva ---
  temperatura: 20,        // trenutačna temperatura prostorije
  zadanaTemperatura: 22,  // temperatura koju želimo postići
  ukljucen: false,        // je li termostat uključen

  // --- metode ---
  ukljuci() {
    this.ukljucen = true;
  },

  iskljuci() {
    this.ukljucen = false;
  },

  // ZAHTJEV 3: povećava zadanu temperaturu za 1 °C
  // ZAHTJEV 5: ako je isključen, promjena nije dopuštena -> vraća false
  povecaj() {
    if (!this.ukljucen) return false;
    this.zadanaTemperatura += 1;
    return true;
  },

  smanji() {
    if (!this.ukljucen) return false;
    this.zadanaTemperatura -= 1;
    return true;
  },

  // ZAHTJEV 4: vraća tekst sa stanjem termostata
  prikaziStanje() {
    const status = this.ukljucen ? "UKLJUČEN" : "ISKLJUČEN";
    return `Status: ${status} | Trenutačna temperatura: ${this.temperatura} °C | Zadana temperatura: ${this.zadanaTemperatura} °C`;
  }
};

// ---------- 2) DOHVAT DOM ELEMENATA ----------
const zaslon = document.getElementById("zaslon");
const stanje = document.getElementById("stanje");
const poruka = document.getElementById("poruka");

const gumbUkljuci = document.getElementById("gumbUkljuci");
const gumbIskljuci = document.getElementById("gumbIskljuci");
const gumbPovecaj = document.getElementById("gumbPovecaj");
const gumbSmanji = document.getElementById("gumbSmanji");

// ---------- 3) FUNKCIJA ZA OSVJEŽAVANJE PRIKAZA ----------
// Poziva se nakon svake promjene. Parametar "porukaGreske" je neobavezan.
function osvjeziPrikaz(porukaGreske) {
  // Tekst iz metode prikaziStanje()
  stanje.textContent = Termostat.prikaziStanje();

  // Boja zaslona
  zaslon.classList.remove("ukljucen", "grijanje", "iskljucen");
  poruka.className = "poruka";

  if (!Termostat.ukljucen) {
    zaslon.classList.add("iskljucen");
  } else if (Termostat.zadanaTemperatura > Termostat.temperatura) {
    // DODATNI IZAZOV: poruka "Grijanje uključeno"
    zaslon.classList.add("grijanje");
    poruka.textContent = "Grijanje uključeno 🔥";
    poruka.classList.add("grijanje");
  } else {
    zaslon.classList.add("ukljucen");
  }

  // Poruka greške (npr. promjena dok je isključen) ima prednost
  if (porukaGreske) {
    poruka.textContent = porukaGreske;
  } else if (!(Termostat.ukljucen && Termostat.zadanaTemperatura > Termostat.temperatura)) {
    poruka.textContent = "";
  }
}

// ---------- 4) DOGAĐAJI (addEventListener) ----------
gumbUkljuci.addEventListener("click", function () {
  Termostat.ukljuci();
  osvjeziPrikaz();
});

gumbIskljuci.addEventListener("click", function () {
  Termostat.iskljuci();
  osvjeziPrikaz();
});

gumbPovecaj.addEventListener("click", function () {
  const uspjeh = Termostat.povecaj();
  osvjeziPrikaz(uspjeh ? "" : "Termostat je isključen – promjena nije dopuštena!");
});

gumbSmanji.addEventListener("click", function () {
  const uspjeh = Termostat.smanji();
  osvjeziPrikaz(uspjeh ? "" : "Termostat je isključen – promjena nije dopuštena!");
});

// ---------- 5) POČETNI PRIKAZ ----------
osvjeziPrikaz();
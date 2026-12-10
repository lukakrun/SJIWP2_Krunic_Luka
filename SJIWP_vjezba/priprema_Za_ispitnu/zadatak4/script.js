// ============================================================
// ZADATAK 5 - EVIDENCIJA UREĐAJA POMOĆU KONSTRUKTORA
// Datoteka: script.js  (mapa: 5_evidencija_uredaja)
// ============================================================

// ---------- 1) KONSTRUKTOR Uredaj ----------
function Uredaj(naziv, proizvodac, godinuProizvodnje, ispravan) {
  this.naziv = naziv;
  this.proizvodac = proizvodac;
  this.godinuProizvodnje = godinuProizvodnje;
  this.ispravan = ispravan;

  // ZAHTJEV 1: metoda koja vraća tekst s podacima
  this.prikaziPodatke = function () {
    return `${this.naziv} (${this.proizvodac}, ${this.godinuProizvodnje}.)`;
  };

  // ZAHTJEV 2: metoda koja mijenja svojstvo ispravan
  this.promijeniStanje = function () {
    this.ispravan = !this.ispravan;
  };
}

// ---------- 2) IZRADA UREĐAJA POMOĆU "new" (najmanje 4) ----------
const uredaji = [
  new Uredaj("Laptop", "Lenovo", 2021, true),
  new Uredaj("Pisač", "HP", 2018, false),
  new Uredaj("Monitor", "Samsung", 2020, true),
  new Uredaj("Router", "TP-Link", 2017, false),
  new Uredaj("Tablet", "Apple", 2022, true)
];

// ---------- 3) DOHVAT DOM ELEMENATA ----------
const popis = document.getElementById("popis");
const gumbFilter = document.getElementById("gumbFilter");

// ---------- 4) STANJE ----------
let samoNeispravni = false; // dodatni izazov: je li filter aktivan

// ---------- 5) PRIKAZ ----------
// ZAHTJEV 3 i 5: prikaz svih uređaja (poziva se ponovno nakon svake promjene)
function prikaziUredaje() {
  popis.innerHTML = "";

  uredaji.forEach(function (uredaj) {
    // Ako je filter aktivan, preskoči ispravne uređaje
    if (samoNeispravni && uredaj.ispravan) return;

    const kartica = document.createElement("div");
    kartica.classList.add("uredaj");
    if (!uredaj.ispravan) kartica.classList.add("neispravan");

    const podaci = document.createElement("p");
    podaci.textContent = uredaj.prikaziPodatke();

    const status = document.createElement("p");
    status.classList.add("status");
    status.textContent = uredaj.ispravan ? "Stanje: ispravan ✔" : "Stanje: neispravan ✘";

    // ZAHTJEV 4: uz svaki uređaj gumb "Promijeni stanje"
    const gumb = document.createElement("button");
    gumb.classList.add("gumb");
    gumb.textContent = "Promijeni stanje";

    // ZAHTJEV 5: klik mijenja stanje tog uređaja i osvježava prikaz
    gumb.addEventListener("click", function () {
      uredaj.promijeniStanje();
      prikaziUredaje();
    });

    kartica.appendChild(podaci);
    kartica.appendChild(status);
    kartica.appendChild(gumb);
    popis.appendChild(kartica);
  });

  // Ako nema nijednog uređaja za prikaz
  if (popis.children.length === 0) {
    popis.textContent = "Nema uređaja za prikaz.";
  }
}

// ---------- 6) DOGAĐAJI ----------
// DODATNI IZAZOV: uključi/isključi filtar neispravnih uređaja
gumbFilter.addEventListener("click", function () {
  samoNeispravni = !samoNeispravni;
  gumbFilter.classList.toggle("aktivan", samoNeispravni);
  gumbFilter.textContent = samoNeispravni ? "Prikaži sve uređaje" : "Prikaži samo neispravne";
  prikaziUredaje();
});

// ---------- 7) START ----------
prikaziUredaje();
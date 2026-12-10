// ============================================================
// ZADATAK 6 - MINI IGRA: UPRAVLJANJE LIKOM TIPKOVNICOM
// Datoteka: script.js  (mapa: 6_mini_igra)
// ============================================================

// ---------- 1) KONSTANTE (moraju odgovarati dimenzijama u style.css) ----------
const SIRINA_ARENE = 500;
const VISINA_ARENE = 350;
const VELICINA_IGRACA = 40;
const VELICINA_CILJA = 40;

// ---------- 2) DOHVAT DOM ELEMENATA ----------
const igracEl = document.getElementById("igrac");
const ciljEl = document.getElementById("cilj");
const porukaEl = document.getElementById("poruka");
const gumbReset = document.getElementById("gumbReset");

// ---------- 3) OBJEKT Igrac (ZAHTJEV 1) ----------
const Igrac = {
  // svojstva
  x: 0,
  y: 0,
  brzina: 20,
  boja: "orange",

  // ZAHTJEV 2 i 5: metode za pomicanje; Math.max / Math.min drže igrača unutar granica
  pomakniLijevo() {
    this.x = Math.max(0, this.x - this.brzina);
  },
  pomakniDesno() {
    this.x = Math.min(SIRINA_ARENE - VELICINA_IGRACA, this.x + this.brzina);
  },
  pomakniGore() {
    this.y = Math.max(0, this.y - this.brzina);
  },
  pomakniDolje() {
    this.y = Math.min(VISINA_ARENE - VELICINA_IGRACA, this.y + this.brzina);
  },

  // Vraća igrača na početni položaj
  resetiraj() {
    this.x = 0;
    this.y = 0;
  }
};

// ---------- 4) CILJ (dodatni izazov) ----------
const cilj = {
  x: SIRINA_ARENE - VELICINA_CILJA - 20,
  y: VISINA_ARENE - VELICINA_CILJA - 20
};

let igraZavrsena = false;

// ---------- 5) FUNKCIJE ----------

// ZAHTJEV 4: prikaz položaja igrača preko CSS svojstava left i top
function iscrtaj() {
  igracEl.style.left = Igrac.x + "px";
  igracEl.style.top = Igrac.y + "px";
  igracEl.style.backgroundColor = Igrac.boja;

  ciljEl.style.left = cilj.x + "px";
  ciljEl.style.top = cilj.y + "px";
}

// Provjera preklapaju li se igrač i cilj (sudar dvaju kvadrata)
function provjeriCilj() {
  const dodiruje =
    Igrac.x < cilj.x + VELICINA_CILJA &&
    Igrac.x + VELICINA_IGRACA > cilj.x &&
    Igrac.y < cilj.y + VELICINA_CILJA &&
    Igrac.y + VELICINA_IGRACA > cilj.y;

  if (dodiruje) {
    igraZavrsena = true;
    porukaEl.textContent = "Bravo, uspio si!";
  }
}

// Reset igre (ZAHTJEV 6)
function resetirajIgru() {
  Igrac.resetiraj();
  igraZavrsena = false;
  porukaEl.textContent = "";
  iscrtaj();
}

// ---------- 6) DOGAĐAJI ----------

// ZAHTJEV 3: keydown + event.key prepoznaje pritisnutu tipku
document.addEventListener("keydown", function (event) {
  if (igraZavrsena) return; // nakon pobjede igrač se ne miče dok se ne klikne Reset

  const tipka = event.key.toLowerCase();

  if (tipka === "arrowleft" || tipka === "a") {
    Igrac.pomakniLijevo();
  } else if (tipka === "arrowright" || tipka === "d") {
    Igrac.pomakniDesno();
  } else if (tipka === "arrowup" || tipka === "w") {
    Igrac.pomakniGore();
  } else if (tipka === "arrowdown" || tipka === "s") {
    Igrac.pomakniDolje();
  } else {
    return; // druge tipke ignoriramo
  }

  event.preventDefault(); // strelice ne smiju scrollati stranicu
  iscrtaj();
  provjeriCilj();
});

gumbReset.addEventListener("click", resetirajIgru);

// ---------- 7) START ----------
iscrtaj();
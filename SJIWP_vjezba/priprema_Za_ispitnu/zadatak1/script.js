// ============================================================
// ZADATAK 2 - REAKCIJA NA BOJU
// Datoteka: script.js  (mapa: 2_reakcija_na_boju)
// ============================================================

// ---------- 1) DOHVAT DOM ELEMENATA ----------
const gumbPokreni = document.getElementById("gumbPokreni");
const pravokutnik = document.getElementById("pravokutnik");
const poruka = document.getElementById("poruka");
const prikazNajboljeg = document.getElementById("najbolje");

// ---------- 2) STANJE IGRE ----------
let testUTijeku = false;     // je li test pokrenut (sprječava istodobno pokretanje više testova)
let bojaPromijenjena = false; // je li se pravokutnik već promijenio
let vrijemePocetka = 0;      // Date.now() u trenutku promjene boje
let timeoutId = null;        // id setTimeout-a (da ga možemo prekinuti)
let najboljeVrijeme = null;  // DODATNI IZAZOV: najkraće vrijeme

// ---------- 3) FUNKCIJE ----------

// Pokreće test: čeka nasumično 2-5 sekundi pa mijenja boju
function pokreniTest() {
  // Spriječi istodobno pokretanje više testova
  if (testUTijeku) return;

  testUTijeku = true;
  bojaPromijenjena = false;
  gumbPokreni.disabled = true;
  poruka.textContent = "";

  pravokutnik.className = "pravokutnik ceka";
  pravokutnik.textContent = "Čekaj…";

  // Nasumično vrijeme između 2000 i 5000 ms
  const cekanje = 2000 + Math.random() * 3000;

  // Odgođeni početak (setTimeout)
  timeoutId = setTimeout(promijeniBoju, cekanje);
}

// Poziva se nakon isteka čekanja: mijenja boju i pokreće mjerenje
function promijeniBoju() {
  bojaPromijenjena = true;
  vrijemePocetka = Date.now();

  pravokutnik.classList.remove("ceka");
  pravokutnik.classList.add("spremno");
  pravokutnik.textContent = "KLIKNI!";
}

// Obrada klika na pravokutnik
function obradiKlik() {
  // Test nije pokrenut -> ništa se ne događa
  if (!testUTijeku) return;

  // ZAHTJEV 1: klik prije promjene boje
  if (!bojaPromijenjena) {
    clearTimeout(timeoutId); // prekini čekanje
    poruka.textContent = "Prerano!";
    zavrsiTest();
    return;
  }

  // ZAHTJEVI 2 i 3: mjerenje i prikaz vremena reakcije
  const reakcija = Date.now() - vrijemePocetka;
  poruka.textContent = `Vrijeme reakcije: ${reakcija} ms`;

  // DODATNI IZAZOV: najbolje vrijeme
  if (najboljeVrijeme === null || reakcija < najboljeVrijeme) {
    najboljeVrijeme = reakcija;
    prikazNajboljeg.textContent = najboljeVrijeme + " ms";
  }

  zavrsiTest();
}

// Vraća igru u početno stanje i omogućuje ponovno pokretanje (zahtjev 4)
function zavrsiTest() {
  testUTijeku = false;
  bojaPromijenjena = false;
  gumbPokreni.disabled = false;
  gumbPokreni.textContent = "Pokreni ponovno";

  pravokutnik.className = "pravokutnik";
  pravokutnik.textContent = "Klikni „Pokreni ponovno“";
}

// ---------- 4) DOGAĐAJI ----------
gumbPokreni.addEventListener("click", pokreniTest);
pravokutnik.addEventListener("click", obradiKlik);
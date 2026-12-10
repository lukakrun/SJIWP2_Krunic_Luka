// ============================================================
// ZADATAK 10 - POGODI BROJ
// Datoteka: script.js  (mapa: 10_pogodi_broj)
// ============================================================

// ---------- 1) KONSTANTE I STANJE ----------
const MAX_POKUSAJA = 7;

let tajniBroj = 0;      // broj koji treba pogoditi
let preostalo = 0;      // preostali pokušaji
let pokusaji = [];      // polje svih pokušaja
let igraTraje = false;

// ---------- 2) DOHVAT DOM ELEMENATA ----------
const unosEl = document.getElementById("unosBroja");
const gumbProvjeri = document.getElementById("gumbProvjeri");
const gumbNova = document.getElementById("gumbNova");
const porukaEl = document.getElementById("poruka");
const greskaEl = document.getElementById("greska");
const preostaloEl = document.getElementById("preostalo");
const pokusajiEl = document.getElementById("pokusaji");

// ---------- 3) FUNKCIJE ----------

// Nasumičan cijeli broj od 1 do 100
function nasumicanBroj() {
  return Math.floor(Math.random() * 100) + 1;
}

// Pokreće novu igru
function novaIgra() {
  tajniBroj = nasumicanBroj();
  preostalo = MAX_POKUSAJA;
  pokusaji = [];
  igraTraje = true;

  porukaEl.textContent = "";
  porukaEl.className = "poruka";
  greskaEl.textContent = "";
  unosEl.value = "";
  unosEl.disabled = false;
  gumbProvjeri.disabled = false;
  unosEl.focus();
  osvjeziPrikaz();
}

// Greška nestaje nakon 2 sekunde (setTimeout)
function prikaziGresku(tekst) {
  greskaEl.textContent = tekst;
  setTimeout(function () {
    greskaEl.textContent = "";
  }, 2000);
}

// Osvježava brojač i popis pokušaja
function osvjeziPrikaz() {
  preostaloEl.textContent = preostalo;
  pokusajiEl.textContent = pokusaji.length ? pokusaji.join(", ") : "-";
}

// Postavlja poruku i klasu boje
function postaviPoruku(tekst, klasa) {
  porukaEl.textContent = tekst;
  porukaEl.className = "poruka " + klasa;
}

// Završava igru (pobjeda ili poraz)
function zavrsiIgru() {
  igraTraje = false;
  unosEl.disabled = true;
  gumbProvjeri.disabled = true;
}

// Glavna funkcija: provjera pokušaja
function provjeri() {
  if (!igraTraje) return;

  const pokusaj = parseInt(unosEl.value);

  // Validacija unosa
  if (isNaN(pokusaj) || pokusaj < 1 || pokusaj > 100) {
    prikaziGresku("Unesi cijeli broj od 1 do 100!");
    return;
  }
  if (pokusaji.includes(pokusaj)) {
    prikaziGresku("Taj broj si već pokušao!");
    return;
  }

  pokusaji.push(pokusaj);
  preostalo--;

  if (pokusaj === tajniBroj) {
    postaviPoruku(`Bravo! Pogodio si u ${pokusaji.length}. pokušaju! 🎉`, "pobjeda");
    zavrsiIgru();
  } else if (preostalo === 0) {
    postaviPoruku(`Izgubio si! Traženi broj bio je ${tajniBroj}.`, "poraz");
    zavrsiIgru();
  } else {
    // Savjet: viši / niži
    const smjer = pokusaj < tajniBroj ? "Traženi broj je VEĆI" : "Traženi broj je MANJI";

    // DODATNI IZAZOV: toplo / hladno ovisno o razlici
    const razlika = Math.abs(pokusaj - tajniBroj);
    let klasa = "hladno";
    let opis = "hladno ❄️";
    if (razlika <= 5) { klasa = "vruce"; opis = "vruće 🔥"; }
    else if (razlika <= 15) { klasa = "toplo"; opis = "toplo ☀️"; }

    postaviPoruku(`${smjer} (${opis})`, klasa);
  }

  unosEl.value = "";
  unosEl.focus();
  osvjeziPrikaz();
}

// ---------- 4) DOGAĐAJI ----------
gumbProvjeri.addEventListener("click", provjeri);
gumbNova.addEventListener("click", novaIgra);

// Enter u polju za unos = provjera
unosEl.addEventListener("keydown", function (event) {
  if (event.key === "Enter") provjeri();
});

// ---------- 5) START ----------
novaIgra();
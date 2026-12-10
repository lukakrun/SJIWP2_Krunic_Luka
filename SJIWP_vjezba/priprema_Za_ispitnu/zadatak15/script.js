// ============================================================
// VJEŽBA 4 (SEKVENCA) - PJEŠAČKI PRIJELAZ SA SEMAFORIMA
// Datoteka: script.js  (mapa: 15_sekvenca_prijelaz)
// ============================================================

// ---------- 1) DOHVAT ELEMENATA ----------
const gumb = document.getElementById("gumbPrijelaz");
const poruka = document.getElementById("poruka");
const brojacEl = document.getElementById("brojac");

// Sva svjetla spremljena u objekt, da ih lako nađemo po imenu
const svjetla = {
  vozilaCrvena: document.getElementById("vozila-crvena"),
  vozilaZuta: document.getElementById("vozila-zuta"),
  vozilaZelena: document.getElementById("vozila-zelena"),
  pjesaciCrvena: document.getElementById("pjesaci-crvena"),
  pjesaciZelena: document.getElementById("pjesaci-zelena")
};

// ---------- 2) SEKVENCA: polje koraka ----------
// Svaki korak: koja svjetla gore, što piše na ekranu i koliko traje (ms).
// "treperi" - pješačko zeleno treperi (CSS animacija)
const sekvenca = [
  { vozila: ["zuta"],            pjesaci: ["crvena"], trajanje: 2000, tekst: "Vozila: žuto – pripremite se na zaustavljanje." },
  { vozila: ["crvena"],          pjesaci: ["crvena"], trajanje: 1500, tekst: "Vozila: crveno. Pješaci pričekajte…" },
  { vozila: ["crvena"],          pjesaci: ["zelena"], trajanje: 4000, tekst: "Pješaci: ZELENO – možete prijeći!" },
  { vozila: ["crvena"],          pjesaci: ["treperi"], trajanje: 2000, tekst: "Pješaci: zeleno treperi – požurite!" },
  { vozila: ["crvena"],          pjesaci: ["crvena"], trajanje: 1500, tekst: "Pješaci: crveno. Vozila se pripremaju…" },
  { vozila: ["crvena", "zuta"],  pjesaci: ["crvena"], trajanje: 1500, tekst: "Vozila: crveno-žuto – pripremite se za polazak." },
  { vozila: ["zelena"],          pjesaci: ["crvena"], trajanje: 0,    tekst: "Vozila imaju zeleno." }
];

let brojPrijelaza = 0;
let timeoutId = null; // pamtimo id da bismo mogli prekinuti sekvencu

// ---------- 3) FUNKCIJE ----------

// Ugasi sva svjetla (makne klase "upaljeno" i "treperi")
function ugasiSve() {
  Object.values(svjetla).forEach(function (s) {
    s.classList.remove("upaljeno", "treperi");
  });
}

// Upali svjetla prema jednom koraku sekvence
function postaviSvjetla(korak) {
  ugasiSve();

  // vozila
  if (korak.vozila.includes("crvena")) svjetla.vozilaCrvena.classList.add("upaljeno");
  if (korak.vozila.includes("zuta")) svjetla.vozilaZuta.classList.add("upaljeno");
  if (korak.vozila.includes("zelena")) svjetla.vozilaZelena.classList.add("upaljeno");

  // pješaci
  if (korak.pjesaci.includes("crvena")) svjetla.pjesaciCrvena.classList.add("upaljeno");
  if (korak.pjesaci.includes("zelena")) svjetla.pjesaciZelena.classList.add("upaljeno");
  if (korak.pjesaci.includes("treperi")) svjetla.pjesaciZelena.classList.add("treperi");

  poruka.textContent = korak.tekst;
}

// Rekurzivno izvodi korake: nakon "trajanje" ms poziva sebe za sljedeći korak
function izvediKorak(indeks) {
  const korak = sekvenca[indeks];
  postaviSvjetla(korak);

  // Zadnji korak: sekvenca je gotova
  if (indeks === sekvenca.length - 1) {
    brojPrijelaza++;
    brojacEl.textContent = brojPrijelaza;
    gumb.disabled = false;   // ponovno omogući gumb
    return;
  }

  // setTimeout odgađa prelazak na sljedeći korak
  timeoutId = setTimeout(function () {
    izvediKorak(indeks + 1);
  }, korak.trajanje);
}

// Pokretanje sekvence klikom na gumb
function pokreniSekvencu() {
  gumb.disabled = true;     // sprječava ponovni klik dok sekvenca traje
  izvediKorak(0);
}

// ---------- 4) DOGAĐAJI ----------
gumb.addEventListener("click", pokreniSekvencu);
const pravokutnik = document.getElementById("pravokutnik");
const poruka = document.getElementById("poruka");
const gumb = document.getElementById("pokreni");
const najbolje = document.getElementById("najbolje");

let timeoutId = null;   // id odgođenog početka (setTimeout)
let vrijemePocetka = 0; // Date.now() u trenutku promjene boje
let stanje = "mirovanje"; // mirovanje | cekanje | spremno
let najboljeVrijeme = null;

function postaviStanje(novo, tekst, klasa) {
  stanje = novo;
  poruka.textContent = tekst;
  pravokutnik.className = klasa;
}

function pokreni() {
 
  if (stanje !== "mirovanje") return;

  postaviStanje("cekanje", "Čekaj promjenu boje...", "stanje-cekanje");
  gumb.disabled = true;

  const odgoda = 2000 + Math.random() * 3000;
  timeoutId = setTimeout(() => {
    timeoutId = null;
    postaviStanje("spremno", "KLIKNI!", "stanje-spremno");
    vrijemePocetka = Date.now();
  }, odgoda);
}

function zavrsi() {
  stanje = "mirovanje";
  gumb.disabled = false;
  gumb.textContent = "Pokreni ponovno";
}

function kliknutPravokutnik() {
  if (stanje === "cekanje") {
    // Klik prije promjene boje: poništi odgodu
    clearTimeout(timeoutId);
    timeoutId = null;
    postaviStanje("mirovanje", "Prerano!", "stanje-prerano");
    zavrsi();
  } else if (stanje === "spremno") {
    const reakcija = Date.now() - vrijemePocetka;
    postaviStanje("mirovanje", `${reakcija} ms`, "stanje-rezultat");
    if (najboljeVrijeme === null || reakcija < najboljeVrijeme) {
      najboljeVrijeme = reakcija;
    }
    najbolje.textContent = `Najbolje vrijeme: ${najboljeVrijeme} ms`;
    zavrsi();
  }
}

gumb.addEventListener("click", pokreni);
pravokutnik.addEventListener("click", kliknutPravokutnik);
pravokutnik.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    kliknutPravokutnik();
  }
});
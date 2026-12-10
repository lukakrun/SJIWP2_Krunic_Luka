// ============================================================
// VJEŽBA 1 (DOM) - MIJENJANJE BOJA I TEKSTA
// Datoteka: script.js  (mapa: 12_dom_boje_i_tekst)
// ============================================================

// ---------- 1) DOHVAT ELEMENATA IZ DOM-a ----------
const kutija = document.getElementById("kutija");
const naslov = document.getElementById("naslov");
const opis = document.getElementById("opis");
const poruka = document.getElementById("poruka");
const brojac = document.getElementById("brojac");
const unosNaslova = document.getElementById("unosNaslova");

const gumbiBoja = document.querySelectorAll(".boja");   // svi gumbi s bojama
const gumbNasumicna = document.getElementById("gumbNasumicna");
const gumbNaslov = document.getElementById("gumbNaslov");
const gumbPovecaj = document.getElementById("gumbPovecaj");
const gumbSmanji = document.getElementById("gumbSmanji");
const gumbSakrij = document.getElementById("gumbSakrij");
const gumbTamno = document.getElementById("gumbTamno");
const gumbReset = document.getElementById("gumbReset");

// ---------- 2) STANJE ----------
let brojPromjena = 0;
let velicinaFonta = 16; // px, početna veličina opisa

// Pamtimo početne vrijednosti da ih Reset može vratiti
const pocetniNaslov = naslov.textContent;
const pocetniOpis = opis.textContent;

// ---------- 3) FUNKCIJE ----------

// Povećava brojač promjena i prikazuje ga
function zabiljeziPromjenu() {
  brojPromjena++;
  brojac.textContent = brojPromjena;
}

// Mijenja boju pozadine kutije (style.backgroundColor)
function postaviBoju(boja) {
  kutija.style.backgroundColor = boja;
  // Tekst postaje bijel na tamnim pozadinama (osim na žutoj)
  kutija.style.color = boja === "gold" ? "#222" : "#fff";
  zabiljeziPromjenu();
}

// Nasumična RGB boja (dodatni izazov)
function nasumicnaBoja() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

// Mijenja tekst naslova (textContent) uz provjeru praznog unosa
function promijeniNaslov() {
  const tekst = unosNaslova.value.trim();
  if (tekst === "") {
    poruka.textContent = "Upiši novi naslov!";
    return;
  }
  poruka.textContent = "";
  naslov.textContent = tekst;
  unosNaslova.value = "";
  zabiljeziPromjenu();
}

// Mijenja veličinu slova opisa (style.fontSize), ograničeno na 10–40 px
function promijeniFont(razlika) {
  const nova = velicinaFonta + razlika;
  if (nova < 10 || nova > 40) return;
  velicinaFonta = nova;
  opis.style.fontSize = velicinaFonta + "px";
  zabiljeziPromjenu();
}

// Prikazuje / skriva opis (style.display) i mijenja tekst gumba
function prebaciOpis() {
  const skriven = opis.style.display === "none";
  opis.style.display = skriven ? "block" : "none";
  gumbSakrij.textContent = skriven ? "Sakrij opis" : "Prikaži opis";
  zabiljeziPromjenu();
}

// Tamni način: classList.toggle na elementu body
function prebaciTamno() {
  const tamno = document.body.classList.toggle("tamno");
  gumbTamno.textContent = tamno ? "Svijetli način" : "Tamni način";
  zabiljeziPromjenu();
}

// Vraća sve na početno stanje
function resetiraj() {
  kutija.style.backgroundColor = "";
  kutija.style.color = "";
  naslov.textContent = pocetniNaslov;
  opis.textContent = pocetniOpis;
  opis.style.fontSize = "";
  opis.style.display = "block";
  velicinaFonta = 16;
  gumbSakrij.textContent = "Sakrij opis";
  document.body.classList.remove("tamno");
  gumbTamno.textContent = "Tamni način";
  poruka.textContent = "";
  unosNaslova.value = "";
  brojPromjena = 0;
  brojac.textContent = 0;
}

// ---------- 4) DOGAĐAJI ----------

// Svaki gumb s bojom: boja je zapisana u data-boja atributu
gumbiBoja.forEach(function (gumb) {
  gumb.addEventListener("click", function () {
    postaviBoju(gumb.dataset.boja);
  });
});

gumbNasumicna.addEventListener("click", function () {
  postaviBoju(nasumicnaBoja());
});

gumbNaslov.addEventListener("click", promijeniNaslov);

// Enter u polju za unos također mijenja naslov
unosNaslova.addEventListener("keydown", function (event) {
  if (event.key === "Enter") promijeniNaslov();
});

gumbPovecaj.addEventListener("click", function () { promijeniFont(2); });
gumbSmanji.addEventListener("click", function () { promijeniFont(-2); });
gumbSakrij.addEventListener("click", prebaciOpis);
gumbTamno.addEventListener("click", prebaciTamno);
gumbReset.addEventListener("click", resetiraj);

// Prelazak mišem preko kutije mijenja tekst opisa (mouseover / mouseout)
kutija.addEventListener("mouseover", function () {
  opis.textContent = "Miš je iznad kutije! 🖱️";
});
kutija.addEventListener("mouseout", function () {
  opis.textContent = pocetniOpis;
});
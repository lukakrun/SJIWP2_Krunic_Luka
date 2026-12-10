// ============================================================
// ZADATAK 8 - POPIS ZADATAKA (TO-DO)
// Datoteka: script.js  (mapa: 8_popis_zadataka)
// ============================================================

// ---------- 1) PODACI: polje objekata ----------
let zadaci = [
  { id: 1, tekst: "Naučiti događaje", gotov: true },
  { id: 2, tekst: "Riješiti vježbu iz JavaScripta", gotov: false }
];
let sljedeciId = 3;
let trenutniFilter = "svi";

// ---------- 2) DOHVAT DOM ELEMENATA ----------
const unos = document.getElementById("unosZadatka");
const gumbDodaj = document.getElementById("gumbDodaj");
const popis = document.getElementById("popis");
const brojac = document.getElementById("brojac");
const poruka = document.getElementById("poruka");
const filterGumbi = document.querySelectorAll(".filter");

// ---------- 3) FUNKCIJE ----------

// Prikazuje poruku greške i briše je nakon 2 sekunde (setTimeout)
function prikaziPoruku(tekst) {
  poruka.textContent = tekst;
  setTimeout(function () {
    poruka.textContent = "";
  }, 2000);
}

// Dodaje novi zadatak
function dodajZadatak() {
  const tekst = unos.value.trim();

  // Provjera praznog unosa
  if (tekst === "") {
    prikaziPoruku("Unesi tekst zadatka!");
    return;
  }

  zadaci.push({ id: sljedeciId++, tekst: tekst, gotov: false });
  unos.value = "";
  unos.focus();
  prikaziZadatke();
}

// Označi/odznači zadatak kao završen
function promijeniStanje(id) {
  const zadatak = zadaci.find(z => z.id === id);
  zadatak.gotov = !zadatak.gotov;
  prikaziZadatke();
}

// Briše zadatak (filter zadržava sve osim obrisanog)
function obrisiZadatak(id) {
  zadaci = zadaci.filter(z => z.id !== id);
  prikaziZadatke();
}

// Iscrtava popis prema trenutnom filteru
function prikaziZadatke() {
  popis.innerHTML = "";

  const zaPrikaz = zadaci.filter(function (z) {
    if (trenutniFilter === "aktivni") return !z.gotov;
    if (trenutniFilter === "zavrseni") return z.gotov;
    return true;
  });

  zaPrikaz.forEach(function (zadatak) {
    const li = document.createElement("li");
    li.classList.add("zadatak");
    if (zadatak.gotov) li.classList.add("gotov");

    const tekst = document.createElement("span");
    tekst.textContent = zadatak.tekst;

    const gumbBrisi = document.createElement("button");
    gumbBrisi.classList.add("brisi");
    gumbBrisi.textContent = "✕";

    // Klik na redak = označi kao gotov
    li.addEventListener("click", function () {
      promijeniStanje(zadatak.id);
    });

    // Klik na X = obriši (stopPropagation sprječava i označavanje)
    gumbBrisi.addEventListener("click", function (event) {
      event.stopPropagation();
      obrisiZadatak(zadatak.id);
    });

    li.appendChild(tekst);
    li.appendChild(gumbBrisi);
    popis.appendChild(li);
  });

  // Brojač preostalih (nezavršenih) zadataka
  const preostalo = zadaci.filter(z => !z.gotov).length;
  brojac.textContent = `Preostalo zadataka: ${preostalo} od ${zadaci.length}`;
}

// ---------- 4) DOGAĐAJI ----------
gumbDodaj.addEventListener("click", dodajZadatak);

// Enter u polju za unos također dodaje zadatak
unos.addEventListener("keydown", function (event) {
  if (event.key === "Enter") dodajZadatak();
});

// Filtri
filterGumbi.forEach(function (gumb) {
  gumb.addEventListener("click", function () {
    trenutniFilter = gumb.dataset.filter;
    filterGumbi.forEach(g => g.classList.remove("aktivan"));
    gumb.classList.add("aktivan");
    prikaziZadatke();
  });
});

// ---------- 5) START ----------
prikaziZadatke();
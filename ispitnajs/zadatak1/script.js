// ============================================================
// ZADATAK 11 - MINI TRGOVINA (FUNKCIJE VIŠEG REDA)
// Datoteka: script.js  (mapa: 11_trgovina)
// ============================================================

// ---------- 1) PODACI: polje objekata ----------
const proizvodi = [
  { id: 1, naziv: "Jabuke (1 kg)", kategorija: "hrana",   cijena: 1.8 },
  { id: 2, naziv: "Kruh",          kategorija: "hrana",   cijena: 1.2 },
  { id: 3, naziv: "Sir",           kategorija: "hrana",   cijena: 6.5 },
  { id: 4, naziv: "Sok od naranče",kategorija: "pice",    cijena: 2.1 },
  { id: 5, naziv: "Mineralna voda",kategorija: "pice",    cijena: 0.9 },
  { id: 6, naziv: "Slušalice",     kategorija: "tehnika", cijena: 24.99 },
  { id: 7, naziv: "USB stick",     kategorija: "tehnika", cijena: 9.5 },
  { id: 8, naziv: "Miš",           kategorija: "tehnika", cijena: 15 }
];

// Košarica: polje objekata { id, naziv, cijena, kolicina }
let kosarica = [];
let popust = 0;              // npr. 0.1 = 10 %
let nacinSortiranja = "";    // "rastuce", "padajuce", "naziv"

// ---------- 2) DOHVAT DOM ELEMENATA ----------
const traziEl = document.getElementById("trazi");
const kategorijaEl = document.getElementById("kategorija");
const maxCijenaEl = document.getElementById("maxCijena");
const proizvodiEl = document.getElementById("proizvodi");
const kosaricaEl = document.getElementById("kosarica");
const ukupnoEl = document.getElementById("ukupno");
const brojArtikalaEl = document.getElementById("brojArtikala");
const kodEl = document.getElementById("kod");
const porukaKodEl = document.getElementById("porukaKod");

// ---------- 3) PRIKAZ PROIZVODA (filter + sort + forEach) ----------
function prikaziProizvode() {
  const tekst = traziEl.value.toLowerCase();
  const kategorija = kategorijaEl.value;
  const maxCijena = parseFloat(maxCijenaEl.value);

  // filter: pretraga, kategorija i najveća cijena
  let rezultat = proizvodi.filter(function (p) {
    const zadovoljavaTekst = p.naziv.toLowerCase().includes(tekst);
    const zadovoljavaKat = kategorija === "sve" || p.kategorija === kategorija;
    const zadovoljavaCijenu = isNaN(maxCijena) || p.cijena <= maxCijena;
    return zadovoljavaTekst && zadovoljavaKat && zadovoljavaCijenu;
  });

  // sort: radi na kopiji (filter je već napravio novo polje)
  if (nacinSortiranja === "rastuce") rezultat.sort((a, b) => a.cijena - b.cijena);
  if (nacinSortiranja === "padajuce") rezultat.sort((a, b) => b.cijena - a.cijena);
  if (nacinSortiranja === "naziv") rezultat.sort((a, b) => a.naziv.localeCompare(b.naziv, "hr"));

  proizvodiEl.innerHTML = "";

  if (rezultat.length === 0) {
    proizvodiEl.textContent = "Nema proizvoda koji odgovaraju pretrazi.";
    return;
  }

  rezultat.forEach(function (p) {
    const kartica = document.createElement("div");
    kartica.classList.add("proizvod");
    kartica.innerHTML = `
      <h3>${p.naziv}</h3>
      <div class="kat">${p.kategorija}</div>
      <div class="cijena">${p.cijena.toFixed(2)} €</div>
    `;

    const gumb = document.createElement("button");
    gumb.classList.add("gumb");
    gumb.textContent = "Dodaj u košaricu";
    gumb.addEventListener("click", function () {
      dodajUKosaricu(p.id);
    });

    kartica.appendChild(gumb);
    proizvodiEl.appendChild(kartica);
  });
}

// ---------- 4) KOŠARICA ----------
function dodajUKosaricu(id) {
  const postojeci = kosarica.find(stavka => stavka.id === id);
  if (postojeci) {
    postojeci.kolicina++;
  } else {
    const p = proizvodi.find(pr => pr.id === id);
    kosarica.push({ id: p.id, naziv: p.naziv, cijena: p.cijena, kolicina: 1 });
  }
  prikaziKosaricu();
}

function ukloniIzKosarice(id) {
  kosarica = kosarica.filter(stavka => stavka.id !== id);
  prikaziKosaricu();
}

function prikaziKosaricu() {
  kosaricaEl.innerHTML = "";

  kosarica.forEach(function (stavka) {
    const li = document.createElement("li");
    li.innerHTML = `<span>${stavka.naziv} × ${stavka.kolicina}</span>
                    <span>${(stavka.cijena * stavka.kolicina).toFixed(2)} €</span>`;

    const gumb = document.createElement("button");
    gumb.textContent = "✕";
    gumb.addEventListener("click", function () {
      ukloniIzKosarice(stavka.id);
    });
    li.appendChild(gumb);
    kosaricaEl.appendChild(li);
  });

  // reduce: zbroj cijena i broj artikala
  const zbroj = kosarica.reduce((suma, s) => suma + s.cijena * s.kolicina, 0);
  const brojArtikala = kosarica.reduce((suma, s) => suma + s.kolicina, 0);

  const zaPlatiti = zbroj * (1 - popust);
  ukupnoEl.textContent = zaPlatiti.toFixed(2) + " €";
  brojArtikalaEl.textContent = brojArtikala;
}

// DODATNI IZAZOV: kod za popust (npr. POPUST10 = 10 %)
function primijeniKod() {
  const kod = kodEl.value.trim().toUpperCase();
  if (kod === "POPUST10") {
    popust = 0.1;
    porukaKodEl.textContent = "Popust od 10 % je primijenjen!";
    porukaKodEl.className = "porukaKod uspjeh";
  } else {
    popust = 0;
    porukaKodEl.textContent = "Neispravan kod (probaj POPUST10).";
    porukaKodEl.className = "porukaKod greska";
  }
  prikaziKosaricu();
}

// ---------- 5) DOGAĐAJI ----------
// "input" se događa pri svakoj promjeni teksta; "change" kad se promijeni odabir
traziEl.addEventListener("input", prikaziProizvode);
kategorijaEl.addEventListener("change", prikaziProizvode);
maxCijenaEl.addEventListener("input", prikaziProizvode);

document.getElementById("sortRastuce").addEventListener("click", function () {
  nacinSortiranja = "rastuce";
  prikaziProizvode();
});
document.getElementById("sortPadajuce").addEventListener("click", function () {
  nacinSortiranja = "padajuce";
  prikaziProizvode();
});
document.getElementById("sortNaziv").addEventListener("click", function () {
  nacinSortiranja = "naziv";
  prikaziProizvode();
});

document.getElementById("gumbKod").addEventListener("click", primijeniKod);
document.getElementById("gumbPrazni").addEventListener("click", function () {
  kosarica = [];
  prikaziKosaricu();
});

// ---------- 6) START ----------
prikaziProizvode();
prikaziKosaricu();
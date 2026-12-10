// ============================================================
// ZADATAK 9 - BANKOVNI RAČUN POMOĆU KONSTRUKTORA
// Datoteka: script.js  (mapa: 9_bankovni_racun)
// ============================================================

// ---------- 1) KONSTRUKTOR Racun ----------
function Racun(vlasnik, pocetnoStanje) {
  this.vlasnik = vlasnik;
  this.stanje = pocetnoStanje;
  this.povijest = []; // polje objekata {vrsta, iznos}
}

// Metode dodane na prototype (dijele ih svi računi)
Racun.prototype.uplati = function (iznos) {
  if (isNaN(iznos) || iznos <= 0) {
    return { uspjeh: false, poruka: "Unesi ispravan iznos veći od 0!" };
  }
  this.stanje += iznos;
  this.povijest.push({ vrsta: "uplata", iznos: iznos });
  return { uspjeh: true, poruka: `Uplaćeno ${iznos.toFixed(2)} €` };
};

Racun.prototype.isplati = function (iznos) {
  if (isNaN(iznos) || iznos <= 0) {
    return { uspjeh: false, poruka: "Unesi ispravan iznos veći od 0!" };
  }
  if (iznos > this.stanje) {
    return { uspjeh: false, poruka: "Nedovoljno sredstava na računu!" };
  }
  this.stanje -= iznos;
  this.povijest.push({ vrsta: "isplata", iznos: iznos });
  return { uspjeh: true, poruka: `Isplaćeno ${iznos.toFixed(2)} €` };
};

// DODATNI IZAZOV: obračun kamate od 2 %
Racun.prototype.obracunajKamatu = function () {
  const kamata = this.stanje * 0.02;
  if (kamata <= 0) {
    return { uspjeh: false, poruka: "Nema stanja za obračun kamate!" };
  }
  this.stanje += kamata;
  this.povijest.push({ vrsta: "uplata", iznos: kamata, opis: "kamata" });
  return { uspjeh: true, poruka: `Kamata ${kamata.toFixed(2)} € dodana na račun` };
};

// ---------- 2) IZRADA RAČUNA ----------
const racun = new Racun("Ivan Horvat", 500);

// ---------- 3) DOHVAT DOM ELEMENATA ----------
const vlasnikEl = document.getElementById("vlasnik");
const stanjeEl = document.getElementById("stanje");
const iznosEl = document.getElementById("iznos");
const porukaEl = document.getElementById("poruka");
const povijestEl = document.getElementById("povijest");
const gumbUplati = document.getElementById("gumbUplati");
const gumbIsplati = document.getElementById("gumbIsplati");
const gumbKamata = document.getElementById("gumbKamata");

// ---------- 4) FUNKCIJE ----------

// Prikazuje poruku (uspjeh = zelena, greška = crvena)
function prikaziPoruku(rezultat) {
  porukaEl.textContent = rezultat.poruka;
  porukaEl.className = "poruka " + (rezultat.uspjeh ? "uspjeh" : "greska");
}

// Osvježava stanje i povijest
function osvjeziPrikaz() {
  vlasnikEl.textContent = "Vlasnik: " + racun.vlasnik;
  stanjeEl.textContent = racun.stanje.toFixed(2) + " €";

  povijestEl.innerHTML = "";
  racun.povijest.forEach(function (t) {
    const li = document.createElement("li");
    li.classList.add(t.vrsta);
    const znak = t.vrsta === "uplata" ? "+" : "−";
    const opis = t.opis ? ` (${t.opis})` : "";
    li.textContent = `${t.vrsta === "uplata" ? "Uplata" : "Isplata"}${opis}: ${znak}${t.iznos.toFixed(2)} €`;
    povijestEl.prepend(li); // najnovija transakcija na vrhu
  });
}

// Zajednička funkcija za uplatu i isplatu (funkcija višeg reda: prima metodu kao callback)
function izvrsiTransakciju(metoda) {
  const iznos = parseFloat(iznosEl.value);
  const rezultat = metoda.call(racun, iznos); // call postavlja this na račun
  prikaziPoruku(rezultat);
  if (rezultat.uspjeh) iznosEl.value = "";
  osvjeziPrikaz();
}

// ---------- 5) DOGAĐAJI ----------
gumbUplati.addEventListener("click", function () {
  izvrsiTransakciju(racun.uplati);
});
gumbIsplati.addEventListener("click", function () {
  izvrsiTransakciju(racun.isplati);
});
gumbKamata.addEventListener("click", function () {
  prikaziPoruku(racun.obracunajKamatu());
  osvjeziPrikaz();
});

// ---------- 6) START ----------
osvjeziPrikaz();
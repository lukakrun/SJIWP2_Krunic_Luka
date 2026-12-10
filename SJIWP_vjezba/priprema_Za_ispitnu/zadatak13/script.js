// ============================================================
// VJEŽBA 2 (DOM) - REGISTRACIJSKI OBRAZAC
// Datoteka: script.js  (mapa: 13_dom_obrazac)
// ============================================================

// ---------- 1) DOHVAT ELEMENATA ----------
const kartica = document.getElementById("kartica");
const ime = document.getElementById("ime");
const email = document.getElementById("email");
const lozinka = document.getElementById("lozinka");
const lozinka2 = document.getElementById("lozinka2");
const prikaziLozinku = document.getElementById("prikaziLozinku");
const gumbRegistriraj = document.getElementById("gumbRegistriraj");
const rezultat = document.getElementById("rezultat");

const porukaIme = document.getElementById("porukaIme");
const porukaEmail = document.getElementById("porukaEmail");
const porukaLozinka = document.getElementById("porukaLozinka");
const porukaLozinka2 = document.getElementById("porukaLozinka2");

// ---------- 2) POMOĆNA FUNKCIJA ----------
// Označi polje kao valjano / nevaljano i ispiši poruku ispod njega.
// Vraća true ili false da bismo kasnije znali je li sve u redu.
function oznaci(polje, porukaEl, valjano, tekst) {
  polje.classList.remove("valjano", "nevaljano");
  porukaEl.classList.remove("valjano", "nevaljano");

  const klasa = valjano ? "valjano" : "nevaljano";
  polje.classList.add(klasa);
  porukaEl.classList.add(klasa);
  porukaEl.textContent = tekst;
  return valjano;
}

// ---------- 3) FUNKCIJE ZA PROVJERU SVAKOG POLJA ----------
function provjeriIme() {
  const v = ime.value.trim();
  return v.length >= 4
    ? oznaci(ime, porukaIme, true, "Korisničko ime je u redu ✔")
    : oznaci(ime, porukaIme, false, "Najmanje 4 znaka (trenutno: " + v.length + ")");
}

function provjeriEmail() {
  const v = email.value.trim();
  // jednostavna provjera: mora imati @ i točku nakon @
  const valjan = v.includes("@") && v.indexOf(".", v.indexOf("@")) > v.indexOf("@") + 1;
  return valjan
    ? oznaci(email, porukaEmail, true, "E-mail je u redu ✔")
    : oznaci(email, porukaEmail, false, "Unesi ispravan e-mail (npr. ime@primjer.hr)");
}

function provjeriLozinku() {
  const v = lozinka.value;
  return v.length >= 6
    ? oznaci(lozinka, porukaLozinka, true, "Lozinka je dovoljno duga ✔")
    : oznaci(lozinka, porukaLozinka, false, "Najmanje 6 znakova (trenutno: " + v.length + ")");
}

function provjeriLozinku2() {
  const jednake = lozinka2.value !== "" && lozinka2.value === lozinka.value;
  return jednake
    ? oznaci(lozinka2, porukaLozinka2, true, "Lozinke se podudaraju ✔")
    : oznaci(lozinka2, porukaLozinka2, false, "Lozinke se ne podudaraju");
}

// ---------- 4) DOGAĐAJI ----------

// "input" - provjera uživo dok korisnik tipka
ime.addEventListener("input", provjeriIme);
email.addEventListener("input", provjeriEmail);
lozinka.addEventListener("input", function () {
  provjeriLozinku();
  if (lozinka2.value !== "") provjeriLozinku2(); // ponovo provjeri i drugo polje
});
lozinka2.addEventListener("input", provjeriLozinku2);

// "change" - checkbox mijenja tip polja (password <-> text)
prikaziLozinku.addEventListener("change", function () {
  const tip = prikaziLozinku.checked ? "text" : "password";
  lozinka.type = tip;
  lozinka2.type = tip;
});

// Klik na "Registriraj se"
gumbRegistriraj.addEventListener("click", function () {
  // Pozovemo SVE provjere (ne smijemo stati na prvoj grešci)
  const rezultati = [provjeriIme(), provjeriEmail(), provjeriLozinku(), provjeriLozinku2()];
  const sveUredu = rezultati.every(function (r) { return r === true; });

  if (sveUredu) {
    rezultat.textContent = `Dobrodošao, ${ime.value.trim()}! Registracija uspješna 🎉`;
    rezultat.className = "rezultat uspjeh";
    kartica.classList.add("uspjeh");
  } else {
    rezultat.textContent = "Ispravi označena polja.";
    rezultat.className = "rezultat greska";
    kartica.classList.remove("uspjeh");
  }
});
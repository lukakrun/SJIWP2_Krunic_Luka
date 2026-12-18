// ============================================================
// VJEŽBA 3 (OBJEKTI) - AUTOMOBIL
// Datoteka: script.js  (mapa: 14_objekt_automobil)
// ============================================================

// ---------- 1) OBJEKT Automobil: svojstva + metode ----------
// Svaka metoda vraća objekt { uspjeh, poruka } koji zatim prikazujemo na stranici.
const Automobil = {
  // --- svojstva ---
  marka: "Samsung",
  brzina: 0,           // km/h
  maxBrzina: 100,
  gorivo: 50,          // litre
  spremnik: 100,       // najveća količina goriva
  upaljen: false,

  // --- metode ---
  upali() {
    if (this.upaljen) return { uspjeh: false, poruka: "Mobitel već raqdi!" };
    if (this.gorivo <= 0) return { uspjeh: false, poruka: "Nema baterije!" };
    this.upaljen = true;
    return { uspjeh: true, poruka: "Mobitel upaljen." };
  },

  ugasi() {
    if (!this.upaljen) return { uspjeh: false, poruka: "mobitel je već ugašen!" };
    if (this.brzina > 0) return { uspjeh: false, poruka: "Prvo ugasi mobitel" };
    this.upaljen = false;
    return { uspjeh: true, poruka: "mobitel je ugašen." };
  },

  ubrzaj() {
    if (!this.upaljen) return { uspjeh: false, poruka: "Prvo upali mobitel!" };
    if (this.brzina >= this.maxBrzina) return { uspjeh: false, poruka: "Dosegnuta maksimalna radnja!" };

    this.brzina = Math.min(this.maxBrzina, this.brzina + 20);
    this.gorivo = Math.max(0, this.gorivo - 5); // svako ubrzanje troši 5 L

    // Ako je gorivo potrošeno, auto staje i motor se gasi
    if (this.gorivo === 0) {
      this.brzina = 0;
      this.upaljen = false;
      return { uspjeh: false, poruka: "Ostao si bez baterije, Mobitel se ugasio." };
    }
    return { uspjeh: true, poruka: "Ubrzavaš…" };
  },

  uspori() {
    if (this.brzina === 0) return { uspjeh: false, poruka: "mobitel je već ugašen!" };
    this.brzina = Math.max(0, this.brzina - 20);
    return { uspjeh: true, poruka: "smanjujes radnju…" };
  },

  natoci() {
    if (this.upaljen) return { uspjeh: false, poruka: "Ugasi mobitel prije punjenja!" };
    if (this.gorivo >= this.spremnik) return { uspjeh: false, poruka: "baterija je puna!" };
    this.gorivo = Math.min(this.spremnik, this.gorivo + 10);
    return { uspjeh: true, poruka: "Napunjeno 10 % BATERIJE." };
  }
};

// ---------- 2) DOHVAT ELEMENATA ----------
const motorEl = document.getElementById("motor");
const brzinaEl = document.getElementById("brzina");
const gorivoEl = document.getElementById("gorivo");
const trakaBrzina = document.getElementById("trakaBrzina");
const trakaGorivo = document.getElementById("trakaGorivo");
const porukaEl = document.getElementById("poruka");

// ---------- 3) PRIKAZ STANJA OBJEKTA NA STRANICI ----------
// Čita svojstva objekta i upisuje ih u elemente
function osvjeziPrikaz(rezultat) {
  // motor
  motorEl.textContent = Automobil.upaljen ? "upaljen" : "ugašen";
  motorEl.className = "lampica " + (Automobil.upaljen ? "upaljen" : "ugasen");

  // brojevi
  brzinaEl.textContent = Automobil.brzina;
  gorivoEl.textContent = Automobil.gorivo;

  // trake (širina u postocima)
  trakaBrzina.style.width = (Automobil.brzina / Automobil.maxBrzina) * 100 + "%";
  trakaGorivo.style.width = (Automobil.gorivo / Automobil.spremnik) * 100 + "%";

  // DODATNI IZAZOV: traka goriva postaje crvena ispod 15 L
  trakaGorivo.classList.toggle("malo", Automobil.gorivo < 15);

  // poruka koju je vratila metoda
  if (rezultat) {
    porukaEl.textContent = rezultat.poruka;
    porukaEl.className = "poruka" + (rezultat.uspjeh ? " uspjeh" : "");
  }
}

// ---------- 4) POVEZIVANJE GUMBA S METODAMA OBJEKTA ----------
document.getElementById("gumbUpali").addEventListener("click", function () {
  osvjeziPrikaz(Automobil.upali());
});
document.getElementById("gumbUgasi").addEventListener("click", function () {
  osvjeziPrikaz(Automobil.ugasi());
});
document.getElementById("gumbUbrzaj").addEventListener("click", function () {
  osvjeziPrikaz(Automobil.ubrzaj());
});
document.getElementById("gumbUspori").addEventListener("click", function () {
  osvjeziPrikaz(Automobil.uspori());
});
document.getElementById("gumbNatoci").addEventListener("click", function () {
  osvjeziPrikaz(Automobil.natoci());
});

// ---------- 5) START ----------
osvjeziPrikaz();
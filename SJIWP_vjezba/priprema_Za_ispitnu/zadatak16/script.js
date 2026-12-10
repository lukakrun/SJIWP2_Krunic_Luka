// ============================================================
// VJEŽBA 5 (SVE ZAJEDNO) - UHVATI KRTICU
// DOM + objekt i metode + callback funkcije + addEventListener
// + setTimeout / setInterval
// Datoteka: script.js  (mapa: 16_krticar)
// ============================================================

// ---------- 1) DOHVAT ELEMENATA ----------
const plocaEl = document.getElementById("ploca");
const bodoviEl = document.getElementById("bodovi");
const vrijemeEl = document.getElementById("vrijeme");
const rekordEl = document.getElementById("rekord");
const porukaEl = document.getElementById("poruka");
const gumbStart = document.getElementById("gumbStart");

const BROJ_RUPA = 9;
const TRAJANJE_IGRE = 20; // sekundi

// ---------- 2) IZRADA RUPA (DOM: createElement + appendChild) ----------
const rupe = []; // polje svih elemenata rupa

for (let i = 0; i < BROJ_RUPA; i++) {
  const rupa = document.createElement("div");
  rupa.classList.add("rupa");

  // klik na rupu = pokušaj pogotka
  rupa.addEventListener("click", function () {
    Igra.pogodi(i);
  });

  plocaEl.appendChild(rupa);
  rupe.push(rupa);
}

// ---------- 3) OBJEKT Igra ----------
const Igra = {
  // --- svojstva ---
  bodovi: 0,
  rekord: 0,
  preostalo: TRAJANJE_IGRE,
  traje: false,
  aktivnaRupa: -1,     // indeks rupe u kojoj je krtica (-1 = nijedna)
  timerKrtice: null,   // id setTimeout-a koji skriva krticu
  sljedecaKrtica: null,// id setTimeout-a koji prikazuje novu krticu
  timerIgre: null,     // id setInterval-a (odbrojavanje)

  // --- metode ---
  pocni() {
    this.bodovi = 0;
    this.preostalo = TRAJANJE_IGRE;
    this.traje = true;
    this.aktivnaRupa = -1;

    porukaEl.textContent = "";
    gumbStart.disabled = true;
    this.osvjezi();

    // odbrojavanje: svake sekunde smanji vrijeme (setInterval)
    this.timerIgre = setInterval(() => {
      this.preostalo--;
      this.osvjezi();
      if (this.preostalo <= 0) this.zavrsi();
    }, 1000);

    this.pojaviKrticu();
  },

  // Prikaže krticu u nasumičnoj rupi (različitoj od prethodne)
  pojaviKrticu() {
    if (!this.traje) return;

    let nova;
    do {
      nova = Math.floor(Math.random() * BROJ_RUPA);
    } while (nova === this.aktivnaRupa);

    this.aktivnaRupa = nova;
    rupe[nova].classList.add("krtica");

    // Krtica se sama sakrije nakon 600–1000 ms (setTimeout)
    const trajanje = 600 + Math.random() * 400;
    this.timerKrtice = setTimeout(() => {
      this.sakrijKrticu();
      this.zakaziSljedecu();
    }, trajanje);
  },

  // Makne krticu iz trenutne rupe
  sakrijKrticu() {
    if (this.aktivnaRupa !== -1) {
      rupe[this.aktivnaRupa].classList.remove("krtica");
      this.aktivnaRupa = -1;
    }
  },

  // Nakon kratke pauze (300 ms) prikaže novu krticu
  zakaziSljedecu() {
    this.sljedecaKrtica = setTimeout(() => this.pojaviKrticu(), 300);
  },

  // Pokušaj pogotka rupe s danim indeksom
  pogodi(indeks) {
    if (!this.traje) return;

    if (indeks === this.aktivnaRupa) {
      this.bodovi++;
      clearTimeout(this.timerKrtice);          // krtica je uhvaćena, prekini njezin timeout
      rupe[indeks].classList.add("pogodak");   // kratki zeleni bljesak
      setTimeout(() => rupe[indeks].classList.remove("pogodak"), 150);
      this.sakrijKrticu();
      this.zakaziSljedecu();
    } else if (this.bodovi > 0) {
      this.bodovi--;                           // promašaj oduzima bod (ne ispod 0)
    }
    this.osvjezi();
  },

  // Prikaz bodova i vremena
  osvjezi() {
    bodoviEl.textContent = this.bodovi;
    vrijemeEl.textContent = this.preostalo;
    rekordEl.textContent = this.rekord;
  },

  // Kraj igre: zaustavi sve timere, prikaži rezultat
  zavrsi() {
    this.traje = false;
    clearInterval(this.timerIgre);
    clearTimeout(this.timerKrtice);
    clearTimeout(this.sljedecaKrtica);
    this.sakrijKrticu();

    if (this.bodovi > this.rekord) {
      this.rekord = this.bodovi;
      porukaEl.textContent = `Kraj! Novi rekord: ${this.bodovi} bodova! 🏆`;
    } else {
      porukaEl.textContent = `Kraj! Osvojio si ${this.bodovi} bodova.`;
    }

    this.preostalo = 0;
    this.osvjezi();
    gumbStart.disabled = false;
    gumbStart.textContent = "Igraj ponovno";
  }
};

// ---------- 4) DOGAĐAJI ----------
gumbStart.addEventListener("click", function () {
  Igra.pocni();
});

// Tipke 1–9 odgovaraju rupama (dodatni izazov)
document.addEventListener("keydown", function (event) {
  const broj = parseInt(event.key);
  if (broj >= 1 && broj <= 9) {
    Igra.pogodi(broj - 1);
  }
});

// ---------- 5) START ----------
Igra.osvjezi();
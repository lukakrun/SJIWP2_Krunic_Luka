// ============================================================
// ZADATAK 7 - ŠTOPERICA
// Datoteka: script.js  (mapa: 7_stopwatch)
// ============================================================

// ---------- 1) OBJEKT Stoperica ----------
const Stoperica = {
  // svojstva
  protekloMs: 0,       // ukupno proteklo vrijeme u ms (kad je zaustavljena)
  vrijemePocetka: 0,   // Date.now() u trenutku pokretanja
  intervalId: null,    // id intervala
  radi: false,         // radi li štoperica
  krugovi: [],         // polje vremena krugova (u ms)

  // Pokreće štopericu (ako već radi, ne radi ništa -> nema dvostrukog intervala)
  start(callback) {
    if (this.radi) return;
    this.radi = true;
    this.vrijemePocetka = Date.now();
    // setInterval ponavlja funkciju svakih 10 ms
    this.intervalId = setInterval(callback, 10);
  },

  // Zaustavlja štopericu i pamti proteklo vrijeme
  stop() {
    if (!this.radi) return;
    this.protekloMs += Date.now() - this.vrijemePocetka;
    clearInterval(this.intervalId);
    this.radi = false;
  },

  // Vraća ukupno trenutno vrijeme u ms
  trenutnoVrijeme() {
    return this.radi
      ? this.protekloMs + (Date.now() - this.vrijemePocetka)
      : this.protekloMs;
  },

  // Sprema krug (vrijeme od prošlog kruga)
  krug() {
    const ukupno = this.trenutnoVrijeme();
    const zbrojPrethodnih = this.krugovi.reduce((zbroj, k) => zbroj + k, 0);
    this.krugovi.push(ukupno - zbrojPrethodnih);
  },

  reset() {
    this.stop();
    this.protekloMs = 0;
    this.krugovi = [];
  }
};

// ---------- 2) DOHVAT DOM ELEMENATA ----------
const zaslon = document.getElementById("zaslon");
const krugoviEl = document.getElementById("krugovi");
const gumbStart = document.getElementById("gumbStart");
const gumbStop = document.getElementById("gumbStop");
const gumbKrug = document.getElementById("gumbKrug");
const gumbReset = document.getElementById("gumbReset");

// ---------- 3) FUNKCIJE ----------

// Pretvara milisekunde u tekst "MM:SS.ss"
function formatiraj(ms) {
  const minute = Math.floor(ms / 60000);
  const sekunde = Math.floor((ms % 60000) / 1000);
  const stotinke = Math.floor((ms % 1000) / 10);
  return (
    String(minute).padStart(2, "0") + ":" +
    String(sekunde).padStart(2, "0") + "." +
    String(stotinke).padStart(2, "0")
  );
}

// Osvježava prikaz vremena (poziva ga setInterval)
function osvjeziZaslon() {
  zaslon.textContent = formatiraj(Stoperica.trenutnoVrijeme());
}

// Iscrtava popis krugova; DODATNI IZAZOV: označi najbrži i najsporiji krug
function prikaziKrugove() {
  krugoviEl.innerHTML = "";
  const k = Stoperica.krugovi;
  const najbrzi = Math.min(...k);
  const najsporiji = Math.max(...k);

  k.forEach(function (vrijeme, indeks) {
    const li = document.createElement("li");
    li.textContent = `Krug ${indeks + 1}: ${formatiraj(vrijeme)}`;
    if (k.length > 1 && vrijeme === najbrzi) li.classList.add("najbrzi");
    if (k.length > 1 && vrijeme === najsporiji) li.classList.add("najsporiji");
    krugoviEl.appendChild(li);
  });
}

// Uključuje/isključuje gumbe ovisno o stanju
function osvjeziGumbe() {
  gumbStart.disabled = Stoperica.radi;
  gumbStop.disabled = !Stoperica.radi;
  gumbKrug.disabled = !Stoperica.radi;
  zaslon.classList.toggle("radi", Stoperica.radi);
}

// Akcije (koriste ih i gumbi i tipkovnica)
function pokreni() {
  Stoperica.start(osvjeziZaslon);
  osvjeziGumbe();
}
function zaustavi() {
  Stoperica.stop();
  osvjeziZaslon();
  osvjeziGumbe();
}
function spremiKrug() {
  if (!Stoperica.radi) return;
  Stoperica.krug();
  prikaziKrugove();
}
function resetiraj() {
  Stoperica.reset();
  osvjeziZaslon();
  krugoviEl.innerHTML = "";
  osvjeziGumbe();
}

// ---------- 4) DOGAĐAJI ----------
gumbStart.addEventListener("click", pokreni);
gumbStop.addEventListener("click", zaustavi);
gumbKrug.addEventListener("click", spremiKrug);
gumbReset.addEventListener("click", resetiraj);

// Tipkovnica: razmak = start/stop, L = krug, R = reset
document.addEventListener("keydown", function (event) {
  const tipka = event.key.toLowerCase();
  if (event.key === " ") {
    event.preventDefault();
    Stoperica.radi ? zaustavi() : pokreni();
  } else if (tipka === "l") {
    spremiKrug();
  } else if (tipka === "r") {
    resetiraj();
  }
});

// ---------- 5) START ----------
osvjeziZaslon();
osvjeziGumbe();
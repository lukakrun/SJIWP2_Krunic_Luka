// 1. Dohvaćamo HTML elemente pomoću DOM-a.
const unosImena = document.getElementById("ime");
const gumb = document.getElementById("prikazi");
const poruka = document.getElementById("poruka");

// 2. Reagiramo na klik gumba.
gumb.addEventListener("click", function () {
    const ime = unosImena.value.trim();

    // 3. Provjeravamo je li korisnik upisao ime.
    if (ime === "") {
        poruka.textContent = "Molimo unesite ime!";
    } else {
        poruka.textContent = `Pozdrav, ${ime}! Dobrodošao na stranicu.`;
    }
});

const tekst = document.getElementById("tekst");

let povecaj = document.getElementById("povecaj");
povecaj.addEventListener("click", function () {
    let trenutnaVelicina = parseFloat(window.getComputedStyle(tekst).fontSize);
    tekst.style.fontSize = (trenutnaVelicina + 2) + "px";
});

let smanji = document.getElementById("smanji");
smanji.addEventListener("click", function () {
    let trenutnaVelicina = parseFloat(window.getComputedStyle(tekst).fontSize);
    tekst.style.fontSize = (trenutnaVelicina - 2) + "px";
});



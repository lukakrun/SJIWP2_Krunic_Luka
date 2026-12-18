const tekst = document.getElementById("tekst");

document.getElementById("crvena").addEventListener("click", function () {
    tekst.style.color = "red";
});

document.getElementById("plava").addEventListener("click", function () {
    tekst.style.color = "blue";
});

document.getElementById("zelena").addEventListener("click", function () {
    tekst.style.color = "green";
});

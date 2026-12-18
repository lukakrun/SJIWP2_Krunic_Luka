let brojKlikova = 0;
const prikaz = document.getElementById("broj");
document.getElementById("plus").addEventListener("click", function () {
    brojKlikova++;
    prikaz.textContent = `Broj klikova: ${brojKlikova}`;
});
document.getElementById("reset").addEventListener("click", function () {
    brojKlikova = 0;
    prikaz.textContent = `Broj klikova: ${brojKlikova}`;
});

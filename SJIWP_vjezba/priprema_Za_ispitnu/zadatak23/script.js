const proizvod = {
    naziv: "Laptop",
    cijena: 850,
    kolicina: 3,
    prikazi: function () {
        document.getElementById("proizvod").innerHTML =
            `Naziv: ${this.naziv}<br>Cijena: ${this.cijena} €<br>Količina: ${this.kolicina}`;
    }
};
document.getElementById("prikazi").addEventListener("click", function () {
    proizvod.prikazi();
});

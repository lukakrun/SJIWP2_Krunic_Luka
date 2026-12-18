const racun = {
    stanje: 100,
    prikazi: function () {
        document.getElementById("stanje").textContent = `Stanje računa: ${this.stanje} €`;
    },
    uplati: function () {
        this.stanje += 20;
        this.prikazi();
    },
    isplati: function () {
        if (this.stanje >= 10) this.stanje -= 10;
        else alert("Nema dovoljno sredstava.");
        this.prikazi();
    }
};
racun.prikazi();
document.getElementById("uplata").addEventListener("click", () => racun.uplati());
document.getElementById("isplata").addEventListener("click", () => racun.isplati());

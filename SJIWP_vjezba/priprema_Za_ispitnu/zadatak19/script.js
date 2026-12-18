// Objekt automobil sadrži svojstva i metode.
const automobil = {
    marka: "BMW",
    model: "Serija 3",
    godina: 2020,
    brzina: 50,

    prikaziPodatke: function () {
        document.getElementById("podaci").innerHTML =
            `Marka: ${this.marka}<br>` +
            `Model: ${this.model}<br>` +
            `Godina: ${this.godina}<br>` +
            `Trenutna brzina: ${this.brzina} km/h`;
    },

    ubrzaj: function () {
        this.brzina += 10;
        this.prikaziPodatke();
    },

    uspori: function () {
        this.brzina -= 10;
        if (this.brzina < 0) this.brzina = 0;
        this.prikaziPodatke();
    }
};

// Prikaz na početku.
automobil.prikaziPodatke();

// Klikovi pozivaju metode objekta.
document.getElementById("ubrzaj").addEventListener("click", function () {
    automobil.ubrzaj();
});

document.getElementById("uspori").addEventListener("click", function () {
    automobil.uspori();
});

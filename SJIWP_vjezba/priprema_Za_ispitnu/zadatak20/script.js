const semafor = {
    trenutnoSvjetlo: 0,
    timerId: null,
    redoslijed: ["crveno", "crveno-zuto", "zeleno", "zuto"],

    promijeniSvjetlo: function () {
        const stanje = this.redoslijed[this.trenutnoSvjetlo];
        document.querySelectorAll(".svjetlo").forEach(el => {
            el.className = "svjetlo";
        });

        if (stanje === "crveno" || stanje === "crveno-zuto") {
            document.getElementById("crveno").classList.add("on-red");
        }
        if (stanje === "crveno-zuto" || stanje === "zuto") {
            document.getElementById("zuto").classList.add("on-yellow");
        }
        if (stanje === "zeleno") {
            document.getElementById("zeleno").classList.add("on-green");
        }

        document.getElementById("stanje").textContent = "Trenutno: " + stanje;
        this.trenutnoSvjetlo = (this.trenutnoSvjetlo + 1) % this.redoslijed.length;
    },

    pokreni: function () {
        if (this.timerId !== null) return;
        this.promijeniSvjetlo();
        const ponovi = () => {
            this.promijeniSvjetlo();
            this.timerId = setTimeout(ponovi, 2000); // callback funkcija
        };
        this.timerId = setTimeout(ponovi, 2000);
    },

    zaustavi: function () {
        clearTimeout(this.timerId);
        this.timerId = null;
    }
};

document.getElementById("pokreni").addEventListener("click", () => semafor.pokreni());
document.getElementById("zaustavi").addEventListener("click", () => semafor.zaustavi());

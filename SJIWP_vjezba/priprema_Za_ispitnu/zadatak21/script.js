const ime = document.getElementById("ime");
const ispis = document.getElementById("ispis");
document.getElementById("gumb").addEventListener("click", function () {
    if (ime.value.trim() === "") {
        ispis.textContent = "Upiši svoje ime.";
        return;
    }
    const sat = new Date().getHours();
    let pozdrav;
    if (sat < 12) pozdrav = "Dobro jutro";
    else if (sat < 18) pozdrav = "Dobar dan";
    else pozdrav = "Dobra večer";
    ispis.textContent = `${pozdrav}, ${ime.value}!`;
});

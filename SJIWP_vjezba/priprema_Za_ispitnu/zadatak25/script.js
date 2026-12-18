document.getElementById("baci").addEventListener("click", function () {
    const broj = Math.floor(Math.random() * 6) + 1;
    document.getElementById("broj").textContent = `Dobio si: ${broj}`;
});

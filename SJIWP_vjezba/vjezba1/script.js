
const textInput = document.getElementById("textInput");
const letterCount = document.getElementById("letterCount");

textInput.addEventListener("input", function() {
    letterCount.textContent = textInput.value.length;
});

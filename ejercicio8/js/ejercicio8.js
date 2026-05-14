function calculate() {

    let num = Number(document.getElementById("num").value)
    if (num % 2 === 0) {
        document.getElementById("show").textContent = "Par"

    } else {
        document.getElementById("show").textContent = "impar"

    }
}
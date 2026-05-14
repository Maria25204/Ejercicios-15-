function numbers() {
    let numberone = Number(document.getElementById("numberone").value)
    let numbertwo = Number(document.getElementById("numbertwo").value)

    if (numberone > numbertwo) {
         
        document.getElementById("result").textContent = "El primer número e mayor"

        
    }else if (numbertwo > numberone) {
            document.getElementById("result").textContent = "El segundo nùmero es mayor"
        } else {
        document.getElementById("result").textContent ="son iguales"
    }
    
}
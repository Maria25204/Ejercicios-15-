let age = Number(prompt("Coloque su edad:"))
let permission = prompt("¿Cuenta con un permiso?")

if (age >= 18 && permission === "si") {
    console.log("acceso permitido")
    
} else {
    console.log("Acceso denegado")
    
}
let user = Number(prompt("Escriba la tabla de multiplicar que desea:"))

function tabla(valor) {

    for (let i = 1;i <= 12 ; i++) {
        console.log(valor + "x"+ i, "=" + (valor * i))
        
    }
    console.log("La tabla de:" , valor)
} tabla(user);
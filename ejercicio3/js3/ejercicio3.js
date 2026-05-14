let calculate = prompt("Ingrese la operaación : suma,resta,multiplicación,división,modúlo o potencia");
let onenum = Number(prompt("Primer número"))
let twonum = Number(prompt("Segundo número"))

function Operation(One , Two , calculate1){
    switch (calculate1) {
        case "suma":
            let suma = One + Two 
            console.log("Resultado: " , suma)
            break; 
            case "resta":
            let resta = One - Two 
            console.log("Resultado: " , resta)
            break;
            case "multiplicación":
            let multiplicación = One * Two 
            console.log("Resultado: " , multiplicación)
            break;
            case "división":
            let división = One / Two 
            console.log("Resultado: ", división)
            break;
            case "módulo":
            let módulo = One % Two 
            console.log("Resultado: " , módulo)
            break;
            case "potencia":
            let potencia = One ** Two 
            console.log("Resultado: ", potencia)
            break;
    
        default:
            break;
            console.log("Es incorrecto")
    }
    
}Operation(onenum ,twonum , calculate)
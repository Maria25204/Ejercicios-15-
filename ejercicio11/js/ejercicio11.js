let numbers = Number(prompt("Escriba los números 1, 2 o 3:"))

function option(numero) {
    switch (numero) {
        case 1:
            alert(" Saludar: Holaa buen@s dias/tardes/noches")

            break;
        case 2:
            alert(" Mostrar fecha : Hoy es el 13 de mayo de 2026 ")

            break;
            case 3:
            alert(" Mostrar fecha : Hoy es el 13 de mayo de 2026 ")

            break;

        default:
        alert("No valido")
            break;
    }

}option(numbers);
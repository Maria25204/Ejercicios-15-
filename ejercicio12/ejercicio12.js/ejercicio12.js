let days = Number(prompt("Puede escribir un número desde 1 hasta 7:"))

function option(day) {
    switch (day) {
        case 1:
            alert("Lunes")

            break;
        case 2:
            alert("Martes")

            break;
            case 3:
            alert("Miércoles ")

            break;
            case 4:
            alert("Jueves ")
            break;
            case 5:
            alert("Viernes")
            break;
            case 6:
            alert("Sabádo ")
            break;
            case 3:
            alert("Domingo")
            break;

        default:
        alert("No valido")
            break;
    }

}option(days);
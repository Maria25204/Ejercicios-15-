function grades() {

    let nota = Number(prompt("nota"))

    if (nota >= 90 && nota <= 100 ) {
        alert("A")

    }else if (nota >= 80 && nota <= 89) {
            alert("B")
            
        } else if ( nota >= 70 && nota <= 79) {
            alert("c")
            
    } else  {
        alert("probado")
}
}
grades();
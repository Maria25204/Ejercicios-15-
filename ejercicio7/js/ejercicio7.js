function num(){

let number1 = Number(document.getElementById("number").value)

if (number > 0 ){
    document.getElementById("messaje").textContent = "Es positivo"
}else if(number < 0){
    document.getElementById("messaje").textContent = "Es negativo"
}else{
    document.getElementById("messaje").textContent = "Es cero"

}
}
var notaexamefinal,contEstudantes=0, contReprovados =0, contAprovados =0, contExameFinal =0
do{
var nota1= parseFloat(prompt("Digite nota1 ( Digite -1 para encerrar) "))
var nota2= parseFloat(prompt("Digite nota2 (Digite -1 para encerrar) "))
var media =(nota1+nota2)/2
//alert(media)
if(media<=4){
    alert("Reprovado :(")
    contReprovados++

}
else if (media >4 && media<6){
    contExameFinal++
    alert("Exame final")
    notaexamefinal=parseFloat(prompt("Nota final"))
    media=(media+notaexamefinal)/2
    if(media>5){
        alert("Aprovado :)")
        contAprovados++
    }else{
    alert("Reprovado :(")
    contReprovados++
    }
}
else{
    alert("Aprovado :)")
    contAprovados++
}

}while(nota1!=-1 || nota2!=-1)
    alert(`${contAprovados}\n${contReprovados}\n${contExameFinal}`)
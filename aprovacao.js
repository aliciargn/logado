var examefinal; contExamefinal = 0, contAprovados = 0, contReprovados = 0;
do{
var notaA = parseFloat(prompt("Digite sua primeira nota\n(Digite -1 para encerrar)"))
var notaB = parseFloat(prompt("Digite sua segunda nota\n(Digite -1 para encerrar)"))
var media = (notaA + notaB)/2
alert(media)
if(media<3){
    contReprovados++;
    alert("Reprovado :(")
}
else if( media>=3 && media<6){
    contExamefinal++
    alert("Exame final")
examefinal = parseFloat(prompt("Digite a nota do exame final:"))
media = (examefinal + media)/2
if(media > 5)
    alert("Aprovado :)")
else
    alert("Reprovado :(")
}
else
    contAprovados++
    alert("Aprovado :)")
}while(notaA!=-1 || notaB!=-1)
    alert(`Alunos Aprovados:${contAprovados}\n Alunos Reprovados: ${contReprovados}\n Alunos de Exame Final: ${contExamefinal}`)



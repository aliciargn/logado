function soma (a,b){
    return a + b
}
function subtracao(a,b){
    return a - b
}
function multiplicacao (a,b){
    return a * b
}
function divisao (a,b){
    return a / b
}
do{
var opcao = prompt("Qual operação:\n 1.Soma\n 2.Subtração\n 3.Multiplicação\n 4.Divisão")
var a = parseInt(prompt("Digite um número"))
var b = parseInt(prompt("Digite um número"))
switch(opcao){
    case '1':
        alert(soma(a,b));break;
    case '2':
        alert(subtracao(a,b));break;
    case '3':
        alert(multiplicacao(a,b));break;
    case '4':
        alert(divisao(a,b).toFixed(2));break;
    default:    
        alert("Opção Inválida")    
}
}while(opcao != '0')





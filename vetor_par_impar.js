const vetorpar = [], vetorimpar = [];
let quantidade = parseInt(prompt("Quantos números?"))
let contpar = 0, contimpar = 0;
for(let i = 0; i<quantidade; i++){
    let numero = parseInt(prompt("Digite o número:"))
    if(numero%2==0){
    vetorpar[contpar] = numero
    contpar++
    }
    else{
    vetorimpar[contimpar] = numero
    contimpar++
}
}
document.writeln("Vetor par <br>")
for(let i = 0; i<contpar; i++){
    document.writeln(vetorpar[i])
}
document.writeln("<br> Vetor Ímpar <br>")
for(let i = 0; i<contimpar; i++){
    document.writeln(vetorimpar[i])
}
   

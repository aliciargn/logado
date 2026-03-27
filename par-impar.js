let quantidade, contpar = 0, contimpar = 0, numeros;
quantidade = parseInt(prompt("Quantos números?"))
for(let i = 0; i<quantidade; i++){
    numeros= parseInt(prompt("Digite o número:"))
    if(numeros%2==0){
        contpar++;
    }
    else
        contimpar++;
}
    alert(`${contpar} pares foram digitados\n${contimpar} ímpares foram digitados`)

const numeros = []
let tamanho = parseInt(prompt("Quantos números tem esse vetor?"))
for(let i = 0; i < tamanho; i++){
    numeros[i] = parseInt(prompt("Digite um número"))
}
for(let i = 0; i < tamanho; i++){
    document.writeln(numeros[i] + ",")
}


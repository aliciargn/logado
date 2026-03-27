const vetor = []
let soma = 0
let pessoas = parseInt(prompt(" Quantas pessoas vão  participar? "))
for(let i = 0; i<pessoas; i++ ){
    vetor[i] = parseFloat(prompt("Contribuição"))
    soma += vetor[i]
}
alert(`Vaquinha: R$ ${soma}`)
for(let i = 0; i<pessoas; i++){
    document.writeln(vetor[i])
}
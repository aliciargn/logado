const tabuada = [1,2,3,4,5,6,7,8,9,10]
const resultado = []
var n = parseInt(prompt("Digite o número:"))
for(let i = 0; i<10; i++){
 resultado[i] = tabuada[i] * n   
}
for(let i = 0; i<10; i++){
    document.writeln(`${n} * ${tabuada[i]} = ${resultado[i]}<br>`)
}

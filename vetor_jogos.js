const jogos_inverno = []
let inverno = 1924, i = 0;
var eventos = 0;

for(inverno = 1924; inverno<= 2026; inverno+=4){
    jogos_inverno[eventos]= inverno;
    eventos++
}
for(i=0; i<eventos; i++){
    document.writeln(jogos_inverno[i])
}
/*const vetor = []
var contaEvento=0;
let pan = 1924; 
var i =0

// while(pan<=2026){
//     pan+=4
// }
for(i = pan; i<=2026; i+=4){
//for(i = 1924; i<=2026; i+=4){
    vetor[i]=pan;
   // document.writeln(vetor[i])
    contaEvento++
}
alert(`Teve ${contaEvento} eventos esportivos`)
for(let i = 0; i<contaEvento; i++){
    document.writeln(vetor[i])
}*/

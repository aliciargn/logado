let lugares = 50;
let ingressos = parseInt(prompt("Quantos ingressos foram vendidos?"))
let quantidade = lugares - ingressos
if(quantidade>0)
    alert("Ainda restam lugares disponíveis\n" + quantidade + "Lugares disponíveis")
else
    alert("Sessão lotada")

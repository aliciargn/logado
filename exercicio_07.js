/* Um caixa eletrônico deve contar quantas notas de 10$ serão entregues para sacar um determinado valor. Exemplo: Se o cliente pedir 80$, serão entregues 8 notas de 10$. Utilize a estrutura while.*/
let valor = parseInt(prompt("Quanto será sacado?"))
let notas = 0;
while(valor>=10){
    valor = valor - 10
    notas++;
}
alert("Quantidade de notas de 10:" + notas)

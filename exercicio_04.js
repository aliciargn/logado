/*Fazer um programa que "pensa" em um número secreto e o usuário tenta adivinhar*/
let numsecreto = 3;
let adivinhe = parseInt(prompt("Tente adivinhar o número secreto, digite de 1 a 10:"))
if (adivinhe == numsecreto)
    alert(" Você acertou!!! ")
else
    alert(" Você errou :(\n O número correto é 3 ")
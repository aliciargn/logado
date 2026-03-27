let tarefas = []
for(let i = 1; i<=5; i++){
    tarefas[i] = prompt("Quais tarefas serão realizadas?")
}
for(let i = 1; i<= 5; i++){
    document.writeln(i + "-" + tarefas[i])
}
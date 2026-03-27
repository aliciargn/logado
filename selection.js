function selectionSort(arr) {
    alert(" Números não ordenados : " + arr)
  let n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let menorvalor = i;

    // Procura o menor elemento no restante do array
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[menorvalor]) {
        menorvalor = j;
      }
    }

    // Troca o menor elemento encontrado com o elemento atual
    if (menorvalor !== i) {
      let temp = arr[i];
      arr[i] = arr[menorvalor];
      arr[menorvalor] = temp;
    }
  }

  return arr;
}

// Exemplo de uso
let numeros = [64, 25, 12, 22, 11];
document.writeln(" Números ordenados : " + selectionSort(numeros)); 

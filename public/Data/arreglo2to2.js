// Arreglo original
var arreglo = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

// Nuevo arreglo para almacenar pares de elementos
var paresDeElementos = [];

// Iterar sobre el arreglo original de dos en dos
for (var i = 0; i < arreglo.length; i += 2) {
    // Verificar si hay suficientes elementos para formar un par
    if (i + 1 < arreglo.length) {
        // Agregar un par de elementos al nuevo arreglo
        paresDeElementos.push([arreglo[i], arreglo[i + 1]]);
    } else {
        paresDeElementos.push([arreglo[i]])
    }
}

// Mostrar el nuevo arreglo
console.log(paresDeElementos[5]);


// Ejercicio 4: Recursión de suma

function sumaRecursiva(arr) {
    if (arr.length === 0) {
        return 0;
    }
    return arr[0] + sumaRecursiva(arr.slice(1));
}

// Ejemplo de uso:
const numeros = [1, 2, 3, 4, 5];
console.log(sumaRecursiva(numeros)); // 15
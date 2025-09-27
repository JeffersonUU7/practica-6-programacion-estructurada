// Ejercicio 1: Closure acumulador

function crearAcumulador() {
    let total = 0;
    return function(numero) {
        total += numero;
        console.log(`Total acumulado: ${total}`);
        return total;
    };
}

// Ejemplo de uso:
const suma = crearAcumulador();
suma(5); // Total acumulado: 5
suma(2); // Total acumulado: 7
suma(6); // Total acumulado: 13
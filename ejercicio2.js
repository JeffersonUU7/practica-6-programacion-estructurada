// Ejercicio 2: Callback de operación

function operar(a, b, callback) {
    return callback(a, b);
}

// Callbacks de ejemplo:
function mostrarSuma(x, y) {
    console.log(`Suma: ${x + y}`);
    return x + y;
}

function mostrarResta(x, y) {
    console.log(`Resta: ${x - y}`);
    return x - y;
}

function mostrarProducto(x, y) {
    console.log(`Producto: ${x * y}`);
    return x * y;
}

// Ejemplo de uso:
operar(5, 3, mostrarSuma);      // Suma: 8
operar(5, 3, mostrarResta);     // Resta: 2
operar(5, 3, mostrarProducto);  // Producto: 15
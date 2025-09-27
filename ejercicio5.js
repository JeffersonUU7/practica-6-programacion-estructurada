// Ejercicio 5: Buscar elemento con arrow y find

const personas = [
    { nombre: "Ken", edad: 17 },
    { nombre: "Alexx", edad: 20 },
    { nombre: "Josue", edad: 16 },
    { nombre: "Fabri", edad: 22 }
];

const mayorDeEdad = personas.find(persona => persona.edad > 18);

console.log(mayorDeEdad); // { nombre: "Alexx", edad: 20 }
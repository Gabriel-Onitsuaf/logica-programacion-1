// Solicitar los números al usuario
let num1 = Number(prompt("Ingresa el primer número:"));
let num2 = Number(prompt("Ingresa el segundo número:"));
let num3 = Number(prompt("Ingresa el tercer número:"));

// Guardar los números en un arreglo
let numeros = [num1, num2, num3];

// Verificar si todos los números son iguales
if (num1 === num2 && num2 === num3) {
    console.log("Los tres números son iguales:", num1);
} else {
    // Ordenar de mayor a menor
    let mayorAMenor = [...numeros].sort((a, b) => b - a);
    console.log("Ordenados de mayor a menor:", mayorAMenor.join(", "));

    // Ordenar de menor a mayor
    let menorAMayor = [...numeros].sort((a, b) => a - b);
    console.log("Ordenados de menor a mayor:", menorAMayor.join(", "));

    // Identificar mayor, centro y menor
    let mayor = mayorAMenor[0];
    let centro = mayorAMenor[1];
    let menor = mayorAMenor[2];

    console.log("Número mayor:", mayor);
    console.log("Número del centro:", centro);
    console.log("Número menor:", menor);
}

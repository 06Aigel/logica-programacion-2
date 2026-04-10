let celsius;

// Validación con ciclo
do {
    celsius = prompt("Ingresa la temperatura en grados Celsius:");
    celsius = Number(celsius);

    if (isNaN(celsius)) {
        alert("Error: Ingresa un número válido");
    }

} while (isNaN(celsius));

// Conversiones
let fahrenheit = (celsius * 9/5) + 32;
let kelvin = celsius + 273.15;

// Mostrar en consola
console.log("Grados Kelvin:", kelvin);
console.log("Grados Fahrenheit:", fahrenheit);

// Mostrar en el DOM
document.body.innerHTML = `
    <h2>Resultados</h2>
    <p>Grados Kelvin: ${kelvin}</p>
    <p>Grados Fahrenheit: ${fahrenheit}</p>
`;
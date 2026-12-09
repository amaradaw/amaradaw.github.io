function calcularPromedio(arr) {
    let suma = arr.reduce((acumulador, actual) => acumulador + actual, 0);
    return suma / arr.length;
}

document.getElementById("btnPromedio").addEventListener("click", () => {
    let arr = document.getElementById("numeros").value.split(",").map(Number);
    let promedio = calcularPromedio(arr);
    document.getElementById("resultado").textContent = `El promedio es: ${promedio.toFixed(2)}`;
});
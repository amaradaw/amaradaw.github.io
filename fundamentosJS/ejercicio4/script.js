document.getElementById("btnPedir").addEventListener("click", () => {
    let num1 = Number(prompt("Introduce el primer número:"));
    let num2 = Number(prompt("Introduce el segundo número:"));
    let suma = num1 + num2;

    console.log(`La suma de ${num1} + ${num2} es: ${suma}`);
    document.getElementById("resultado").textContent = `Suma: ${num1} + ${num2} = ${suma}`;
});
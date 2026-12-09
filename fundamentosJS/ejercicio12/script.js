function filtrarPares(arr) {
    return arr.filter(num => num % 2 === 0);
}

document.getElementById("btnFiltrar").addEventListener("click", () => {
    let arr = document.getElementById("numeros").value.split(",").map(Number);
    let pares = filtrarPares(arr);
    document.getElementById("resultado").textContent = `Pares: [${pares.join(", ")}]`;
});
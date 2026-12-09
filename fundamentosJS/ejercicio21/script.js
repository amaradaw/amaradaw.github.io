function filtrarMayores(arr, valor) {
    return arr.filter(num => num > valor);
}

document.getElementById("btnFiltrar").addEventListener("click", () => {
    let arr = document.getElementById("numeros").value.split(",").map(Number);
    let valor = Number(document.getElementById("valor").value);
    let mayores = filtrarMayores(arr, valor);
    document.getElementById("resultado").textContent = `Mayores que ${valor}: [${mayores.join(", ")}]`;
});
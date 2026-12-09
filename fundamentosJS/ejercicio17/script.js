document.getElementById("btnOrdenar").addEventListener("click", () => {
    let arr = document.getElementById("numeros").value.split(",").map(Number);
    arr.sort((a, b) => a - b);
    document.getElementById("resultado").textContent = `Ordenado: [${arr.join(", ")}]`;
});
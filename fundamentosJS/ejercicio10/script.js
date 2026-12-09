function encontrarMayor(arr) {
    return Math.max(...arr);
}

document.getElementById("btnMayor").addEventListener("click", () => {
    let arr = document.getElementById("numeros").value.split(",").map(Number);
    let mayor = encontrarMayor(arr);
    document.getElementById("resultado").textContent = `El número más grande es: ${mayor}`;
});
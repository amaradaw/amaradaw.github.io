function azar(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

document.getElementById("btnAzar").addEventListener("click", () => {
    let min = Number(document.getElementById("min").value);
    let max = Number(document.getElementById("max").value);
    let resultado = azar(min, max);
    document.getElementById("resultado").textContent = `azar(${min}, ${max}) ➔ ${resultado}`;
});
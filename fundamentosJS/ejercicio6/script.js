document.getElementById("btnComprobar").addEventListener("click", () => {
    let valor = document.getElementById("numeroInput").value;
    if (valor === "") {
        document.getElementById("resultado").textContent = "Por favor, escribe un número.";
        return;
    }
    let numero = Number(valor);
    let resultado = (numero % 2 === 0) ? `El ${numero} es PAR` : `El ${numero} es IMPAR`;
    document.getElementById("resultado").textContent = resultado;
});
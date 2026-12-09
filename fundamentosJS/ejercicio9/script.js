function invertirCadena(texto) {
    return texto.split("").reverse().join("");
}

document.getElementById("btnInvertir").addEventListener("click", () => {
    let texto = document.getElementById("cadena").value;
    document.getElementById("resultado").textContent = invertirCadena(texto);
});
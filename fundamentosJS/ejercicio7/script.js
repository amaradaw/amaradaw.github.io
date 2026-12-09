function contarVocales(palabra) {
    const vocales = "aeiouáéíóúüAEIOUÁÉÍÓÚÜ";
    let contador = 0;

    for (let i = 0; i < palabra.length; i++) {
        if (vocales.includes(palabra[i])) {
            contador++;
        }
    }
    return contador;
}

document.getElementById("btnContar").addEventListener("click", () => {
    let texto = document.getElementById("palabra").value;
    let total = contarVocales(texto);
    document.getElementById("resultado").textContent = `"${texto}" tiene ${total} vocal(es).`;
});
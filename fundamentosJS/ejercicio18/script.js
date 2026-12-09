function palabraMasLarga(frase) {
    let palabras = frase.trim().split(/\s+/);
    let masLarga = "";

    for (let i = 0; i < palabras.length; i++) {
        if (palabras[i].length > masLarga.length) {
            masLarga = palabras[i];
        }
    }
    return masLarga;
}

document.getElementById("btnBuscar").addEventListener("click", () => {
    let frase = document.getElementById("frase").value;
    let larga = palabraMasLarga(frase);
    document.getElementById("resultado").textContent = `Palabra más larga: "${larga}" (${larga.length} letras)`;
});
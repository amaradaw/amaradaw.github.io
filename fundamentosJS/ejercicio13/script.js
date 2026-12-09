document.getElementById("btnContar").addEventListener("click", () => {
    let frase = document.getElementById("frase").value.trim();
    let palabras = frase === "" ? [] : frase.split(/\s+/);
    document.getElementById("resultado").textContent = `La frase tiene ${palabras.length} palabra(s).`;
});
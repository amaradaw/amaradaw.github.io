function esPalindromo(palabra) {
    let limpia = palabra.toLowerCase().trim();
    let invertida = limpia.split("").reverse().join("");
    return limpia === invertida && limpia !== "";
}

document.getElementById("btnVerificar").addEventListener("click", () => {
    let palabra = document.getElementById("palabra").value;
    let resultado = esPalindromo(palabra) 
        ? `"${palabra}" SÍ es un palíndromo.` 
        : `"${palabra}" NO es un palíndromo.`;
    document.getElementById("resultado").textContent = resultado;
});
function convertirMayusMinus(cadena) {
    return {
        mayusculas: cadena.toUpperCase(),
        minusculas: cadena.toLowerCase()
    };
}

document.getElementById("btnConvertir").addEventListener("click", () => {
    let texto = document.getElementById("texto").value;
    let res = convertirMayusMinus(texto);
    document.getElementById("resultado").innerHTML = 
        `<strong>Mayúsculas:</strong> ${res.mayusculas}<br>
         <strong>Minúsculas:</strong> ${res.minusculas}`;
});
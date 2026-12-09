function celsiusAFahrenheit(celsius) {
    return (celsius * 9 / 5) + 32;
}

document.getElementById("btnConvertir").addEventListener("click", () => {
    let c = Number(document.getElementById("celsius").value);
    let f = celsiusAFahrenheit(c);
    document.getElementById("resultado").textContent = `${c} °C = ${f.toFixed(2)} °F`;
});
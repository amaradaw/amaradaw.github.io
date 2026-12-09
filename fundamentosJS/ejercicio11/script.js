document.getElementById("btnGenerar").addEventListener("click", () => {
    let conteo = {};

    for (let i = 0; i < 100; i++) {
        let num = Math.floor(Math.random() * 20) + 1;
        conteo[num] = (conteo[num] || 0) + 1;
    }

    let distintos = Object.keys(conteo).length;
    console.table(conteo);

    document.getElementById("resultado").innerHTML = 
        `Han aparecido <strong>${distintos}</strong> números distintos (de 20 posibles).<br>
        <small>Detalle (Número: veces): ${JSON.stringify(conteo)}</small>`;
});
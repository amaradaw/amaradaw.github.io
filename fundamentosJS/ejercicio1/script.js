function ejecutarEjercicio1() {
    let texto = "Hola DAW";
    let numero = 2026;
    let booleano = true;
    let indefinido;
    let nulo = null;
    let lista = [1, 2, 3];
    let objeto = { modulo: "DWECL" };

    console.log("String:", texto, "| Tipo:", typeof texto);
    console.info("Number:", numero, "| Tipo:", typeof numero);
    console.debug("Boolean:", booleano, "| Tipo:", typeof booleano);
    console.log("Undefined:", indefinido, "| Tipo:", typeof indefinido);
    console.error("Null (error histórico de JS):", nulo, "| Tipo:", typeof nulo);
    console.info("Array:", lista, "| Tipo:", typeof lista);
    console.log("Object:", objeto, "| Tipo:", typeof objeto);

    document.getElementById("resultado").innerHTML = 
        `Variables mostradas en consola:<br>
        • texto (${typeof texto})<br>
        • numero (${typeof numero})<br>
        • booleano (${typeof booleano})<br>
        • nulo (${typeof nulo})`;
}

document.getElementById("btnEjecutar").addEventListener("click", ejecutarEjercicio1);
ejecutarEjercicio1();
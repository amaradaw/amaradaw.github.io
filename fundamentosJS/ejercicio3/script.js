const persona = {
    nombre: "Amara",
    edad: 21,
    estudianteDAW: true,
    beca: null,
    notaMedia: undefined,
    aficiones: ["Programar", "Leer", "Música"],
    direccion: {
        ciudad: "Granada",
        codigoPostal: 18001
    }
};

document.getElementById("btnMostrar").addEventListener("click", () => {
    console.log("Objeto persona (console.log):", persona);
    console.table(persona);

    document.getElementById("resultado").innerHTML = 
        `<strong>Nombre:</strong> ${persona.nombre}<br>
         <strong>Ciudad:</strong> ${persona.direccion.ciudad}<br>
         <strong>Aficiones:</strong> ${persona.aficiones.join(", ")}`;
});
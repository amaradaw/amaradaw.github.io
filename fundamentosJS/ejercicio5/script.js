document.getElementById("btnComprobar").addEventListener("click", () => {
    let numero = Number(prompt("Introduce un número entero:"));
    let mensaje = (numero % 2 === 0) ? `El número ${numero} es PAR` : `El número ${numero} es IMPAR`;
    
    console.log(mensaje);
    document.getElementById("resultado").textContent = mensaje;
});
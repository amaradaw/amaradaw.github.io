import {
  calcularPromedio,
  contarPalabras,
  esPar,
  invertirTexto,
  sumar,
} from "../src/utilidades.js";
import { renderizarLista } from "../src/dom.js";

/**
 * RETO AUTÓNOMO
 * Suite refactorizada y ampliada para cubrir src/utilidades.js y src/dom.js,
 * incluyendo casos borde y comprobaciones del DOM.
 * Ejecuta con: npm run test:reto
 */

describe("sumar", () => {
  it("suma dos números positivos", () => {
    expect(sumar(2, 2)).toBe(4);
  });

  it("suma números negativos", () => {
    expect(sumar(-5, -3)).toBe(-8);
  });

  it("mantiene el valor al sumar cero", () => {
    expect(sumar(10, 0)).toBe(10);
  });
});

describe("esPar", () => {
  it("detecta números pares positivos y negativos", () => {
    expect(esPar(2)).toBe(true);
    expect(esPar(-4)).toBe(true);
  });

  it("detecta números impares positivos y negativos", () => {
    expect(esPar(3)).toBe(false);
    expect(esPar(-7)).toBe(false);
  });
});

describe("invertirTexto", () => {
  it("invierte un texto conservando mayúsculas y signos", () => {
    expect(invertirTexto("Hola!")).toBe("!aloH");
  });

  it("devuelve el mismo carácter si el texto tiene longitud 1", () => {
    expect(invertirTexto("a")).toBe("a");
  });
});

describe("calcularPromedio", () => {
  it("devuelve el propio valor cuando la lista tiene un solo número", () => {
    expect(calcularPromedio([5])).toBe(5);
  });

  it("calcula el promedio con números negativos", () => {
    expect(calcularPromedio([-4, 2, 8])).toBe(2);
  });

  it("redondea el promedio a dos decimales", () => {
    expect(calcularPromedio([1, 2, 2])).toBe(1.67);
    expect(calcularPromedio([10, 10, 11])).toBe(10.33);
  });
});

describe("contarPalabras", () => {
  it("devuelve 0 para una cadena vacía o solo con espacios", () => {
    expect(contarPalabras("")).toBe(0);
    expect(contarPalabras("   \t\n  ")).toBe(0);
  });

  it("cuenta una sola palabra sin espacios", () => {
    expect(contarPalabras("javascript")).toBe(1);
  });

  it("separa palabras por tabuladores y saltos de línea", () => {
    expect(contarPalabras("uno\tdos\ntres")).toBe(3);
  });
});

describe("renderizarLista", () => {
  let contenedor;

  beforeEach(() => {
    contenedor = document.createElement("div");
  });

  it("crea una lista ul con la clase lista-tareas, la inserta y la devuelve", () => {
    const lista = renderizarLista(contenedor, ["Uno", "Dos"]);

    expect(lista.tagName).toBe("UL");
    expect(lista.className).toBe("lista-tareas");
    expect(contenedor.contains(lista)).toBe(true);
    expect(contenedor.querySelector("ul.lista-tareas")).toBe(lista);
  });

  it("renderiza cada elemento como un li en el mismo orden", () => {
    const lista = renderizarLista(contenedor, ["Instalar", "Probar", "Entregar"]);
    const items = Array.from(lista.querySelectorAll("li"));

    expect(items).toHaveLength(3);
    expect(items.map((item) => item.textContent)).toEqual([
      "Instalar",
      "Probar",
      "Entregar",
    ]);
  });

  it("limpia el contenido previo del contenedor antes de renderizar", () => {
    contenedor.innerHTML = "<p>Contenido antiguo</p><span>Extra</span>";

    renderizarLista(contenedor, ["Nueva tarea"]);

    expect(contenedor.querySelector("p")).toBeNull();
    expect(contenedor.querySelector("span")).toBeNull();
    expect(contenedor.childNodes).toHaveLength(1);
    expect(contenedor.children).toHaveLength(1);
    expect(contenedor.textContent).toBe("Nueva tarea");
    expect(contenedor.querySelectorAll("li")).toHaveLength(1);
  });

  it("renderiza una lista vacía sin elementos li cuando no hay tareas", () => {
    const lista = renderizarLista(contenedor, []);

    expect(lista.tagName).toBe("UL");
    expect(lista.className).toBe("lista-tareas");
    expect(lista.querySelectorAll("li")).toHaveLength(0);
  });
});

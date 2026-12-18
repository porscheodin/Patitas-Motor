const assert = require("assert");
const Pila = require("../src/Pila");
const Editor = require("../src/Editor");

// --- Pruebas unitarias de Pila ---
const pila = new Pila();
assert.strictEqual(pila.estaVacia(), true);
assert.strictEqual(pila.tamanio(), 0);
assert.strictEqual(pila.verTope(), null);
assert.strictEqual(pila.desapilar(), null);

pila.apilar("uno");
pila.apilar("dos");
assert.strictEqual(pila.estaVacia(), false);
assert.strictEqual(pila.tamanio(), 2);
assert.strictEqual(pila.verTope(), "dos");
assert.strictEqual(pila.desapilar(), "dos");
assert.strictEqual(pila.desapilar(), "uno");
assert.strictEqual(pila.desapilar(), null);
assert.strictEqual(pila.estaVacia(), true);

// --- Pruebas de Editor con la secuencia del reto ---
const editor = new Editor();
const mascota = "Lola";

const A = { fecha: "01/03", motivo: "A - Vacunación", veterinario: "Dra. Ríos", costo: 85000 };
const B = { fecha: "10/03", motivo: "B - Control", veterinario: "Dr. Gómez", costo: 40000 };
const C = { fecha: "20/03", motivo: "C - Limpieza", veterinario: "Dra. Ríos", costo: 150000 };

function obtenerEstado(paso, resultadoAccion) {
  const historial = editor.registro.obtenerHistorial(mascota);
  const motivos = historial ? historial.aArreglo().map((a) => a.motivo.split(" ")[0]) : [];
  const deshacer = editor.pilaDeshacer.aArreglo().reverse().map((a) => a.descripcion);
  const rehacer = editor.pilaRehacer.aArreglo().reverse().map((a) => a.descripcion);

  console.log(`\n[${paso}]`);
  console.log("  Historial:", motivos);
  console.log("  Pila Deshacer (base -> tope):", deshacer);
  console.log("  Pila Rehacer  (base -> tope):", rehacer);
  if (resultadoAccion !== undefined) {
    console.log("  Retorno:", resultadoAccion === null ? "null (no hizo nada)" : resultadoAccion.descripcion || resultadoAccion);
  }
  return { motivos, deshacer, rehacer };
}

// 1. agregar A
editor.agregar(mascota, A);
let estado = obtenerEstado("1. agregar A");
assert.deepStrictEqual(estado.motivos, ["A"]);

// 2. agregar B
editor.agregar(mascota, B);
estado = obtenerEstado("2. agregar B");
assert.deepStrictEqual(estado.motivos, ["A", "B"]);

// 3. eliminar A
editor.eliminar(mascota, (atencion) => atencion.motivo === A.motivo);
estado = obtenerEstado("3. eliminar A");
assert.deepStrictEqual(estado.motivos, ["B"]);

// 4. deshacer (revierte eliminar A -> vuelve [A, B])
editor.deshacer();
estado = obtenerEstado("4. deshacer");
assert.deepStrictEqual(estado.motivos, ["A", "B"]);

// 5. deshacer (revierte agregar B -> queda [A])
editor.deshacer();
estado = obtenerEstado("5. deshacer");
assert.deepStrictEqual(estado.motivos, ["A"]);

// 6. rehacer (reaplica agregar B -> vuelve [A, B])
editor.rehacer();
estado = obtenerEstado("6. rehacer");
assert.deepStrictEqual(estado.motivos, ["A", "B"]);

// 7. agregar C (agrega C y vacía pilaRehacer)
editor.agregar(mascota, C);
estado = obtenerEstado("7. agregar C");
assert.deepStrictEqual(estado.motivos, ["A", "B", "C"]);
assert.strictEqual(editor.pilaRehacer.estaVacia(), true);

// 8. rehacer (pilaRehacer vacía -> no hace nada)
const ultimoRehacer = editor.rehacer();
estado = obtenerEstado("8. rehacer", ultimoRehacer);
assert.strictEqual(ultimoRehacer, null);
assert.deepStrictEqual(estado.motivos, ["A", "B", "C"]);

console.log("\nTodas las verificaciones de Pila y Editor pasaron correctamente.");

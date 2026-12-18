const assert = require("assert");
const RegistroClinico = require("../src/RegistroClinico");
const ListaEnlazada = require("../src/ListaEnlazada");

// 1. Cargar los historiales de Lola, Toby y Mía (mismos datos de reporte.js)
const registro = new RegistroClinico();

registro.registrarAtencion("Lola (Gata)", { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });
registro.registrarAtencion("Lola (Gata)", { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
registro.registrarAtencion("Lola (Gata)", { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });

registro.registrarAtencion("Toby (Perro)", { fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 });
registro.registrarAtencion("Toby (Perro)", { fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 });
registro.registrarAtencion("Toby (Perro)", { fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });

registro.registrarAtencion("Mía (Gata)", { fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 });
registro.registrarAtencion("Mía (Gata)", { fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 });

// 2. Comparar versión iterativa vs recursiva en cada mascota
for (const mascota of Object.keys(registro.historiales)) {
  const historial = registro.obtenerHistorial(mascota);

  // Tamaño iterativo vs recursivo
  const tamIterativo = historial.obtenerTamanio();
  const tamRecursivo = historial.tamanioRecursivo();
  assert.strictEqual(tamRecursivo, tamIterativo);

  // Costo total iterativo vs recursivo
  let costoIterativo = 0;
  historial.recorrer((atencion) => {
    costoIterativo += atencion.costo;
  });
  const costoRecursivo = historial.costoTotalRecursivo();
  assert.strictEqual(costoRecursivo, costoIterativo);

  // Buscar iterativo vs recursivo (existente e inexistente)
  const vacunaIter = historial.buscar((a) => a.motivo === "Vacunación anual");
  const vacunaRec = historial.buscarRecursivo((a) => a.motivo === "Vacunación anual");
  assert.deepStrictEqual(vacunaRec, vacunaIter);

  const inexistenteIter = historial.buscar((a) => a.motivo === "Cirugía ocular");
  const inexistenteRec = historial.buscarRecursivo((a) => a.motivo === "Cirugía ocular");
  assert.strictEqual(inexistenteRec, null);
  assert.strictEqual(inexistenteRec, inexistenteIter);

  console.log(`\n=== ${mascota} ===`);
  console.log(`Tamaño -> iterativo: ${tamIterativo} | recursivo: ${tamRecursivo}`);
  console.log(`Costo  -> iterativo: $${costoIterativo} | recursivo: $${costoRecursivo}`);
  console.log(`Vacuna -> iterativo: ${vacunaIter ? vacunaIter.fecha : "sin registro"} | recursivo: ${vacunaRec ? vacunaRec.fecha : "sin registro"}`);
  console.log("Historial al revés (más reciente -> más antigua):");
  historial.imprimirAlReves((a) => {
    console.log(`  - [${a.fecha}] ${a.motivo} ($${a.costo})`);
  });
}

// 3. Prueba de estrés con 100.000 atenciones
console.log("\n=== PRUEBA DE ESTRÉS: 100.000 ATENCIONES ===");
const listaMasiva = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
  listaMasiva.agregarAlFinal({ fecha: "18/11", motivo: `Atención #${i + 1}`, costo: 1000 });
}

console.log("obtenerTamanio() O(1):", listaMasiva.obtenerTamanio());

try {
  const resultado = listaMasiva.tamanioRecursivo();
  console.log("tamanioRecursivo():", resultado);
} catch (error) {
  console.log("Error en tamanioRecursivo() con 100.000 nodos:", `${error.name}: ${error.message}`);
}

console.log("\nTodas las comparaciones iterativo vs recursivo pasaron correctamente.");

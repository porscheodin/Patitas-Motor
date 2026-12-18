const assert = require("assert");
const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require("../src/catalogo");

// Clona una categoría sin mutar el catálogo exportado para probar antes y después
const especializada = catalogo.subcategorias[0].subcategorias[0];
const oftalmologiaOriginal = especializada.subcategorias.pop();

// 1. Verificación antes de agregar "Oftalmología"
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
const vacunas = catalogo.subcategorias.find((c) => c.nombre === "Vacunas");

assert.strictEqual(contarServicios(cirugias), 3);
assert.strictEqual(contarServicios(catalogo), 9);
assert.strictEqual(profundidad(vacunas), 1);
assert.strictEqual(profundidad(catalogo), 3);

console.log("=== SIN SUBCATEGORÍA OFTALMOLOGÍA ===");
console.log("Total servicios:", contarServicios(catalogo));
console.log("Servicios en Cirugías:", contarServicios(cirugias));
console.log("Profundidad Vacunas:", profundidad(vacunas));
console.log("Profundidad catálogo:", profundidad(catalogo));

// 2. Restaurar "Oftalmología" dentro de "Especializada" y verificar actualización automática
especializada.subcategorias.push(oftalmologiaOriginal);

assert.strictEqual(contarServicios(cirugias), 3);
assert.strictEqual(contarServicios(catalogo), 10);
assert.strictEqual(profundidad(vacunas), 1);
assert.strictEqual(profundidad(catalogo), 4);

console.log("\n=== CON SUBCATEGORÍA OFTALMOLOGÍA EN ESPECIALIZADA ===");
listarCatalogo(catalogo, 0);
console.log("\nTotal servicios:", contarServicios(catalogo));
console.log("Servicios en Cirugías:", contarServicios(cirugias));
console.log("Profundidad catálogo:", profundidad(catalogo));

// 3. Pruebas de búsqueda, ruta, paquete y rango (primer nivel, nivel más profundo e inexistente)
console.log("\n=== PRUEBAS DE BÚSQUEDA, RUTA, PAQUETE Y RANGO ===");

// buscarServicio
assert.deepStrictEqual(buscarServicio(catalogo, "Rabia"), { nombre: "Rabia", precio: 45000 });
assert.deepStrictEqual(buscarServicio(catalogo, "Consulta oftalmológica"), {
  nombre: "Consulta oftalmológica",
  precio: 120000,
});
assert.strictEqual(buscarServicio(catalogo, "Radiografía"), null);

console.log("buscarServicio('Rabia'):", buscarServicio(catalogo, "Rabia"));
console.log("buscarServicio('Consulta oftalmológica'):", buscarServicio(catalogo, "Consulta oftalmológica"));
console.log("buscarServicio('Radiografía'):", buscarServicio(catalogo, "Radiografía"));

// rutaDeServicio
assert.deepStrictEqual(rutaDeServicio(catalogo, "Gata"), ["Patitas", "Cirugías", "Esterilización", "Gata"]);
assert.deepStrictEqual(rutaDeServicio(catalogo, "Rabia"), ["Patitas", "Vacunas", "Rabia"]);
assert.deepStrictEqual(rutaDeServicio(catalogo, "Consulta oftalmológica"), [
  "Patitas",
  "Consultas",
  "Especializada",
  "Oftalmología",
  "Consulta oftalmológica",
]);
assert.strictEqual(rutaDeServicio(catalogo, "Radiografía"), null);

console.log("rutaDeServicio('Rabia'):", rutaDeServicio(catalogo, "Rabia"));
console.log("rutaDeServicio('Consulta oftalmológica'):", rutaDeServicio(catalogo, "Consulta oftalmológica"));
console.log("rutaDeServicio('Radiografía'):", rutaDeServicio(catalogo, "Radiografía"));

// precioPaquete (10% aplicado una sola vez al final)
const oftalmologia = especializada.subcategorias[0];
const categoriaVacia = { nombre: "Inexistente", servicios: [], subcategorias: [] };

assert.strictEqual(precioPaquete(vacunas), 117000); // (45000 + 85000) * 0.9
assert.strictEqual(precioPaquete(cirugias), 702000); // (280000 + 350000 + 150000) * 0.9
assert.strictEqual(precioPaquete(oftalmologia), 108000); // 120000 * 0.9
assert.strictEqual(precioPaquete(categoriaVacia), 0);

console.log("precioPaquete(Vacunas):", precioPaquete(vacunas));
console.log("precioPaquete(Cirugías):", precioPaquete(cirugias));
console.log("precioPaquete(Oftalmología):", precioPaquete(oftalmologia));
console.log("precioPaquete(Inexistente):", precioPaquete(categoriaVacia));

// serviciosEnRango
const rangoPrimerNivel = serviciosEnRango(catalogo, 40000, 65000);
const rangoMasProfundo = serviciosEnRango(catalogo, 115000, 125000);
const rangoInexistente = serviciosEnRango(catalogo, 1000000, 2000000);

assert.deepStrictEqual(
  rangoPrimerNivel.map((s) => s.nombre),
  ["Consulta general", "Rabia"]
);
assert.deepStrictEqual(
  rangoMasProfundo.map((s) => s.nombre),
  ["Consulta oftalmológica"]
);
assert.deepStrictEqual(rangoInexistente, []);

console.log("serviciosEnRango(40000, 65000):", rangoPrimerNivel);
console.log("serviciosEnRango(115000, 125000):", rangoMasProfundo);
console.log("serviciosEnRango(1000000, 2000000):", rangoInexistente);

console.log("\nTodas las verificaciones recursivas del catálogo pasaron correctamente.");

const assert = require("assert");
const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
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
console.log("\nTodas las verificaciones recursivas del catálogo pasaron correctamente.");

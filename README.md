# Patitas Motor

Sistema de gestión y simulación clínica para la veterinaria **Patitas**, construido en JavaScript (Node.js) sin dependencias externas, implementado paso a paso mediante estructuras de datos propias.

## Qué estructuras contiene

- **`Nodo`** (`src/Nodo.js`): Unidad básica que almacena un `dato` y la referencia `siguiente` al próximo nodo.
- **`ListaEnlazada`** (`src/ListaEnlazada.js`): Lista enlazada simple con punteros `cabeza`, `cola` y `tamanio`. Incluye `estaVacia`, `obtenerTamanio`, `agregarAlInicio`, `agregarAlFinal`, `recorrer`, `aArreglo`, `buscar`, `insertarDespuesDe`, `eliminar`, `insertarEnPosicion`, `eliminarEnPosicion`, además de las variantes recursivas `tamanioRecursivo`, `costoTotalRecursivo`, `buscarRecursivo` e `imprimirAlReves`.
- **`RegistroClinico`** (`src/RegistroClinico.js`): Archivador de historiales médicos indexado por el nombre de la mascota, donde cada mascota almacena una `ListaEnlazada` con sus atenciones en orden cronológico.
- **`Cola`** (`src/Cola.js`): Cola FIFO (*First In, First Out*) implementada con nodos (`frente`, `final`, `longitud`) para operaciones `encolar` y `desencolar` en tiempo **O(1)**.
- **`Recepcion`** (`src/Recepcion.js`): Gestor de turnos con prioridad mediante doble `Cola` (`urgencias` y `generales`), priorizando urgencias, respetando el orden de llegada interno y validando de forma segura si se llama cuando la sala está vacía.
- **`Pila`** (`src/Pila.js`): Pila LIFO (*Last In, First Out*) implementada con nodos (`tope`, `longitud`) con todas sus operaciones (`apilar`, `desapilar`, `verTope`, `estaVacia`, `tamanio`) en tiempo **O(1)** estricto.
- **`Editor`** (`src/Editor.js`): Envoltorio sobre `RegistroClinico` que soporta `agregar`, `eliminar`, `deshacer` y `rehacer` usando dos instancias de `Pila`, restaurando elementos eliminados en su posición original y vaciando la pila de rehacer ante cualquier acción nueva.
- **`Catálogo recursivo`** (`src/catalogo.js`): Árbol jerárquico de categorías y servicios veterinarios con funciones recursivas `contarServicios(categoria)`, `listarCatalogo(categoria, nivel)`, `profundidad(categoria)`, `buscarServicio(categoria, nombre)`, `rutaDeServicio(categoria, nombre)`, `precioPaquete(categoria)` y `serviciosEnRango(categoria, min, max)`.

## Funcionalidades de la simulación (`v0.2`)

Al ejecutar `src/simulacion.js`:
1. Recorre la mañana minuto a minuto registrando llegadas en `Recepcion` y asignando el consultorio por prioridad (`Urgencia` antes que `General`, FIFO dentro de cada cola).
2. Al finalizar cada consulta, guarda automáticamente la atención en el historial clínico de la mascota mediante `Editor`.
3. Simula un error de digitación de la recepcionista (registro en la mascota equivocada), lo detecta, lo revierte con `editor.deshacer()` y guarda la atención en la mascota correcta.
4. Valida el llamado con sala de espera vacía (`recepcion.llamarSiguiente()`) mostrando un mensaje controlado sin fallar.
5. Imprime al cierre el reporte completo de atención (orden, horas, esperas y promedios) y el historial clínico actualizado de todas las mascotas atendidas.

## Cómo ejecutarlo

Requiere tener instalado **Node.js**. Desde la raíz del proyecto puedes ejecutar la simulación, el reporte y los scripts de prueba:

```bash
# Simulación completa del motor (Recepcion + Cola + Editor + RegistroClinico)
node src/simulacion.js

# Reporte clínico estático de mascotas (RegistroClinico + ListaEnlazada)
node src/reporte.js

# Pruebas de estructuras
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/lista_recursiva.js
node pruebas/cola.js
node pruebas/editor.js
node pruebas/catalogo.js

# Catálogo jerárquico de servicios (recursión)
node src/catalogo.js
```

## Documentación de apoyo

- `bitacora.md`: Apuntes de estudio, trazas manuales, análisis de complejidad (Big O) y tablas comparativas de cada mini reto.

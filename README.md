# Patitas Motor

Sistema de gestión y simulación clínica para la veterinaria **Patitas**, construido en JavaScript (Node.js) sin dependencias externas, implementado paso a paso mediante estructuras de datos propias.

## Qué estructuras contiene

- **`Nodo`** (`src/Nodo.js`): Unidad básica que almacena un `dato` y la referencia `siguiente` al próximo nodo.
- **`ListaEnlazada`** (`src/ListaEnlazada.js`): Lista enlazada simple con punteros `cabeza`, `cola` y `tamanio`. Incluye `estaVacia`, `obtenerTamanio`, `agregarAlInicio`, `agregarAlFinal`, `recorrer`, `aArreglo`, `buscar`, `insertarDespuesDe` y `eliminar`.
- **`RegistroClinico`** (`src/RegistroClinico.js`): Archivador de historiales médicos indexado por el nombre de la mascota, donde cada mascota almacena una `ListaEnlazada` con sus atenciones en orden cronológico.
- **`Cola`** (`src/Cola.js`): Cola FIFO (*First In, First Out*) implementada con nodos (`frente`, `final`, `longitud`) para operaciones `encolar` y `desencolar` en tiempo **O(1)**.
- **`Recepcion`** (`src/Recepcion.js`): Gestor de turnos con prioridad mediante doble `Cola` (`urgencias` y `generales`), priorizando urgencias y respetando el orden de llegada interno.
- **`Pila`** (`src/Pila.js`): Pila LIFO (*Last In, First Out*) implementada con nodos (`tope`, `longitud`) con todas sus operaciones (`apilar`, `desapilar`, `verTope`, `estaVacia`, `tamanio`) en tiempo **O(1)** estricto.
- **`Editor`** (`src/Editor.js`): Envoltorio sobre `RegistroClinico` que soporta `agregar`, `eliminar`, `deshacer` y `rehacer` usando dos instancias de `Pila`, restaurando elementos eliminados en su posición original y vaciando la pila de rehacer ante cualquier acción nueva.

## Cómo ejecutarlo

Requiere tener instalado **Node.js**. Desde la raíz del proyecto puedes ejecutar los reportes, simulaciones y scripts de prueba:

```bash
# Reporte clínico de mascotas (RegistroClinico + ListaEnlazada)
node src/reporte.js

# Simulación de recepción y atención por prioridad (Recepcion + Cola)
node src/simulacion.js

# Pruebas de estructuras
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/cola.js
node pruebas/editor.js
```

## Documentación de apoyo

- `bitacora.md`: Apuntes de estudio, trazas manuales, análisis de complejidad (Big O) y tablas comparativas de cada mini reto.

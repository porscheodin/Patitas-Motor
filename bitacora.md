# Documentacion de Estudio: Nodos y Listas Enlazadas en JavaScript

## 1. Conceptos Basicos

### Nodo (`class Nodo`)
* **Que es:** Es la pieza minima o "vagon" de la lista. Es un molde que guarda un dato y una flecha hacia el siguiente elemento.
* **Para que sirve:** Para guardar informacion en cualquier lugar de la memoria RAM sin necesitar espacios seguidos (a diferencia de los arreglos).
* **Codigo:**
  ```javascript
  class Nodo {
    constructor(dato) {
      this.dato = dato;       // La informacion que guardamos
      this.siguiente = null;  // La flecha al proximo nodo (empieza vacia)
    }
  }
  module.exports = Nodo;
  ```

### Punteros de la Lista (`cabeza`, `cola` y `null`)
* **Cabeza (`this.cabeza`):** Es la referencia al primer nodo del tren. Es la puerta de entrada obligatoria; si la pierdes o la mueves sin cuidado, pierdes toda la lista.
* **Cola (`this.cola`):** Es la referencia directa al ultimo nodo del tren. Sirve para agregar elementos al final de inmediato sin tener que caminar por toda la lista.
* **Nulo (`null`):** Es un valor vacio que va al final del ultimo nodo para avisarle al programa que el tren se acabo.
* **Caso especial (1 solo nodo):** Si la lista esta vacia y metes un dato, tanto `cabeza` como `cola` apuntan a ese mismo unico nodo (`cabeza -> [A] <- cola`).

---

## 2. El Motor de Recorrido (`while` y `actual`)

### Puntero Auxiliar (`let actual`)
* **Para que sirve:** Es un "dedo viajero" que usamos para caminar por los nodos **sin mover `this.cabeza`**. Si movieras `this.cabeza` directamente dentro de un ciclo, al terminar quedaria en `null` y perderias el inicio de la lista.

### Operador `!==`
* Significa **"estrictamente diferente de"**. `actual !== null` se lee: *"Mientras actual no sea null..."*.

### Regla de oro de las llaves `{ }` en el `while`
* **Adentro del `while`:** Va lo que se repite en cada nodo (leer, sumar, comparar) y la linea obligatoria para avanzar (`actual = actual.siguiente`). Si olvidas avanzar, creas un bucle infinito y se traba la terminal.
* **Afuera del `while`:** Va lo que se hace una sola vez al terminar todo el viaje (imprimir un total final o retornar un arreglo).

### Variantes del `while`
1. `while (actual !== null)` -> Visita todos los nodos hasta salirse de la lista (sirve para imprimir, sumar o buscar).
2. `while (actual.siguiente !== null)` -> Se detiene parado **encima del ultimo nodo** sin salirse (sirve si quieres enganchar algo al final cuando no tienes `cola`).
3. `while (actual !== null && condicion)` -> Avanza mientras no se acabe la lista y no hayas encontrado lo que buscas.

---

## 3. La Clase `ListaEnlazada` (El Jefe de Estacion)

En lugar de conectar nodos a mano uno por uno, encapsulamos toda la logica dentro de una clase que administra `cabeza`, `cola` y `tamanio`:

```javascript
const Nodo = require("./Nodo");

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  estaVacia() {
    return this.tamanio === 0;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

  // Insertar al inicio: O(1)
  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);
    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.siguiente = this.cabeza; // 1. Conectar antes de soltar
      this.cabeza = nuevo;           // 2. Mover la cabeza al nuevo inicio
    }
    this.tamanio++;
  }

  // Insertar al final: O(1)
  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);
    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo;   // 1. Enganchar detras del ultimo
      this.cola = nuevo;             // 2. Mover la cola al nuevo final
    }
    this.tamanio++;
  }

  // Recorrer ejecutando una accion (callback): O(n)
  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  // Convertir la lista a un arreglo normal: O(n)
  aArreglo() {
    const resultado = [];
    let actual = this.cabeza;
    while (actual !== null) {
      resultado.push(actual.dato);
      actual = actual.siguiente;
    }
    return resultado;
  }
}

module.exports = ListaEnlazada;
```

---

## 4. Logica de Insercion en Medio y Eliminacion

### Regla critica al insertar (Al inicio o en medio)
* **Conecta antes de soltar.** Siempre apunta primero la flecha `.siguiente` del nodo nuevo hacia el resto del tren, y **despues** redirige la flecha del nodo anterior (o de `cabeza`) hacia el nodo nuevo. Si lo haces al reves, sueltas el resto de la lista y la pierdes.

### Como funciona la eliminacion y que pasa con el nodo
* **Como se borra:** Te paras en el nodo **anterior** al que quieres eliminar y haces que su flecha `.siguiente` salte directo al nodo que esta despues (`anterior.siguiente = anterior.siguiente.siguiente`).
* **Casos borde a cuidar:**
  * Si borras el unico nodo que habia, tanto `cabeza` como `cola` deben volver a quedar en `null` y `tamanio` en `0`.
  * Si borras el ultimo nodo (`cola`), debes actualizar `this.cola` para que apunte al penultimo nodo.
* **Que pasa con el nodo borrado:** Al quedarse sin nadie que lo apunte, queda huerfano en la memoria. El **Recolector de Basura (Garbage Collector)** de JavaScript lo elimina automaticamente. Si no lo guardaste en una variable antes de desconectarlo, no se puede recuperar.

---

## 5. Eficiencia (Notacion Big O) y Comparacion con Arreglos

* **O(1) - Tiempo constante:** La operacion tarda lo mismo sin importar si hay 5 datos o 5 millones (ej. `agregarAlInicio` y `agregarAlFinal` usando `cola`).
* **O(n) - Tiempo lineal:** El tiempo crece segun la cantidad de datos porque toca recorrer nodo por nodo (ej. `recorrer`, `aArreglo`, `buscar`, `eliminar`).

| Caracteristica | Lista Enlazada | Arreglo (`[ ]`) |
| :--- | :--- | :--- |
| **Tamano** | Dinamico (crece o baja sin limite fijo). | Fijo o costoso de redimensionar. |
| **Memoria** | Dispersa (en cualquier lugar de la RAM). | Contigua (un dato pegado al otro). |
| **Buscar por posicion** | Lento O(n) (hay que caminar desde cabeza). | Rapido O(1) (acceso directo con `lista[i]`). |
| **Insertar al inicio** | Rapido O(1) (solo cambias flechas). | Lento O(n) (toca correr todos los elementos). |

---

## 6. Conexion de Archivos en Node.js y Git

* **Exportar una clase:** `module.exports = NombreClase;` (al final del archivo).
* **Importar una clase:** `const NombreClase = require('./ruta/Archivo');` (al inicio del archivo).

# Apuntes de Estudio - MiniReto 3: Buscar, Insertar en Medio y Eliminar

## 1. Funciones Condicion (Callbacks)
* En los metodos `buscar`, `insertarDespuesDe` y `eliminar`, en vez de pasar un texto fijo, pasamos una **funcion condicion** (ejemplo: `x => x === "Lola"` o `atencion => atencion.motivo === "Control"`).
* Dentro del ciclo `while`, usamos `if (condicion(actual.dato))` para preguntarle a cada nodo si cumple lo que estamos buscando. Si cumple da `true`, si no da `false`.

---

## 2. Metodo `buscar(condicion)` - Complejidad O(n)
* **Para que sirve:** Encontrar un dato dentro de la lista sin importar en que posicion este.
* **Como funciona:** Caminas desde `this.cabeza` con `actual`. Si `condicion(actual.dato)` es verdadero, retornas `actual.dato` de inmediato. Si sales del `while` y llegaste a `null`, retornas `null`.
* **Codigo:**
  ```javascript
  buscar(condicion) {
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }
      actual = actual.siguiente;
    }

    return null;
  }
  ```

---

## 3. Metodo `insertarDespuesDe(condicion, dato)` - Complejidad O(n)
* **Para que sirve:** Meter un nodo nuevo en medio de la lista (justo despues de un nodo especifico).
* **Regla critica (Conecta antes de soltar):**
  1. Primero enganchas el nuevo nodo al resto del tren (`nuevo.siguiente = actual.siguiente`).
  2. Despues rediriges la flecha del nodo donde estas parado hacia el nuevo (`actual.siguiente = nuevo`). Si lo haces al reves, sueltas el resto de la lista y la pierdes.
  3. **Caso borde de la cola:** Si insertaste justo despues de `this.cola`, actualizas `this.cola = nuevo`.
* **Codigo:**
  ```javascript
  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = actual.siguiente;
        actual.siguiente = nuevo;

        if (actual === this.cola) {
          this.cola = nuevo;
        }

        this.tamanio++;
        return true;
      }
      actual = actual.siguiente;
    }

    return false;
  }
  ```

---

## 4. Metodo `eliminar(condicion)` con Dos Punteros - Complejidad O(n)
* **Por que dos punteros:** Como en una lista simple las flechas solo miran hacia adelante, para borrar un nodo necesitas estar parado en el de atras. Por eso caminas con dos variables: `anterior` (empieza en `null`) y `actual` (empieza en `this.cabeza`).
* **Los casos borde que debes controlar:**
  1. **Lista vacia:** Si `this.estaVacia()`, retornas `null` de una vez.
  2. **Borrar la cabeza (`anterior === null`):** Mueves `this.cabeza = actual.siguiente`. Si era el unico nodo que habia (`this.cabeza === null`), tambien pones `this.cola = null` para que no quede apuntando a un fantasma.
  3. **Borrar en medio:** Haces un puente saltandote el nodo (`anterior.siguiente = actual.siguiente`).
  4. **Borrar la cola (`actual === this.cola`):** Haces el puente hacia `null` y mueves `this.cola = anterior`.
  5. **Tamaño:** Siempre restas `this.tamanio--` antes de retornar `actual.dato`.
* **Que pasa con el nodo borrado:** Al quedarse sin nadie que lo apunte, el **Recolector de Basura (Garbage Collector)** de JavaScript lo limpia solo de la memoria. Si no lo retornas o guardas antes, no se puede recuperar.
* **Codigo:**
  ```javascript
  eliminar(condicion) {
    if (this.estaVacia()) {
      return null;
    }

    let anterior = null;
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        if (anterior === null) {
          this.cabeza = actual.siguiente;
          if (this.cabeza === null) {
            this.cola = null;
          }
        } else {
          anterior.siguiente = actual.siguiente;
          if (actual === this.cola) {
            this.cola = anterior;
          }
        }

        this.tamanio--;
        return actual.dato;
      }

      anterior = actual;
      actual = actual.siguiente;
    }

    return null;
  }
  ```

---

## 5. Errores comunes que ya aprendiste a evitar
* **Nunca pongas `;` despues de un `if (...)` o `while (...)`:** Corta la instruccion antes de entrar a las llaves `{ }` y hace que el codigo de abajo se ejecute siempre.
* **Verifica siempre que `this.estaVacia()` lleve parentesis `()`:** Sin parentesis estas preguntando si la funcion existe, no ejecutandola.


# Apuntes de Estudio - MiniReto 4: RegistroClinico y Reporte Final

## 1. Como funciona `RegistroClinico` (El Archivador de Carpetas)
* **Que es:** Es la clase que conecta tu estructura de datos (`ListaEnlazada`) con el problema real de la veterinaria.
* **Como guarda los datos (`this.historiales = {}`):** Usamos un objeto de JavaScript como un archivador. La clave (etiqueta de la carpeta) es el nombre de la mascota (`"Lola (Gata)"`) y el valor guardado adentro es una `ListaEnlazada` completa con todas sus consultas.
* **Como agrega una atencion (`registrarAtencion`):**
  1. Primero revisa si la mascota **no** tiene carpeta todavia usando `if (!this.historiales[mascota])`. El signo `!` significa "no".
  2. Si no existe, le fabrica una carpeta nueva con una lista vacia (`this.historiales[mascota] = new ListaEnlazada()`).
  3. Luego mete la consulta al final de su lista (`this.historiales[mascota].agregarAlFinal(atencion)`).
* **Codigo:**
  ```javascript
  const ListaEnlazada = require('./ListaEnlazada');

  class RegistroClinico {
    constructor() {
      this.historiales = {};
    }

    registrarAtencion(mascota, atencion) {
      if (!this.historiales[mascota]) {
        this.historiales[mascota] = new ListaEnlazada();
      }
      this.historiales[mascota].agregarAlFinal(atencion);
    }

    obtenerHistorial(mascota) {
      return this.historiales[mascota] || null;
    }
  }

  module.exports = RegistroClinico;
  ```

---

## 2. Herramientas de JavaScript que usaste en `reporte.js`

### `Object.keys(objeto)`
* **Para que sirve:** Toma un objeto y te devuelve un arreglo normal con los nombres de todas sus claves (las etiquetas de las carpetas).
* **Ejemplo:** `Object.keys(registro.historiales)` devuelve `["Lola (Gata)", "Toby (Perro)", "Mía (Gata)"]`.

### Ciclo `for (const elemento of arreglo)`
* **Para que sirve:** Sirve para recorrer un arreglo elemento por elemento de forma limpia sin tener que usar contadores (`i = 0`). En tu reporte, repite todo el bloque una vez por cada mascota.

### Comillas invertidas (`` ` ``) y `${ }` (Template Literals)
* **Diferencia entre comillas:**
  * Las comillas normales (`"..."` y `'...'`) sirven solo para texto fijo.
  * Las comillas invertidas (`` `...` ``) permiten meter variables o calculos adentro del texto.
* **Para que sirve `${ }`:** Es el hueco donde metes una variable adentro de unas comillas invertidas para que JavaScript imprima su valor.
* **Por que viste dos `$` (`$${costoTotal}`):** El primer `$` esta afuera y es solo el simbolo de pesos en texto normal; el segundo viene pegado a `{costoTotal}` para insertar el numero.

### Operador Ternario (`condicion ? valorSiVerdadero : valorSiFalso`)
* **Para que sirve:** Es una forma corta de escribir un `if / else` en una sola linea para asignar un valor.
* **Como leerlo en tu codigo:**
  ```javascript
  const infoVacuna = vacuna ? `${vacuna.fecha} (${vacuna.veterinario})` : "sin registro";
  ```
  Se lee: *"¿La variable `vacuna` tiene datos? Si si tiene, arma el texto con la fecha y el doctor; si es `null` (como paso con Mia), pon el texto 'sin registro'"*.

---

## 3. Como se conectaron todas las piezas en el Reporte
1. `registro.obtenerHistorial(mascota)` saca la `ListaEnlazada` de esa mascota.
2. `historial.obtenerTamanio()` entrega cuantas citas tuvo en total (tiempo O(1)).
3. `historial.recorrer(...)` camina por todas las citas en orden cronologico para imprimirlas e ir sumando `costoTotal += atencion.costo` (tiempo O(n)).
4. `historial.buscar(...)` busca especificamente la cita cuyo motivo sea `"Vacunación anual"` y devuelve el objeto de la cita o `null` si nunca se la pusieron (tiempo O(n)).

---

## 4. Errores de sintaxis que aprendiste a detectar
* **Comas vs. Puntos:** Un punto (`.`) conecta un objeto con sus metodos o rutas (`./RegistroClinico`, `lista.agregarAlFinal`). Si pones una coma (`,`), JavaScript se confunde.
* **Mayusculas y minusculas:** En Linux y Node.js los nombres de archivos y clases distinguen estrictamente entre mayusculas y minusculas (`ListaEnlazada` no es lo mismo que `listaEnlazada`).
* **Texto exacto en busquedas:** Si buscas `"Vacunación anual"` con tilde, el dato guardado tambien debe tener la tilde o la comparacion (`===`) dara falso.



# Documentacion de Estudio: Colas, Prioridades y Simulación en JavaScript

## 1. Estructura de Datos: Cola (`class Cola`)

### Cola FIFO (`First In, First Out`)
* **Que es:** Una estructura de datos lineal donde el primer elemento en entrar es el primero en salir (como una fila en la recepcion).
* **Para que sirve:** Para gestionar turnos, pedidos o procesos respetando estrictamente su orden de llegada en tiempo constante **O(1)**.
* **Codigo:**
  ```javascript
  class Cola {
      constructor() {
          this.frente = null;   // Puntero al primero en ser atendido
          this.final = null;    // Puntero al ultimo que llego a la fila
          this.longitud = 0;    // Contador para saber el tamaño en O(1)
      }
  }
  ```

### Punteros y Operaciones de la Cola (`encolar` y `desencolar`)
* **Frente (`this.frente`):** Apunta al nodo mas antiguo de la fila. Al llamar a `desencolar()`, solo movemos este puntero hacia `this.frente.siguiente` sin mover los demas elementos en memoria (**O(1)**).
* **Final (`this.final`):** Apunta al ultimo nodo. Permite enganchar turnos nuevos (`this.final.siguiente = nuevoNodo`) sin recorrer toda la fila. Si al desencolar la cola queda vacia, `this.final` debe volver a `null`.
* **Complejidad vs Arreglo:** Usar `shift()` en un arreglo tarda **O(n)** porque obliga a reindexar y correr todos los elementos hacia la izquierda cada vez que sale el primero.

---

## 2. Gestion de Prioridades (`class Recepcion`)

### Doble Cola con Prioridad
* **Que es:** Una clase administradora que contiene dos instancias independientes de `Cola` (`this.urgencias` y `this.generales`).
* **Para que sirve:** Para atender casos criticos antes que consultas normales, manteniendo el orden de llegada interno (**FIFO**) dentro de cada categoria.
* **Codigo:**
  ```javascript
  llamarSiguiente() {
      if (!this.urgencias.estaVacia()) {
          return this.urgencias.desencolar();   // Prioridad absoluta a urgencias
      } else if (!this.generales.estaVacia()) {
          return this.generales.desencolar();   // Si no hay urgencias, pasan generales
      }
      return null;
  }
  ```

---

## 3. Herramientas de Simulacion y Metodos de JavaScript

### Calculo del Reloj (`Math.floor` y `%`)
* **Que es:** Operaciones matematicas para convertir minutos acumulados (ej. `85`) a formato de hora reloj (`"09:25"`).
* **Para que sirve:** Evita errores al sumar horas y minutos como texto durante una simulacion minuto a minuto.
* **Codigo:**
  ```javascript
  function formatearHora(minutos) {
      const horas = 8 + Math.floor(minutos / 60); // Division entera: saca las horas completas
      const mins = minutos % 60;                  // Modulo (%): saca los minutos que sobran
      return `${horas.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
  }
  ```

### Formateo de Texto (`.toString()` y `.padStart()`)
* **`.toString()`:** Convierte un numero en cadena de texto para poder manipular sus caracteres.
* **`.padStart(2, '0')`:** Rellena el texto por la izquierda con ceros hasta completar 2 caracteres (convierte `"5"` en `"05"`).

### Arreglos y Funciones Flecha (`.reduce()`, `=>` y `.toFixed()`)
* **Funcion Flecha (`=>`):** Forma corta de escribir funciones en JavaScript.
* **`.reduce((acum, val) => acum + val, 0)`:** Recorre un arreglo de numeros y los suma todos en una sola variable acumuladora (`acum`) que inicia en `0`.
* **`.toFixed(2)`:** Corta y redondea un numero decimal a exactamente 2 decimales (ej. `8.3333` pasa a `"8.33"`).
* **Codigo:**
  ```javascript
  // Suma todos los tiempos de espera y los divide entre la cantidad de pacientes
  const calcularPromedio = (lista) => lista.reduce((acum, val) => acum + val, 0) / lista.length;
  console.log(calcularPromedio(esperasUrgencias).toFixed(2));
  ```

### Medicion de Rendimiento (`console.time` y `console.timeEnd`)
* **Que es:** Un cronometro nativo de Node.js para medir cuanto tarda en ejecutarse un bloque de codigo en milisegundos.
* **Para que sirve:** Para comprobar en la practica la diferencia de velocidad entre una estructura **O(1)** (Cola con nodos) y una **O(n)** (Arreglo con `shift()`).









--------------------------------------------------






BITACORA Mini reto 1 |Semana 2| día 1 | 17/11/2026
cabeza -> [02/02 Vacunación | $85.000] -> [15/03 Control de peso | $40.000] -> [20/05 Limpieza dental | $150.000] -> null

BITACORA Mini reto 2 |Semana 2| día 1 | 17/11/2026
• Lista vacía (cabeza: null, cola: null): Al agregar el nodo A, tanto cabeza como cola pasan a apuntar a A (cabeza -> [A] <- cola).
• Lista con un nodo ([A]):
	• Al inicio (B): B.siguiente apunta a A, y cabeza se mueve a B (cola se queda en A).
	• Al final (B): cola.siguiente (que es A.siguiente) apunta a B, y cola se mueve a B (cabeza se queda en A).
• Lista con varios nodos ([A] -> [B]): Funciona exactamente igual que con un nodo: solo tocas un extremo sin recorrer nada.


Como se mueven cabeza y cola al insertar:

Al inicio (agregarAlInicio):
- Lista vacia: cabeza -> [A] <- cola (los dos apuntan al mismo porque es el unico)
- Con 1 nodo: cabeza -> [B] -> [A] <- cola (B apunta a A y cabeza pasa a ser B, la cola no se mueve)
- Con varios: cabeza -> [C] -> [B] -> [A] <- cola (C se engancha antes de B y cabeza sube a C)

Al final (agregarAlFinal):
- Lista vacia: cabeza -> [A] <- cola (igual, los dos apuntan al unico nodo)
- Con 1 nodo: cabeza -> [A] -> [B] <- cola (el siguiente de la cola apunta a B y cola pasa a ser B)
- Con varios: cabeza -> [A] -> [B] -> [C] <- cola (se engancha detras de la cola actual y cola baja a C)

Complejidad (Big O):
- agregarAlInicio y agregarAlFinal: O(1) porque van directo a la cabeza o a la cola sin recorrer nada.
- estaVacia y obtenerTamanio: O(1) porque solo miran las variables que ya tenemos guardadas.
- recorrer y aArreglo: O(n) porque les toca caminar por toda la lista desde la cabeza hasta null.

BITACORA Mini reto 1 |Semana 2| día 1 | 17/11/2026

1. buscar:
Voy pasando nodo por nodo desde la cabeza con un while. Si encuentro lo que busco lo devuelvo de una, y si llego a null sin encontrar nada devuelvo null.

2. insertarDespuesDe:
Busco el nodo donde quiero meter el dato nuevo. Cuando lo encuentro, primero conecto el nodo nuevo al que seguia para no soltar el resto de la lista, y ya despues si conecto el actual al nuevo. Si lo meti despues de la cola, actualizo la cola.

3. eliminar (con anterior y actual):
Como las flechas solo van para adelante, me toca caminar con dos variables: actual que va mirando el nodo y anterior que viene un paso atras.
- Si la lista esta vacia devuelve null.
- Si solo habia un nodo, borro la cabeza y tambien dejo la cola en null para que no quede apuntando a nada.
- Si borro la cabeza (cuando anterior es null), solo muevo la cabeza al siguiente.
- Si borro uno del medio, salto el nodo conectando el anterior con el que sigue (anterior.siguiente = actual.siguiente) y el nodo suelto se borra solo de la memoria.
- Si borro la cola, hago lo mismo y muevo la cola al anterior.
- Si no existe el dato, llega a null y devuelve null.

**Big O:**
Los tres metodos son O(n) porque en el peor caso toca recorrer toda la lista para encontrar el nodo.

BITACORA Mini reto 4 |Semana 2| día 1 | 17/11/2026

**Por que use una lista enlazada y un objeto para las mascotas:**
- Use un objeto normal para guardar cada mascota con su nombre y encontrar su carpeta al instante.
- Adentro de cada mascota use una lista enlazada porque las consultas medicas van aumentando sin un limite fijo y se van leyendo en orden desde la primera hasta la ultima.

**Que pasaria si tuviera que buscar entre 10.000 citas:**
- Encontrar la carpeta de la mascota por su nombre seguiria siendo inmediato (O(1)).
- Pero buscar una cita especifica dentro de un historial tan largo se pondria lento (O(n)), porque tocaria ir revisando cita por cita desde la primera hasta dar con ella.

**Tabla comparativa: `ListaEnlazada` vs. Arreglo (`Array`)**

| Operación | `ListaEnlazada` (con `cabeza` y `cola`) | Arreglo (`[ ]`) | Por qué |
| :--- | :--- | :--- | :--- |
| **Agregar al final** | **O(1)** | **O(1)** amortizado (`push`) | La lista usa `this.cola` para enganchar directo al final; el arreglo agrega al final salvo cuando debe redimensionar memoria. |
| **Agregar al inicio** | **O(1)** | **O(n)** (`unshift`) | La lista solo cambia el puntero `this.cabeza`; el arreglo debe correr todos los elementos una posición a la derecha. |
| **Acceder a la atención número `k`** | **O(n)** | **O(1)** (`arr[k]`) | La lista debe caminar desde `this.cabeza` paso a paso hasta `k`; el arreglo calcula la posición directa en memoria. |
| **Buscar** | **O(n)** | **O(n)** | En ambas toca recorrer elemento por elemento (en el peor caso hasta el final) cuando no están ordenados ni indexados. |
| **Eliminar la primera** | **O(1)** | **O(n)** (`shift`) | En la lista solo se mueve `this.cabeza` al siguiente nodo (incluso con `eliminar(condicion)`, coincide en el primer paso); en el arreglo toca correr todos los elementos a la izquierda. |

BITACORA Mini reto 5 |Semana 2| día 2 | 18/11/2026

Me piden antes de tocar el código, dibujar el estado de una cola con referencias "frente" y "final" despues de encolar a Lola, Toby y Mía y desencolar de una vez.

Bajo el principio de FIFO:

frente --> [Lola] --> [Toby] --> [Mía] --> null

                                   ^
                                  final 

como sale Lola, el puntero frente apunta a Toby y el final sigue igual a Mía.
frente --> [Toby] --> [Mía] --> null

                        ^
                      final 

PRUEBAS DE TIEMPO

Cola con Nodos:  9.34 ms
Arreglo tradicional (push/shift): 673.05 ms

En cola con nodos tardó menos tiempo porque el codigo va directo a la dirreción de memoria que necesita (O(1)).

Por el contrario, el arreglo con shift lo que hace es recorrer todo el codigo, es decir, si sale alguno de la lista lo que sucede es que todos los demás se corren un espacio a la izquierda, lo que sería O(n), esto le toma más tiempo al programa y por lo tanto tarda más en ejecutarse.

**Complejidad por operación (`Cola` con nodos vs. Arreglo `push`/`shift`):**

| Operación | `Cola` (con `frente` y `final`) | Arreglo (`push` / `shift`) | Motivo |
| :--- | :--- | :--- | :--- |
| **Encolar** (`encolar` / `push`) | **O(1)** | **O(1)** amortizado | La `Cola` engancha directo en `this.final`; el arreglo agrega al final sin mover los demás elementos. |
| **Desencolar** (`desencolar` / `shift`) | **O(1)** | **O(n)** | La `Cola` solo avanza `this.frente = this.frente.siguiente`; `shift()` debe desplazar los `n - 1` elementos restantes a la izquierda. |
| **Ver frente** (`verFrente` / `arr[0]`) | **O(1)** | **O(1)** | Ambas leen directo el primer elemento sin recorrer. |
| **Está vacía / Tamaño** (`estaVacia`, `tamanio` / `.length`) | **O(1)** | **O(1)** | Ambas consultan un contador numérico guardado en memoria. |

*Por qué 100.000 turnos muestran tanta diferencia (~10 ms vs ~611-673 ms):* Encolar 100.000 veces es O(n) total en ambos casos, pero desencolar 100.000 veces con `Cola` suma `100.000 × O(1) = O(n)`, mientras que con `shift()` suma `(n + (n-1) + ... + 1) = O(n²)` operaciones internas moviendo posiciones en el arreglo.

BITACORA Mini reto 6 |Semana 2| día 2 | 18/11/2026

08:00 Toby -- General

1. El consultorio está libre, Toby entra de inmediato a las 08:00 y termina a las 08:20

2. 08:20 Toby -- Sale de consulta
    2.1 Mientras Toby consultaba, llegaron dos mascotas: Max a las 08:05 (general), Luna 08:10 URGENCIA y Simón 08:20 (General)
    2.2 Como Luna es ugencia, se salta a Max e ingresa inmediatamente a consulta 08:20 y términa 8:40
    2.3 Espera de luna: 10 min (08:10-08:20)

3. 08:40 Luna -- Sale de consulta
    3.1 Mientras se atendía la urgencia de Luna, llegaron: Kira 08:25 URGENCIA y Nala 08:40 general
    3.2 En sala de espera tenemos: Max general 08:05, Simón general 08:20, Kira URGENCIA 08:25 y Nala general 08:40
        3.3 Como Kira es URGENCIA, se salta a Max, Simón y Nala, e ingresa a consulta a las 08:40 y termina a las 09:00
    3.4 Espera de Kira: 15 min (08:25-08:40)

4. 09:00 Kira -- Sale de consulta
    4.1 Justo a las 09:00 llega Rocky URGENCIA
    4.2 En sala de espera tenemos: Max general 08:05, Simón general 08:20, Nala general 08:40 y Rocky URGENCIA 09:00
    4.3 Como Rocky es URGENCIA, tiene prioridad e ingresa inmediatamente a las 09:00 y termina a las 09:20
    4.4 Espera de Rocky: 0 min (09:00-09:00)

5. 09:20 Rocky -- Sale de consulta
    5.1 Ya no quedan urgencias en espera, así que se atienden las generales en orden de llegada (FIFO)
    5.2 Ingresa Max general (llegó 08:05) a las 09:20 y termina a las 09:40
    5.3 Espera de Max: 75 min (08:05-09:20)

6. 09:40 Max -- Sale de consulta
    6.1 Ingresa Simón general (llegó 08:20) a las 09:40 y termina a las 10:00
    6.2 Espera de Simón: 80 min (08:20-09:40)

7. 10:00 Simón -- Sale de consulta
    7.1 Ingresa la última paciente, Nala general (llegó 08:40) a las 10:00 y termina a las 10:20
    7.2 Espera de Nala: 80 min (08:40-10:00)

--- RESUMEN DE PROMEDIOS ---
- Promedio espera Urgencias: (10 + 15 + 0) / 3 = 8.33 min
- Promedio espera Generales: (0 + 75 + 80 + 80) / 4 = 58.75 min


8. Verificación contra la simulación (node src/simulacion.js)
    8.1 Al ejecutar el código, el orden de atención coincidió exactamente con el cálculo manual: Toby -> Luna -> Kira -> Rocky -> Max -> Simón -> Nala
    8.2 Los promedios reales fueron: 8.33 min para Urgencias y 58.75 min para Generales (100% iguales a la traza a mano)
    8.3 Conclusión: El uso de dos colas FIFO independientes prioriza las urgencias sin alterar el orden de llegada interno de cada fila

---

BITACORA Mini reto 7 |Semana 2| día 3 | Pila (LIFO) y Editor con Deshacer/Rehacer

### 1. Decisión de diseño en `src/Pila.js`: Nodos vs. Arreglo
Elegí implementar `Pila` con **nodos enlazados** reutilizando `src/Nodo.js` (con puntero `tope` y contador `longitud`) en lugar de un arreglo (`push`/`pop`), por tres razones:
1. **O(1) estricto en peor caso:** `apilar`, `desapilar`, `verTope`, `estaVacia` y `tamanio` siempre ejecutan un número fijo de pasos al manipular solo el puntero `this.tope`. En un arreglo dinámico, `push()` es O(1) *amortizado*, pero cuando se llena su capacidad interna JavaScript debe redimensionarlo y copiar los elementos (`O(n)`).
2. **Vaciar en O(1):** `vaciar()` solo reinicia `this.tope = null` y `this.longitud = 0` sin liberar ni reasignar bloques contiguos.
3. **Coherencia del proyecto:** Sigue exactamente la misma arquitectura basada en `Nodo` que `ListaEnlazada` y `Cola`.

### 2. Seguimiento paso a paso de `Editor` (`node pruebas/editor.js`)
Convención: en las pilas se muestra `(base -> tope)`, donde el último elemento es el `tope` (el próximo en salir).

| Paso | Acción | Historial de la mascota | `pilaDeshacer` (base -> tope) | `pilaRehacer` (base -> tope) |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `agregar A` | `[A]` | `[agregar(A)]` | `[]` |
| 2 | `agregar B` | `[A, B]` | `[agregar(A), agregar(B)]` | `[]` |
| 3 | `eliminar A` | `[B]` | `[agregar(A), agregar(B), eliminar(A)]` | `[]` |
| 4 | `deshacer` | `[A, B]` | `[agregar(A), agregar(B)]` | `[eliminar(A)]` |
| 5 | `deshacer` | `[A]` | `[agregar(A)]` | `[eliminar(A), agregar(B)]` |
| 6 | `rehacer` | `[A, B]` | `[agregar(A), agregar(B)]` | `[eliminar(A)]` |
| 7 | `agregar C` | `[A, B, C]` | `[agregar(A), agregar(B), agregar(C)]` | `[]` *(se vació por acción nueva)* |
| 8 | `rehacer` | `[A, B, C]` | `[agregar(A), agregar(B), agregar(C)]` | `[]` *(retorna `null`, no hace nada)* |

### 3. Verificación de puntos clave
- Al deshacer `eliminar A` en el paso 4, `A` regresa en su **posición original (índice 0)** para reconstruir `[A, B]`, y no al final (`[B, A]`).
- En el paso 7 (`agregar C`), la pila `pilaRehacer` que aún contenía `eliminar(A)` se vacía automáticamente al ejecutarse una nueva acción.
- En el paso 8 (`rehacer`), como `pilaRehacer` está vacía, el método devuelve `null` y el historial queda intacto en `[A, B, C]`.

---

BITACORA Mini reto 8 |Semana 2| día 3 | Integración Completa del Motor (v0.2)

### 1. Tabla general de estructuras del motor Patitas

| Estructura / Módulo | Principio | Uso en Patitas | Complejidad de operaciones principales |
| :--- | :--- | :--- | :--- |
| **`ListaEnlazada`** (`src/ListaEnlazada.js`) | **Secuencial** (enlazado lineal con `cabeza` y `cola`) | Almacena el historial clínico cronológico de cada mascota dentro de `RegistroClinico`. | `agregarAlInicio` **O(1)**, `agregarAlFinal` **O(1)**, `recorrer` **O(n)**, `buscar` **O(n)**, `insertarDespuesDe` **O(n)**, `eliminar` **O(n)**, `insertarEnPosicion` / `eliminarEnPosicion` **O(n)**. |
| **`Cola`** (`src/Cola.js`) | **FIFO** (*First In, First Out*) | Gestiona los turnos en espera en orden de llegada dentro de `Recepcion` (una cola para `urgencias` y otra para `generales`). | `encolar` **O(1)**, `desencolar` **O(1)**, `verFrente` **O(1)**, `estaVacia` **O(1)**, `tamanio` **O(1)**. |
| **`Pila`** (`src/Pila.js`) | **LIFO** (*Last In, First Out*) | Mantiene el historial de acciones reversibles (`pilaDeshacer` y `pilaRehacer`) dentro de `Editor`. | `apilar` **O(1)**, `desapilar` **O(1)**, `verTope` **O(1)**, `estaVacia` **O(1)**, `tamanio` **O(1)**, `vaciar` **O(1)**. |
| **`RegistroClinico`** (`src/RegistroClinico.js`) | **Diccionario / Mapa + Secuencial** | Asocia el nombre de cada mascota con su `ListaEnlazada` de atenciones. | `registrarAtencion` **O(1)** (acceso por clave + `agregarAlFinal`), `obtenerHistorial` **O(1)**. |
| **`Recepcion`** (`src/Recepcion.js`) | **Doble FIFO con prioridad** | Atiende primero todas las `urgencias` y luego las consultas `generales`; valida sala vacía antes de fallar. | `registrarLlegada` **O(1)**, `llamarSiguiente` **O(1)**, `hayPacientes` **O(1)**. |
| **`Editor`** (`src/Editor.js`) | **Doble LIFO (Comandos)** | Envuelve a `RegistroClinico` para registrar/eliminar atenciones con soporte de `deshacer` y `rehacer`. | `agregar` **O(1)**, `deshacer` / `rehacer` de `agregar` **O(1)** (o **O(n)** al quitar/reinsertar en posición en `eliminar`), `eliminar` **O(n)**. |

### 2. Verificación de la simulación integrada (`node src/simulacion.js`)
- Al terminar cada consulta (cada 20 minutos), la atención se registra automáticamente en el historial de la mascota mediante `Editor`.
- Se simuló el error de recepción al finalizar la cita de Simón (registrándola por error en `Toby`), se detectó y revirtió con `editor.deshacer()`, y se registró correctamente en `Simón`.
- Al finalizar la jornada, se probó `recepcion.llamarSiguiente()` con la sala vacía: imprime un aviso controlado y retorna `null` sin lanzar errores.

---

BITACORA Mini reto 9 | Recursión y Árbol de Categorías (`src/catalogo.js`)

### 1. Diseño previo (Caso base, Reducción y Combinación)

| Función | Caso base | Reducción | Combinación |
| :--- | :--- | :--- | :--- |
| **`contarServicios(categoria)`** | Si `categoria.subcategorias.length === 0`, retorna `categoria.servicios.length` directamente sin hacer llamadas recursivas. | Para cada `sub` en `categoria.subcategorias`, invoca `contarServicios(sub)` (un subárbol estrictamente menor). | Suma `categoria.servicios.length` más todos los valores devueltos por `contarServicios(sub)`. |
| **`listarCatalogo(categoria, nivel)`** | Si `categoria.subcategorias.length === 0`, imprime la categoría y sus servicios con sangría (`nivel` y `nivel + 1`) y termina (`return`). | Para cada `sub` en `categoria.subcategorias`, invoca `listarCatalogo(sub, nivel + 1)` aumentando el nivel de sangría. | Imprime primero el bloque de la categoría actual (preorden) y enseguida delega la impresión de cada subcategoría hija. |
| **`profundidad(categoria)`** | Si `categoria.subcategorias.length === 0`, retorna `1` (una categoría hoja tiene 1 nivel). | Para cada `sub` en `categoria.subcategorias`, calcula `profundidad(sub)`. | Toma la mayor profundidad entre las subcategorías (`maxSub`) y retorna `1 + maxSub`. |

### 2. Verificación al agregar `"Oftalmología"` dentro de `"Especializada"`
- **Catálogo original:** `9` servicios totales y `3` niveles de profundidad (`Patitas` -> `Consultas` -> `Especializada`; `Vacunas` con `1` nivel).
- **Con `"Oftalmología"` (`Consulta oftalmológica: $120000`) dentro de `"Especializada"`:** Sin cambiar ni una línea de las 3 funciones, pasan automáticamente a reportar **`10` servicios totales** y **`4` niveles de profundidad**.

### 3. Traza de la pila de llamadas: `contarServicios(Cirugías)`

Estado inicial de `"Cirugías"`: `servicios: []` (0), `subcategorias: [Esterilización, Limpieza dental]`.

1. **PUSH** `contarServicios("Cirugías")`
   - `total = 0` (`servicios.length = 0`).
   - Pila actual: `[ contarServicios("Cirugías") ]`
2. **PUSH** `contarServicios("Esterilización")` *(primera subcategoría)*
   - Pila actual: `[ contarServicios("Cirugías"), contarServicios("Esterilización") ]`
   - `total = 2` (`Gata`, `Perra`).
   - `subcategorias.length === 0` → alcanza **caso base**.
3. **POP** `contarServicios("Esterilización")` retorna **`2`**
   - Pila actual: `[ contarServicios("Cirugías") ]`
   - En `"Cirugías"`: `total = 0 + 2 = 2`.
4. **PUSH** `contarServicios("Limpieza dental")` *(segunda subcategoría)*
   - Pila actual: `[ contarServicios("Cirugías"), contarServicios("Limpieza dental") ]`
   - `total = 1` (`Con anestesia`).
   - `subcategorias.length === 0` → alcanza **caso base**.
5. **POP** `contarServicios("Limpieza dental")` retorna **`1`**
   - Pila actual: `[ contarServicios("Cirugías") ]`
   - En `"Cirugías"`: `total = 2 + 1 = 3`.
6. **POP** `contarServicios("Cirugías")` retorna **`3`**
   - Pila actual: `[]` (vacía). Resultado final: **`3` servicios**.

---

BITACORA Mini reto 10 | Búsqueda, Rutas, Paquetes y Rangos Recursivos (`src/catalogo.js`)

### 1. Funciones implementadas
- **`buscarServicio(categoria, nombre)`**: Busca primero en `categoria.servicios` y luego recursivamente en `categoria.subcategorias`, haciendo `return` inmediato apenas encuentra una coincidencia para no recorrer ramas innecesarias.
- **`rutaDeServicio(categoria, nombre)`**: Construye la ruta desde las hojas hacia la raíz anteponiendo `[categoria.nombre, ...subRuta]` únicamente cuando la subrama devuelve una ruta válida (no `null`).
- **`precioPaquete(categoria)`**: Usa la función auxiliar recursiva `sumarPrecios(categoria)` para acumular el subtotal bruto y aplica el `10 %` de descuento (`subtotal * 0.9`) **una sola vez al final**.
- **`serviciosEnRango(categoria, min, max)`**: Acumula y concatena todos los servicios cuyo `precio` cumple `min <= precio <= max` en cualquier nivel de profundidad.

### 2. Error más común: aplicar el descuento en cada llamada recursiva
Si en vez de separar `sumarPrecios(categoria)` del `* 0.9` final aplicáramos el 10 % de descuento dentro de la propia función recursiva (`return total * 0.9`), el descuento se **acumularía de forma compuesta según la profundidad** de cada rama:

**Ejemplo numérico sobre `"Cirugías"`:**
- Servicios reales: `Esterilización` (`Gata: $280.000` + `Perra: $350.000` = `$630.000`) + `Limpieza dental` (`Con anestesia: $150.000`).
- **Subtotal bruto real:** `$630.000 + $150.000 = $780.000`.
- **Precio correcto (10 % aplicado una sola vez al final):** `$780.000 × 0.9 = $702.000`.
- **Resultado erróneo (descuento en cada llamada recursiva):**
  1. `Esterilización` aplica 10 %: `$630.000 × 0.9 = $567.000`.
  2. `Limpieza dental` aplica 10 %: `$150.000 × 0.9 = $135.000`.
  3. `Cirugías` suma (`$0 + $567.000 + $135.000 = $702.000`) y vuelve a aplicar 10 %: `$702.000 × 0.9 = $631.800`.
- **Por qué es incorrecto:** En `"Cirugías"` termina aplicando un **19 % de descuento** (`0.9 × 0.9 = 0.81`) en vez del 10 % (cobrando `$70.200` de menos). Peor aún en el catálogo completo (`Patitas`): un servicio a 4 niveles como `Consulta oftalmológica` (`$120.000`) recibiría `0.9⁴ = 0.6561` (**34.39 %** de descuento, quedando en `$78.732`), mientras `Rabia` a 2 niveles recibiría `0.9² = 0.81` (**19 %**). El porcentaje de descuento dependería injustamente de la profundidad en el árbol.

---

BITACORA Mini reto 11 | Recursión sobre `ListaEnlazada` vs. Iteración (`src/ListaEnlazada.js`)

### 1. Cómo logra `imprimirAlReves()` invertir el orden sin arreglos ni pilas explícitas
En `_imprimirAlRevesDesde(nodo, formatear)`, la llamada recursiva `this._imprimirAlRevesDesde(nodo.siguiente, formatear)` se ejecuta **antes** de imprimir `nodo.dato`:
- Al bajar por la lista, JavaScript va apilando cada marco de ejecución en la **Pila de Llamadas (Call Stack)** del motor V8 (`cita 1 -> cita 2 -> cita 3 -> null`), dejando pausada la línea que imprime el dato.
- Cuando llega al caso base (`nodo === null`), empieza a desapilar en orden **LIFO** (*Last In, First Out*): primero se reanuda e imprime el último nodo (`cola`, la atención más reciente), luego el penúltimo y por último `cabeza` (la atención más antigua). La propia pila de llamadas actúa como estructura auxiliar temporal.

### 2. Verificación con Lola, Toby y Mía (`node pruebas/lista_recursiva.js`)
Todas las operaciones recursivas coincidieron exactamente con su equivalente iterativo:
- **Lola (Gata):** tamaño `3` = `3`, costo `$275000` = `$275000`, vacuna `02/02` = `02/02`. Al revés: `20/05 -> 15/03 -> 02/02`.
- **Toby (Perro):** tamaño `3` = `3`, costo `$265000` = `$265000`, vacuna `05/04` = `05/04`. Al revés: `05/04 -> 12/01 -> 10/01`.
- **Mía (Gata):** tamaño `2` = `2`, costo `$280000` = `$280000`, vacuna `null` = `null`. Al revés: `25/02 -> 18/02`.

### 3. Prueba de estrés con 100.000 atenciones (`tamanioRecursivo()`)
- **Qué ocurrió:** `listaMasiva.obtenerTamanio()` devolvió **`100000`** al instante, mientras que `listaMasiva.tamanioRecursivo()` lanzó:
  ```text
  RangeError: Maximum call stack size exceeded
  ```
- **Relación con la memoria O(n) de la pila de llamadas:** Cada llamada a `_tamanioDesde(nodo)` debe quedarse abierta en el Call Stack esperando el retorno de `_tamanioDesde(nodo.siguiente)` para poder sumarle `1`. Con 100.000 nodos intenta reservar **100.000 marcos de pila simultáneos** (memoria **O(n)** en el stack), superando el límite fijo de la pila de llamadas de Node.js/V8 (~10.000-15.000 marcos) y provocando un desbordamiento de pila (*Stack Overflow*).

### 4. Tabla comparativa: Iterativa vs. Recursiva

| Operación | Tiempo (Iterativa) | Memoria (Iterativa) | Tiempo (Recursiva) | Memoria (Recursiva) |
| :--- | :--- | :--- | :--- | :--- |
| **Tamaño** (`obtenerTamanio` vs `tamanioRecursivo`) | **O(1)** *(con contador `this.tamanio`; sería O(n) recorriendo)* | **O(1)** | **O(n)** | **O(n)** *(call stack)* |
| **Costo total** (`recorrer` vs `costoTotalRecursivo`) | **O(n)** | **O(1)** | **O(n)** | **O(n)** *(call stack)* |
| **Buscar** (`buscar` vs `buscarRecursivo`) | **O(n)** | **O(1)** | **O(n)** | **O(n)** *(peor caso en call stack)* |
| **Imprimir al revés** (`Pila`/arreglo aux vs `imprimirAlReves`) | **O(n)** | **O(n)** *(pila o arreglo explícito)* | **O(n)** | **O(n)** *(call stack implícito)* |

### 5. Decisión oficial en el motor y justificación
- **Tamaño (`obtenerTamanio`), Costo total (`recorrer` / ciclo `while`) y Búsqueda (`buscar`):** Se dejan como **oficiales las versiones iterativas** (y el contador **O(1)** para `obtenerTamanio`). En una lista lineal que puede crecer a miles o cientos de miles de registros clínicos, las versiones iterativas usan **O(1)** de memoria extra y nunca fallan por desbordamiento de pila (además JavaScript/V8 no aplica *Tail Call Optimization*).
- **Imprimir al revés (`imprimirAlReves`):** Se mantiene la versión recursiva **únicamente para historiales cortos** (consultas de un paciente en pantalla, donde `n` es pequeño), dejando documentado que para listas muy largas habría que usar iteración con paginación o una lista doblemente enlazada (`anterior`).
- **Cuándo sí es oficial la recursión en Patitas:** En árboles ramificados de poca profundidad como `src/catalogo.js`, donde la profundidad es acotada y la recursión evita manejar pilas manuales manteniendo el código limpio y seguro.

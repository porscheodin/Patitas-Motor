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

  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.siguiente = this.cabeza;
      this.cabeza = nuevo;
    }

    this.tamanio++;
  }

  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }

    this.tamanio++;
  }

  recorrer(callback) {
    let actual = this.cabeza;

    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  aArreglo() {
    const resultado = [];
    let actual = this.cabeza;

    while (actual !== null) {
      resultado.push(actual.dato);
      actual = actual.siguiente;
    }

    return resultado;
  }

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

  insertarEnPosicion(posicion, dato) {
    if (posicion < 0 || posicion > this.tamanio) {
      return false;
    }

    if (posicion === 0) {
      this.agregarAlInicio(dato);
      return true;
    }

    if (posicion === this.tamanio) {
      this.agregarAlFinal(dato);
      return true;
    }

    let actual = this.cabeza;
    for (let i = 0; i < posicion - 1; i++) {
      actual = actual.siguiente;
    }

    const nuevo = new Nodo(dato);
    nuevo.siguiente = actual.siguiente;
    actual.siguiente = nuevo;
    this.tamanio++;
    return true;
  }

  eliminarEnPosicion(posicion) {
    if (this.estaVacia() || posicion < 0 || posicion >= this.tamanio) {
      return null;
    }

    if (posicion === 0) {
      const eliminado = this.cabeza.dato;
      this.cabeza = this.cabeza.siguiente;
      if (this.cabeza === null) {
        this.cola = null;
      }
      this.tamanio--;
      return eliminado;
    }

    let actual = this.cabeza;
    for (let i = 0; i < posicion - 1; i++) {
      actual = actual.siguiente;
    }

    const eliminado = actual.siguiente.dato;
    actual.siguiente = actual.siguiente.siguiente;
    if (actual.siguiente === null) {
      this.cola = actual;
    }
    this.tamanio--;
    return eliminado;
  }

  _tamanioDesde(nodo) {
    if (nodo === null) {
      return 0;
    }
    return 1 + this._tamanioDesde(nodo.siguiente);
  }

  tamanioRecursivo() {
    return this._tamanioDesde(this.cabeza);
  }

  _costoTotalDesde(nodo) {
    if (nodo === null) {
      return 0;
    }
    const costo = typeof nodo.dato === "object" && nodo.dato !== null ? (nodo.dato.costo || 0) : 0;
    return costo + this._costoTotalDesde(nodo.siguiente);
  }

  costoTotalRecursivo() {
    return this._costoTotalDesde(this.cabeza);
  }

  _buscarDesde(nodo, condicion) {
    if (nodo === null) {
      return null;
    }
    if (condicion(nodo.dato)) {
      return nodo.dato;
    }
    return this._buscarDesde(nodo.siguiente, condicion);
  }

  buscarRecursivo(condicion) {
    return this._buscarDesde(this.cabeza, condicion);
  }

  _imprimirAlRevesDesde(nodo, formatear) {
    if (nodo === null) {
      return;
    }
    this._imprimirAlRevesDesde(nodo.siguiente, formatear);
    formatear(nodo.dato);
  }

  imprimirAlReves(formatear = (dato) => console.log(dato)) {
    this._imprimirAlRevesDesde(this.cabeza, formatear);
  }
}

module.exports = ListaEnlazada;

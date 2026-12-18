const Nodo = require("./Nodo");

class Pila {
  constructor() {
    this.tope = null;
    this.longitud = 0;
  }

  estaVacia() {
    return this.longitud === 0;
  }

  tamanio() {
    return this.longitud;
  }

  apilar(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this.tope;
    this.tope = nuevo;
    this.longitud++;
  }

  desapilar() {
    if (this.estaVacia()) {
      return null;
    }

    const dato = this.tope.dato;
    this.tope = this.tope.siguiente;
    this.longitud--;
    return dato;
  }

  verTope() {
    if (this.estaVacia()) {
      return null;
    }

    return this.tope.dato;
  }

  vaciar() {
    this.tope = null;
    this.longitud = 0;
  }

  aArreglo() {
    const resultado = [];
    let actual = this.tope;

    while (actual !== null) {
      resultado.push(actual.dato);
      actual = actual.siguiente;
    }

    return resultado;
  }
}

module.exports = Pila;

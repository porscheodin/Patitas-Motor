const Pila = require("./Pila");
const RegistroClinico = require("./RegistroClinico");

class Editor {
  constructor(registro = new RegistroClinico()) {
    this.registro = registro;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    const etiqueta = typeof atencion === "object" && atencion !== null
      ? (atencion.motivo || JSON.stringify(atencion))
      : atencion;

    const accion = {
      tipo: "agregar",
      mascota,
      atencion,
      descripcion: `agregar(${etiqueta})`,
      deshacer: () => {
        const historial = this.registro.obtenerHistorial(mascota);
        if (historial) {
          historial.eliminarEnPosicion(historial.obtenerTamanio() - 1);
        }
      },
      rehacer: () => {
        this.registro.registrarAtencion(mascota, atencion);
      },
    };

    this.pilaDeshacer.apilar(accion);
    this.pilaRehacer.vaciar();
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota);
    if (!historial || historial.estaVacia()) {
      return null;
    }

    let actual = historial.cabeza;
    let posicion = 0;
    let encontrado = false;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        encontrado = true;
        break;
      }
      actual = actual.siguiente;
      posicion++;
    }

    if (!encontrado) {
      return null;
    }

    const eliminado = historial.eliminarEnPosicion(posicion);
    const etiqueta = typeof eliminado === "object" && eliminado !== null
      ? (eliminado.motivo || JSON.stringify(eliminado))
      : eliminado;

    const accion = {
      tipo: "eliminar",
      mascota,
      atencion: eliminado,
      posicion,
      descripcion: `eliminar(${etiqueta})`,
      deshacer: () => {
        historial.insertarEnPosicion(posicion, eliminado);
      },
      rehacer: () => {
        historial.eliminarEnPosicion(posicion);
      },
    };

    this.pilaDeshacer.apilar(accion);
    this.pilaRehacer.vaciar();
    return eliminado;
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      return null;
    }

    const accion = this.pilaDeshacer.desapilar();
    accion.deshacer();
    this.pilaRehacer.apilar(accion);
    return accion;
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) {
      return null;
    }

    const accion = this.pilaRehacer.desapilar();
    accion.rehacer();
    this.pilaDeshacer.apilar(accion);
    return accion;
  }
}

module.exports = Editor;

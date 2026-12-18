const Recepcion = require("./Recepcion");
const Editor = require("./Editor");

const llegadas = [
  {
    mascota: "Toby",
    tipo: "General",
    horaLlegada: "08:00",
    minutoLlegada: 0,
    motivo: "Control de vacunas",
  },
  {
    mascota: "Max",
    tipo: "General",
    horaLlegada: "08:05",
    minutoLlegada: 5,
    motivo: "Revisión de piel",
  },
  {
    mascota: "Luna",
    tipo: "Urgencia",
    horaLlegada: "08:10",
    minutoLlegada: 10,
    motivo: "Intoxicación",
  },
  {
    mascota: "Simón",
    tipo: "General",
    horaLlegada: "08:20",
    minutoLlegada: 20,
    motivo: "Corte de uñas",
  },
  {
    mascota: "Kira",
    tipo: "Urgencia",
    horaLlegada: "08:25",
    minutoLlegada: 25,
    motivo: "Herida en pata",
  },
  {
    mascota: "Nala",
    tipo: "General",
    horaLlegada: "08:40",
    minutoLlegada: 40,
    motivo: "Desparasitación",
  },
  {
    mascota: "Rocky",
    tipo: "Urgencia",
    horaLlegada: "09:00",
    minutoLlegada: 60,
    motivo: "Dificultad para respirar",
  },
];

function formatearHora(minutos) {
  const horas = 8 + Math.floor(minutos / 60);
  const mins = minutos % 60;
  return `${horas.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}`;
}

function registrarAtencionTerminada(editor, paciente, horaSalida) {
  const atencion = {
    fecha: "18/11",
    horaLlegada: paciente.horaLlegada,
    horaAtencion: paciente.horaAtencion,
    horaSalida,
    motivo: paciente.motivo,
    tipo: paciente.tipo,
  };

  if (paciente.mascota === "Simón") {
    const mascotaEquivocada = "Toby";
    console.log(`[${horaSalida}] [Error de recepción] Se registró "${atencion.motivo}" en ${mascotaEquivocada} en lugar de ${paciente.mascota}.`);
    editor.agregar(mascotaEquivocada, atencion);

    console.log(`[${horaSalida}] [Corrección] Error detectado en historial de ${mascotaEquivocada}; revirtiendo con deshacer()...`);
    editor.deshacer();

    editor.agregar(paciente.mascota, atencion);
    console.log(`[${horaSalida}] [Corrección] Atención registrada correctamente en ${paciente.mascota}.`);
    return;
  }

  editor.agregar(paciente.mascota, atencion);
}

const recepcion = new Recepcion();
const editor = new Editor();

let minutoActual = 0;
let consultorioLibreEn = 0;
let indiceLlegadas = 0;
let pacienteEnConsulta = null;

const esperasUrgencias = [];
const esperasGenerales = [];
const ordenAtencion = [];

while (indiceLlegadas < llegadas.length || recepcion.hayPacientes() || pacienteEnConsulta !== null) {
  if (pacienteEnConsulta !== null && minutoActual >= consultorioLibreEn) {
    const horaSalida = formatearHora(minutoActual);
    console.log(`[${horaSalida}] Termina consulta: ${pacienteEnConsulta.mascota} (${pacienteEnConsulta.motivo})`);
    registrarAtencionTerminada(editor, pacienteEnConsulta, horaSalida);
    pacienteEnConsulta = null;
  }

  while (indiceLlegadas < llegadas.length && llegadas[indiceLlegadas].minutoLlegada === minutoActual) {
    const paciente = llegadas[indiceLlegadas];
    recepcion.registrarLlegada(paciente);
    console.log(`[${formatearHora(minutoActual)}] Llega: ${paciente.mascota} (${paciente.tipo})`);
    indiceLlegadas++;
  }

  if (pacienteEnConsulta === null && recepcion.hayPacientes()) {
    const atendido = recepcion.llamarSiguiente();
    const espera = minutoActual - atendido.minutoLlegada;
    const horaFin = minutoActual + 20;
    const horaAtencion = formatearHora(minutoActual);

    if (atendido.tipo === "Urgencia") {
      esperasUrgencias.push(espera);
    } else {
      esperasGenerales.push(espera);
    }

    ordenAtencion.push({
      mascota: atendido.mascota,
      tipo: atendido.tipo,
      horaLlegada: atendido.horaLlegada,
      horaAtencion,
      horaSalida: formatearHora(horaFin),
      espera,
    });

    pacienteEnConsulta = { ...atendido, horaAtencion };
    consultorioLibreEn = horaFin;

    console.log(`[${horaAtencion}] Entra a consulta: ${atendido.mascota} (${atendido.tipo}) | Llegó: ${atendido.horaLlegada} | Espera: ${espera} min | Sale: ${formatearHora(horaFin)}`);
  }

  minutoActual++;
}

console.log("\n--- VALIDACIÓN DE SALA VACÍA ---");
const resultadoVacio = recepcion.llamarSiguiente();
console.log("Retorno al llamar con sala vacía:", resultadoVacio);

const calcularPromedio = (lista) => lista.reduce((acum, val) => acum + val, 0) / lista.length;

console.log("\n--- REPORTE DE ATENCIÓN DE LA MAÑANA ---");
ordenAtencion.forEach((registro, index) => {
  console.log(`${index + 1}. ${registro.mascota} (${registro.tipo}) | Llegada: ${registro.horaLlegada} | Atención: ${registro.horaAtencion} | Salida: ${registro.horaSalida} | Espera: ${registro.espera} min`);
});
console.log(`Promedio Urgencias: ${calcularPromedio(esperasUrgencias).toFixed(2)} min`);
console.log(`Promedio Generales: ${calcularPromedio(esperasGenerales).toFixed(2)} min`);

console.log("\n--- HISTORIAL ACTUALIZADO DE MASCOTAS ATENDIDAS ---");
for (const mascota of Object.keys(editor.registro.historiales)) {
  const historial = editor.registro.obtenerHistorial(mascota);
  console.log(`Paciente: ${mascota} (${historial.obtenerTamanio()} atención/es)`);
  historial.recorrer((atencion) => {
    console.log(`  - [${atencion.fecha} ${atencion.horaAtencion}-${atencion.horaSalida}] ${atencion.motivo} (${atencion.tipo})`);
  });
}

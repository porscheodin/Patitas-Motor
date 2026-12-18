const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 },
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 },
          ],
          subcategorias: [
            {
              nombre: "Oftalmología",
              servicios: [{ nombre: "Consulta oftalmológica", precio: 120000 }],
              subcategorias: [],
            },
          ],
        },
      ],
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: "Limpieza dental",
          servicios: [{ nombre: "Con anestesia", precio: 150000 }],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};

function contarServicios(categoria) {
  let total = categoria.servicios.length;

  if (categoria.subcategorias.length === 0) {
    return total;
  }

  for (const sub of categoria.subcategorias) {
    total += contarServicios(sub);
  }

  return total;
}

function listarCatalogo(categoria, nivel = 0) {
  const sangria = "  ".repeat(nivel);
  console.log(`${sangria}[${categoria.nombre}]`);

  const sangriaServicio = "  ".repeat(nivel + 1);
  for (const servicio of categoria.servicios) {
    console.log(`${sangriaServicio}- ${servicio.nombre}: $${servicio.precio}`);
  }

  if (categoria.subcategorias.length === 0) {
    return;
  }

  for (const sub of categoria.subcategorias) {
    listarCatalogo(sub, nivel + 1);
  }
}

function profundidad(categoria) {
  if (categoria.subcategorias.length === 0) {
    return 1;
  }

  let maxSub = 0;
  for (const sub of categoria.subcategorias) {
    const profSub = profundidad(sub);
    if (profSub > maxSub) {
      maxSub = profSub;
    }
  }

  return 1 + maxSub;
}

function buscarServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return servicio;
    }
  }

  for (const sub of categoria.subcategorias) {
    const encontrado = buscarServicio(sub, nombre);
    if (encontrado !== null) {
      return encontrado;
    }
  }

  return null;
}

function rutaDeServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return [categoria.nombre, servicio.nombre];
    }
  }

  for (const sub of categoria.subcategorias) {
    const subRuta = rutaDeServicio(sub, nombre);
    if (subRuta !== null) {
      return [categoria.nombre, ...subRuta];
    }
  }

  return null;
}

function sumarPrecios(categoria) {
  let suma = 0;

  for (const servicio of categoria.servicios) {
    suma += servicio.precio;
  }

  for (const sub of categoria.subcategorias) {
    suma += sumarPrecios(sub);
  }

  return suma;
}

function precioPaquete(categoria) {
  if (!categoria) {
    return 0;
  }
  const subtotal = sumarPrecios(categoria);
  return subtotal * 0.9;
}

function serviciosEnRango(categoria, min, max) {
  let encontrados = [];

  for (const servicio of categoria.servicios) {
    if (servicio.precio >= min && servicio.precio <= max) {
      encontrados.push(servicio);
    }
  }

  for (const sub of categoria.subcategorias) {
    encontrados = encontrados.concat(serviciosEnRango(sub, min, max));
  }

  return encontrados;
}

if (require.main === module) {
  console.log("--- CATÁLOGO DE SERVICIOS PATITAS ---");
  listarCatalogo(catalogo);
  console.log(`\nTotal de servicios: ${contarServicios(catalogo)}`);
  console.log(`Profundidad del catálogo: ${profundidad(catalogo)} niveles`);
}

module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  sumarPrecios,
  precioPaquete,
  serviciosEnRango,
};

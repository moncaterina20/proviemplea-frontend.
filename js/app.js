const API_ABOUT_US = 'https://ciisa.coningenio.cl/v1/about-us/';
const API_SERVICIOS = 'https://ciisa.coningenio.cl/v1/services/';
const API_HEADERS = {
  Authorization: 'Bearer ciisa'
};

const actorLocal = {
  description: 'Proviemplea apoya a personas que buscan mejorar sus oportunidades laborales mediante orientacion, capacitacion y vinculacion con ofertas de empleo.',
  summary: 'Orientacion laboral',
  impact: 'Acompanamiento VcM'
};

const serviciosLocales = [
  {
    title: 'Orientacion laboral',
    description: 'Apoyo para construir CV, preparar entrevistas y definir una ruta de busqueda de empleo.',
    icon: 'bi-person-check'
  },
  {
    title: 'Capacitacion para el trabajo',
    description: 'Talleres breves sobre empleabilidad, habilidades digitales y comunicacion laboral.',
    icon: 'bi-mortarboard'
  },
  {
    title: 'Vinculacion con empresas',
    description: 'Derivacion a oportunidades segun perfil, disponibilidad y area de interes.',
    icon: 'bi-building-check'
  }
];

const ofertas = [
  {
    cargo: 'Asistente administrativo',
    modalidad: 'Presencial',
    comuna: 'Providencia',
    descripcion: 'Apoyo en atencion de publico, registro de documentos y coordinacion interna.'
  },
  {
    cargo: 'Ejecutivo de atencion al cliente',
    modalidad: 'Hibrida',
    comuna: 'Santiago',
    descripcion: 'Gestion de consultas, seguimiento de casos y uso de plataformas digitales.'
  },
  {
    cargo: 'Operario logistico',
    modalidad: 'Presencial',
    comuna: 'Quilicura',
    descripcion: 'Recepcion, orden de bodega, preparacion de pedidos y control basico de stock.'
  },
  {
    cargo: 'Practica soporte TI',
    modalidad: 'Remota',
    comuna: 'Remoto',
    descripcion: 'Apoyo a usuarios, documentacion de incidentes y configuracion inicial de equipos.'
  },
  {
    cargo: 'Vendedor integral',
    modalidad: 'Presencial',
    comuna: 'Nunoa',
    descripcion: 'Atencion en sala, reposicion, cierre de ventas y orientacion a clientes.'
  }
];

function obtenerTexto(objeto, claves, respaldo) {
  for (let i = 0; i < claves.length; i++) {
    const valor = objeto[claves[i]];

    if (typeof valor === 'string' && valor.trim() !== '') {
      return valor;
    }
  }

  return respaldo;
}

function normalizarActor(datos) {
  const origen = Array.isArray(datos) ? datos[0] : datos;

  if (typeof origen !== 'object' || origen === null) {
    return actorLocal;
  }

  return {
    description: obtenerTexto(origen, ['description', 'descripcion', 'about', 'mision', 'mission'], actorLocal.description),
    summary: obtenerTexto(origen, ['title', 'titulo', 'name', 'nombre'], actorLocal.summary),
    impact: obtenerTexto(origen, ['impact', 'impacto', 'vision', 'objective', 'objetivo'], actorLocal.impact)
  };
}

function mostrarActor(actor) {
  document.getElementById('actorDescripcion').textContent = actor.description;
  document.getElementById('actorResumen').textContent = actor.summary;
  document.getElementById('actorImpacto').textContent = actor.impact;
}

async function cargarActor() {
  const estadoActor = document.getElementById('estadoActor');

  try {
    const respuesta = await fetch(API_ABOUT_US, { headers: API_HEADERS });

    if (!respuesta.ok) {
      throw new Error('No se pudo obtener la informacion');
    }

    const datos = await respuesta.json();
    mostrarActor(normalizarActor(datos));
    estadoActor.textContent = 'Actor desde API';
    estadoActor.className = 'badge text-bg-success';
  } catch (error) {
    mostrarActor(actorLocal);
    estadoActor.textContent = 'Actor local';
    estadoActor.className = 'badge text-bg-warning';
  }
}

function normalizarServicios(datos) {
  if (!Array.isArray(datos)) {
    return serviciosLocales;
  }

  return datos.map(function (servicio, indice) {
    return {
      title: servicio.title || servicio.name || servicio.nombre || serviciosLocales[indice % serviciosLocales.length].title,
      description: servicio.description || servicio.descripcion || servicio.text || serviciosLocales[indice % serviciosLocales.length].description,
      icon: serviciosLocales[indice % serviciosLocales.length].icon
    };
  }).slice(0, 6);
}

function mostrarServicios(servicios) {
  const listaServicios = document.getElementById('listaServicios');
  listaServicios.innerHTML = '';

  servicios.forEach(function (servicio) {
    listaServicios.innerHTML += `
      <div class="col-md-4">
        <article class="service-card" tabindex="0">
          <i class="bi ${servicio.icon} icon-service" aria-hidden="true"></i>
          <h3 class="h5">${servicio.title}</h3>
          <p>${servicio.description}</p>
        </article>
      </div>
    `;
  });
}

async function cargarServicios() {
  const estadoApi = document.getElementById('estadoApi');

  try {
    const respuesta = await fetch(API_SERVICIOS, { headers: API_HEADERS });

    if (!respuesta.ok) {
      throw new Error('No se pudo obtener la informacion');
    }

    const datos = await respuesta.json();
    mostrarServicios(normalizarServicios(datos));
    estadoApi.textContent = 'Datos desde API';
    estadoApi.className = 'badge text-bg-success';
  } catch (error) {
    mostrarServicios(serviciosLocales);
    estadoApi.textContent = 'Datos locales';
    estadoApi.className = 'badge text-bg-warning';
  }
}

function mostrarOfertas() {
  const listaOfertas = document.getElementById('listaOfertas');
  const contadorOfertas = document.getElementById('contadorOfertas');
  const textoBusqueda = document.getElementById('buscadorOfertas').value.toLowerCase();
  const modalidad = document.getElementById('filtroModalidad').value;

  listaOfertas.innerHTML = '';

  const resultado = ofertas.filter(function (oferta) {
    const textoCompleto = oferta.cargo + ' ' + oferta.modalidad + ' ' + oferta.comuna + ' ' + oferta.descripcion;
    const coincideTexto = textoCompleto.toLowerCase().includes(textoBusqueda);
    const coincideModalidad = modalidad === 'todas' || oferta.modalidad === modalidad;
    return coincideTexto && coincideModalidad;
  });

  resultado.forEach(function (oferta) {
    listaOfertas.innerHTML += `
      <div class="col-md-6">
        <article class="oferta-card">
          <span class="badge text-bg-primary mb-2">${oferta.modalidad}</span>
          <h3 class="h5">${oferta.cargo}</h3>
          <p class="mb-1"><i class="bi bi-geo-alt" aria-hidden="true"></i> ${oferta.comuna}</p>
          <p>${oferta.descripcion}</p>
          <button class="btn btn-outline-primary btn-sm boton-guardar" type="button">
            <i class="bi bi-bookmark" aria-hidden="true"></i> Guardar
          </button>
        </article>
      </div>
    `;
  });

  contadorOfertas.textContent = 'Resultados encontrados: ' + resultado.length;
}

function validarCampo(id, errorId, mensajeVacio, mensajeCorto, largoMinimo) {
  const campo = document.getElementById(id);
  const error = document.getElementById(errorId);
  const valor = campo.value.trim();

  if (valor === '') {
    campo.classList.add('is-invalid');
    campo.classList.remove('is-valid');
    error.textContent = mensajeVacio;
    return false;
  }

  if (valor.length < largoMinimo) {
    campo.classList.add('is-invalid');
    campo.classList.remove('is-valid');
    error.textContent = mensajeCorto;
    return false;
  }

  campo.classList.remove('is-invalid');
  campo.classList.add('is-valid');
  error.textContent = 'Correcto.';
  return true;
}

function validarNombre() {
  return validarCampo('nombre', 'errorNombre', 'Debe ingresar su nombre.', 'El nombre debe tener minimo 3 caracteres.', 3);
}

function validarCorreo() {
  const correo = document.getElementById('correo');
  const errorCorreo = document.getElementById('errorCorreo');

  if (correo.value.trim() === '') {
    correo.classList.add('is-invalid');
    correo.classList.remove('is-valid');
    errorCorreo.textContent = 'Debe ingresar su correo.';
    return false;
  }

  if (!correo.checkValidity()) {
    correo.classList.add('is-invalid');
    correo.classList.remove('is-valid');
    errorCorreo.textContent = 'Ingrese un correo valido.';
    return false;
  }

  correo.classList.remove('is-invalid');
  correo.classList.add('is-valid');
  errorCorreo.textContent = 'Correo correcto.';
  return true;
}

function validarTelefono() {
  return validarCampo('telefono', 'errorTelefono', 'Debe ingresar su telefono.', 'El telefono debe tener minimo 8 caracteres.', 8);
}

function validarArea() {
  const area = document.getElementById('areaInteres');
  const errorArea = document.getElementById('errorArea');

  if (area.value === '') {
    area.classList.add('is-invalid');
    area.classList.remove('is-valid');
    errorArea.textContent = 'Debe seleccionar un area.';
    return false;
  }

  area.classList.remove('is-invalid');
  area.classList.add('is-valid');
  errorArea.textContent = 'Area seleccionada.';
  return true;
}

function validarMensaje() {
  return validarCampo('mensaje', 'errorMensaje', 'Debe escribir un mensaje.', 'El mensaje debe tener minimo 12 caracteres.', 12);
}

function borrarEstilosFormulario() {
  ['nombre', 'correo', 'telefono', 'areaInteres', 'mensaje'].forEach(function (id) {
    document.getElementById(id).classList.remove('is-valid', 'is-invalid');
  });

  ['errorNombre', 'errorCorreo', 'errorTelefono', 'errorArea', 'errorMensaje'].forEach(function (id) {
    document.getElementById(id).textContent = '';
  });
}

function iniciarEventos() {
  const botonContraste = document.getElementById('btnContraste');
  const buscador = document.getElementById('buscadorOfertas');
  const filtroModalidad = document.getElementById('filtroModalidad');
  const listaOfertas = document.getElementById('listaOfertas');
  const formulario = document.getElementById('formPostulacion');

  botonContraste.addEventListener('click', function () {
    document.body.classList.toggle('modo-contraste');
    botonContraste.setAttribute('aria-pressed', document.body.classList.contains('modo-contraste').toString());
  });

  buscador.addEventListener('input', mostrarOfertas);
  filtroModalidad.addEventListener('change', mostrarOfertas);

  listaOfertas.addEventListener('click', function (evento) {
    const boton = evento.target.closest('.boton-guardar');

    if (boton !== null) {
      boton.classList.remove('btn-outline-primary');
      boton.classList.add('btn-primary');
      boton.innerHTML = '<i class="bi bi-bookmark-check-fill" aria-hidden="true"></i> Guardada';
    }
  });

  document.getElementById('nombre').addEventListener('input', validarNombre);
  document.getElementById('nombre').addEventListener('blur', validarNombre);
  document.getElementById('correo').addEventListener('input', validarCorreo);
  document.getElementById('correo').addEventListener('blur', validarCorreo);
  document.getElementById('telefono').addEventListener('input', validarTelefono);
  document.getElementById('telefono').addEventListener('blur', validarTelefono);
  document.getElementById('areaInteres').addEventListener('change', validarArea);
  document.getElementById('mensaje').addEventListener('input', validarMensaje);
  document.getElementById('mensaje').addEventListener('blur', validarMensaje);

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const formularioOk = validarNombre() && validarCorreo() && validarTelefono() && validarArea() && validarMensaje();
    const resultado = document.getElementById('resultadoFormulario');

    if (formularioOk) {
      resultado.textContent = 'Postulacion enviada correctamente.';
      resultado.className = 'mt-3 mb-0 fw-bold texto-ok';
      formulario.reset();
      borrarEstilosFormulario();
    } else {
      resultado.textContent = 'Revise los datos antes de enviar.';
      resultado.className = 'mt-3 mb-0 fw-bold texto-error';
    }
  });
}

function iniciarPagina() {
  cargarActor();
  cargarServicios();
  mostrarOfertas();
  iniciarEventos();
}

document.addEventListener('DOMContentLoaded', iniciarPagina);

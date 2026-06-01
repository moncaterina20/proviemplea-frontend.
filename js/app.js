const API_ACTOR = 'https://ciisa.coningenio.cl/v1/about-us/';
const API_SERVICIOS = 'https://ciisa.coningenio.cl/v1/services/';
const ENCABEZADOS_API = {
  Authorization: 'Bearer ciisa'
};

const datosActor = {
  descripcion: 'Proviemplea es una propuesta digital inspirada en el Departamento de Empleo de Providencia. Su objetivo es acercar informacion laboral a vecinos, vecinas y personas que buscan nuevas oportunidades.',
  resumen: '4 programas de apoyo',
  impacto: 'Atencion municipal gratuita'
};

const serviciosBase = [
  {
    titulo: 'Consultoria profesional',
    descripcion: 'Apoyo para mejorar el CV, preparar entrevistas y ordenar una busqueda de empleo mas efectiva.',
    icono: 'bi-person-check'
  },
  {
    titulo: 'Inclusion laboral',
    descripcion: 'Orientacion para personas mayores, personas con discapacidad y otros grupos que requieren acompanamiento especializado.',
    icono: 'bi-universal-access'
  },
  {
    titulo: 'Linea regular',
    descripcion: 'Atencion para postulantes de areas administrativas, operativas, comerciales y de servicios.',
    icono: 'bi-building-check'
  },
  {
    titulo: 'Empleo domestico',
    descripcion: 'Registro y derivacion de perfiles para labores de cuidado, apoyo del hogar y servicios en domicilios particulares.',
    icono: 'bi-house-heart'
  },
  {
    titulo: 'Bolsa de trabajo',
    descripcion: 'Conexion entre empresas que publican vacantes y personas que buscan una oportunidad laboral.',
    icono: 'bi-briefcase'
  },
  {
    titulo: 'Entrevistas masivas',
    descripcion: 'Jornadas de seleccion que acercan a empleadores y postulantes en un mismo espacio.',
    icono: 'bi-people'
  }
];

const ofertasLaborales = [
  {
    cargo: 'Asistente administrativo municipal',
    modalidad: 'Presencial',
    comuna: 'Providencia',
    descripcion: 'Apoyo en atencion de publico, registro de documentos y coordinacion interna.'
  },
  {
    cargo: 'Ejecutivo de atencion a vecinos',
    modalidad: 'Hibrida',
    comuna: 'Providencia',
    descripcion: 'Gestion de consultas, seguimiento de casos y uso de plataformas digitales de atencion.'
  },
  {
    cargo: 'Apoyo logistico para comercio local',
    modalidad: 'Presencial',
    comuna: 'Providencia',
    descripcion: 'Recepcion, orden de bodega, preparacion de pedidos y control basico de stock.'
  },
  {
    cargo: 'Practica de soporte TI',
    modalidad: 'Remota',
    comuna: 'Providencia / Remoto',
    descripcion: 'Apoyo a usuarios, documentacion de incidentes y configuracion inicial de equipos.'
  },
  {
    cargo: 'Vendedor integral en servicios',
    modalidad: 'Presencial',
    comuna: 'Providencia',
    descripcion: 'Atencion en sala, reposicion, cierre de ventas y orientacion a clientes.'
  },
  {
    cargo: 'Asistente de cuidado domiciliario',
    modalidad: 'Presencial',
    comuna: 'Providencia',
    descripcion: 'Apoyo en tareas de cuidado, acompanamiento y labores basicas en domicilio particular.'
  }
];

function obtenerGuardadas() {
  try {
    const guardadas = localStorage.getItem('proviemplea_guardadas');
    return guardadas ? JSON.parse(guardadas) : [];
  } catch (error) {
    return [];
  }
}

function actualizarGuardadas(guardadas) {
  try {
    localStorage.setItem('proviemplea_guardadas', JSON.stringify(guardadas));
  } catch (error) {
    return false;
  }

  return true;
}

function ofertaEstaGuardada(cargo) {
  return obtenerGuardadas().includes(cargo);
}

function actualizarContadorGuardadas() {
  const contadorGuardadas = document.getElementById('contadorGuardadas');
  contadorGuardadas.textContent = 'Oportunidades guardadas: ' + obtenerGuardadas().length;
}

function buscarTexto(registro, campos, textoRespaldo) {
  for (let i = 0; i < campos.length; i++) {
    const texto = registro[campos[i]];

    if (typeof texto === 'string' && texto.trim() !== '') {
      return texto;
    }
  }

  return textoRespaldo;
}

function prepararActor(datos) {
  const registro = Array.isArray(datos) ? datos[0] : datos;

  if (typeof registro !== 'object' || registro === null) {
    return datosActor;
  }

  return {
    descripcion: buscarTexto(registro, ['description', 'descripcion', 'about', 'mision', 'mission'], datosActor.descripcion),
    resumen: buscarTexto(registro, ['title', 'titulo', 'name', 'nombre'], datosActor.resumen),
    impacto: buscarTexto(registro, ['impact', 'impacto', 'vision', 'objective', 'objetivo'], datosActor.impacto)
  };
}

function mostrarActor(actor) {
  document.getElementById('actorDescripcion').textContent = actor.descripcion;
  document.getElementById('actorResumen').textContent = actor.resumen;
  document.getElementById('actorImpacto').textContent = actor.impacto;
}

async function cargarActor() {
  const estadoActor = document.getElementById('estadoActor');
  estadoActor.textContent = 'Cargando...';

  try {
    const respuesta = await fetch(API_ACTOR, { headers: ENCABEZADOS_API });

    if (!respuesta.ok) {
      throw new Error('No se pudo cargar la informacion del actor.');
    }

    const datos = await respuesta.json();
    mostrarActor(prepararActor(datos));
    estadoActor.textContent = 'Datos desde API';
    estadoActor.className = 'badge text-bg-success';
  } catch (error) {
    mostrarActor(datosActor);
    estadoActor.textContent = 'Datos locales';
    estadoActor.className = 'badge text-bg-warning';
  }
}

function obtenerListaServicios(datos) {
  if (Array.isArray(datos)) {
    return datos;
  }

  if (datos && typeof datos === 'object') {
    return datos.services || datos.servicios || datos.data || datos.results || [];
  }

  return [];
}

function prepararServicios(datos) {
  const lista = obtenerListaServicios(datos);

  if (!Array.isArray(lista) || lista.length === 0) {
    return serviciosBase;
  }

  return lista.map(function (servicio, indice) {
    const respaldo = serviciosBase[indice % serviciosBase.length];

    if (typeof servicio !== 'object' || servicio === null) {
      return respaldo;
    }

    return {
      titulo: servicio.title || servicio.name || servicio.nombre || respaldo.titulo,
      descripcion: servicio.description || servicio.descripcion || servicio.text || respaldo.descripcion,
      icono: respaldo.icono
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
          <i class="bi ${servicio.icono} icon-service" aria-hidden="true"></i>
          <h3 class="h5">${servicio.titulo}</h3>
          <p>${servicio.descripcion}</p>
        </article>
      </div>
    `;
  });
}

async function cargarServicios() {
  const estadoApi = document.getElementById('estadoApi');
  const listaServicios = document.getElementById('listaServicios');
  estadoApi.textContent = 'Cargando...';
  listaServicios.innerHTML = '<p class="text-muted mb-0">Cargando servicios...</p>';

  try {
    const respuesta = await fetch(API_SERVICIOS, { headers: ENCABEZADOS_API });

    if (!respuesta.ok) {
      throw new Error('No se pudo cargar la lista de servicios.');
    }

    const datos = await respuesta.json();
    mostrarServicios(prepararServicios(datos));
    estadoApi.textContent = 'Datos desde API';
    estadoApi.className = 'badge text-bg-success';
  } catch (error) {
    mostrarServicios(serviciosBase);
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

  const ofertasFiltradas = ofertasLaborales.filter(function (oferta) {
    const textoOferta = oferta.cargo + ' ' + oferta.modalidad + ' ' + oferta.comuna + ' ' + oferta.descripcion;
    const coincideTexto = textoOferta.toLowerCase().includes(textoBusqueda);
    const coincideModalidad = modalidad === 'todas' || oferta.modalidad === modalidad;
    return coincideTexto && coincideModalidad;
  });

  ofertasFiltradas.forEach(function (oferta) {
    const estaGuardada = ofertaEstaGuardada(oferta.cargo);
    const claseBoton = estaGuardada ? 'btn-primary' : 'btn-outline-primary';
    const textoBoton = estaGuardada ? 'Guardada' : 'Guardar';
    const iconoBoton = estaGuardada ? 'bi-bookmark-check-fill' : 'bi-bookmark';

    listaOfertas.innerHTML += `
      <div class="col-md-6">
        <article class="oferta-card">
          <span class="badge text-bg-primary mb-2">${oferta.modalidad}</span>
          <h3 class="h5">${oferta.cargo}</h3>
          <p class="mb-1"><i class="bi bi-geo-alt" aria-hidden="true"></i> ${oferta.comuna}</p>
          <p>${oferta.descripcion}</p>
          <button class="btn ${claseBoton} btn-sm boton-guardar" type="button" data-cargo="${oferta.cargo}" aria-pressed="${estaGuardada}">
            <i class="bi ${iconoBoton}" aria-hidden="true"></i> ${textoBoton}
          </button>
        </article>
      </div>
    `;
  });

  if (ofertasFiltradas.length === 0) {
    listaOfertas.innerHTML = `
      <div class="col-12">
        <p class="text-muted mb-0">No hay oportunidades con esos filtros por ahora.</p>
      </div>
    `;
  }

  contadorOfertas.textContent = 'Resultados encontrados: ' + ofertasFiltradas.length;
  actualizarContadorGuardadas();
}

function validarCampo(idCampo, idMensaje, mensajeVacio, mensajeCorto, largoMinimo) {
  const campo = document.getElementById(idCampo);
  const mensaje = document.getElementById(idMensaje);
  const valor = campo.value.trim();

  if (valor === '') {
    campo.classList.add('is-invalid');
    campo.classList.remove('is-valid');
    mensaje.textContent = mensajeVacio;
    return false;
  }

  if (valor.length < largoMinimo) {
    campo.classList.add('is-invalid');
    campo.classList.remove('is-valid');
    mensaje.textContent = mensajeCorto;
    return false;
  }

  campo.classList.remove('is-invalid');
  campo.classList.add('is-valid');
  mensaje.textContent = 'Correcto.';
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
  const telefono = document.getElementById('telefono');
  const errorTelefono = document.getElementById('errorTelefono');
  const valor = telefono.value.trim();

  if (valor === '') {
    telefono.classList.add('is-invalid');
    telefono.classList.remove('is-valid');
    errorTelefono.textContent = 'Debe ingresar su telefono.';
    return false;
  }

  if (!/^[0-9+ ]{8,15}$/.test(valor)) {
    telefono.classList.add('is-invalid');
    telefono.classList.remove('is-valid');
    errorTelefono.textContent = 'Use solo numeros, espacios o +. Debe tener entre 8 y 15 caracteres.';
    return false;
  }

  telefono.classList.remove('is-invalid');
  telefono.classList.add('is-valid');
  errorTelefono.textContent = 'Telefono correcto.';
  return true;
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

function limpiarFormulario() {
  const campos = ['nombre', 'correo', 'telefono', 'areaInteres', 'mensaje'];
  const mensajes = ['errorNombre', 'errorCorreo', 'errorTelefono', 'errorArea', 'errorMensaje'];

  campos.forEach(function (id) {
    document.getElementById(id).classList.remove('is-valid', 'is-invalid');
  });

  mensajes.forEach(function (id) {
    document.getElementById(id).textContent = '';
  });
}

function activarEventos() {
  const botonContraste = document.getElementById('btnContraste');
  const buscador = document.getElementById('buscadorOfertas');
  const filtroModalidad = document.getElementById('filtroModalidad');
  const listaOfertas = document.getElementById('listaOfertas');
  const formulario = document.getElementById('formPostulacion');

  botonContraste.addEventListener('click', function () {
    const contrasteActivo = document.body.classList.toggle('modo-contraste');
    botonContraste.setAttribute('aria-pressed', contrasteActivo.toString());
  });

  buscador.addEventListener('input', mostrarOfertas);
  filtroModalidad.addEventListener('change', mostrarOfertas);

  listaOfertas.addEventListener('click', function (evento) {
    const boton = evento.target.closest('.boton-guardar');

    if (boton !== null) {
      const cargo = boton.dataset.cargo;
      const guardadas = obtenerGuardadas();

      if (!guardadas.includes(cargo)) {
        guardadas.push(cargo);
      }

      actualizarGuardadas(guardadas);
      boton.classList.remove('btn-outline-primary');
      boton.classList.add('btn-primary');
      boton.setAttribute('aria-pressed', 'true');
      boton.innerHTML = '<i class="bi bi-bookmark-check-fill" aria-hidden="true"></i> Guardada';
      actualizarContadorGuardadas();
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

    const formularioValido = validarNombre() && validarCorreo() && validarTelefono() && validarArea() && validarMensaje();
    const resultado = document.getElementById('resultadoFormulario');

    if (formularioValido) {
      resultado.textContent = 'Postulacion enviada correctamente.';
      resultado.className = 'mt-3 mb-0 fw-bold texto-ok';
      formulario.reset();
      limpiarFormulario();
    } else {
      resultado.textContent = 'Revise los datos antes de enviar.';
      resultado.className = 'mt-3 mb-0 fw-bold texto-error';
    }
  });
}

function iniciarSitio() {
  cargarActor();
  cargarServicios();
  mostrarOfertas();
  actualizarContadorGuardadas();
  activarEventos();
}

document.addEventListener('DOMContentLoaded', iniciarSitio);

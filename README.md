# Proviemplea - Evaluacion 3 Desarrollo Frontend

Proyecto academico adaptado a la Evaluacion 3. El sitio presenta Proviemplea como una propuesta informativa inspirada en el Departamento de Empleo de Providencia, dentro del contexto de Vinculacion con el Medio.

## Archivos principales

```text
evax_LEAL_MONSERRAT/
  index.html
  css/styles.css
  js/app.js
  assets/proviemplea-hero-v2.png
```

## Funciones agregadas

- Menu responsivo con Bootstrap.
- Imagen hero local relacionada con orientacion laboral.
- Boton para cambiar contraste.
- Carga de informacion del actor externo con `fetch`, `async/await` y datos locales de respaldo.
- Carga de servicios con `fetch`, `async/await` y programas locales si la API no responde.
- Buscador de oportunidades laborales por texto.
- Filtro de oportunidades por modalidad.
- Boton para guardar oportunidades usando eventos `click` y `localStorage`.
- Contador de oportunidades guardadas.
- Formulario de postulacion con validacion en tiempo real.
- Validacion de telefono con formato numerico.
- Manipulacion del DOM para mostrar servicios, ofertas, contador y mensajes.

## Relacion con criterios de frontend

- CE1: uso de eventos `click`, `input`, `change`, `blur` y `submit`.
- CE2: validacion de nombre, correo, telefono, area y mensaje.
- CE3: actualizacion dinamica del DOM con actor, servicios, ofertas y estados.
- CE4: uso de Bootstrap, diseno responsivo, etiquetas semanticas y accesibilidad basica.
- CE5 y CE6: organizacion visual, colores consistentes, botones, tarjetas y feedback.
- CE7 y CE8: archivos separados por carpeta, funciones reutilizables y `DOMContentLoaded`.
- Integracion adicional: consumo de API `about-us` y `services` con manejo de errores y datos de respaldo.
- Persistencia adicional: oportunidades guardadas en `localStorage`.

## Adaptacion a Proviemplea

- Contenido enfocado en Consultoria Profesional, Inclusion Laboral, Linea Regular y Empleo Domestico.
- Contacto actualizado a `empleo@providencia.cl`, ubicacion Los Jesuitas 881 y horario municipal de atencion.
- Ofertas referenciales contextualizadas en Providencia.
- Textos pensados para vecinos, vecinas, empresas y personas que buscan trabajo.

## Fuentes de referencia

- Sitio Municipalidad de Providencia, seccion Empleo.
- Transparencia Municipalidad de Providencia, servicio de intermediacion laboral.

## Como abrir

Abrir el archivo `index.html` en el navegador. Si no hay conexion o la API no responde, el sitio funciona con datos locales.

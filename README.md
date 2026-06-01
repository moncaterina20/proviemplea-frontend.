# Proviemplea - Evaluacion 3 Desarrollo Frontend

Trabajo academico adaptado a la Evaluacion 3. El sitio presenta una propuesta frontend para el actor externo Proviemplea, en contexto de Vinculacion con el Medio.

## Archivos principales

```text
evax_LEAL_MONSERRAT/
  index.html
  css/styles.css
  js/app.js
  assets/proviemplea-hero.png
```

## Funciones agregadas

- Menu responsivo con Bootstrap.
- Imagen hero local relacionada con orientacion laboral.
- Boton para cambiar contraste.
- Carga de informacion del actor externo con `fetch`, `async/await` y respaldo local.
- Carga de servicios con `fetch`, `async/await` y respaldo local.
- Buscador de oportunidades laborales por texto.
- Filtro de oportunidades por modalidad.
- Boton para guardar oportunidades usando eventos `click`.
- Formulario de postulacion con validacion en tiempo real.
- Manipulacion del DOM para renderizar servicios, ofertas, contador y mensajes.

## Relacion con criterios de frontend

- CE1: uso de eventos `click`, `input`, `change`, `blur` y `submit`.
- CE2: validacion de nombre, correo, telefono, area y mensaje.
- CE3: actualizacion dinamica del DOM con actor, servicios, ofertas y estados.
- CE4: uso de Bootstrap, diseno responsivo, etiquetas semanticas y accesibilidad basica.
- CE5 y CE6: organizacion visual, colores consistentes, botones, tarjetas y feedback.
- CE7 y CE8: archivos separados por carpeta, funciones reutilizables y `DOMContentLoaded`.
- Integracion adicional: consumo de API `about-us` y `services` con manejo de errores y datos de respaldo.

## Como abrir

Abrir el archivo `index.html` en el navegador. Si no hay conexion o la API no responde, el sitio funciona con datos locales.

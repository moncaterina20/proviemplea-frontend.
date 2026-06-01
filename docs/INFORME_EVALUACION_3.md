# Informe de entrega - Evaluacion 3 Frontend

## Proyecto

Sitio web frontend para Proviemplea, actor externo asociado a Vinculacion con el Medio. La solucion entrega informacion institucional, servicios, oportunidades laborales y un formulario de postulacion.

## Tecnologias usadas

- HTML5 semantico.
- CSS3 separado en `css/styles.css`.
- JavaScript separado en `js/app.js`.
- Bootstrap 5.3.3 y Bootstrap Icons por CDN.
- Consumo de API con `fetch` y `async/await`.

## Funcionalidades implementadas

- Menu responsivo con navegacion por secciones.
- Hero visual con imagen local del contexto laboral.
- Modo contraste para mejorar accesibilidad.
- Seccion del actor externo cargada desde endpoint `about-us`.
- Seccion de servicios cargada desde endpoint `services`.
- Manejo de error en API con datos locales de respaldo.
- Buscador de oportunidades laborales por texto.
- Filtro por modalidad presencial, hibrida o remota.
- Boton para guardar oportunidades, modificando clases y contenido del DOM.
- Formulario de postulacion con validacion en tiempo real.
- Mensajes de exito y error con `aria-live`.

## Evidencia de criterios

- CE1: eventos `click`, `input`, `change`, `blur` y `submit`.
- CE2: validacion de nombre, correo, telefono, area de interes y mensaje.
- CE3: renderizado dinamico de actor, servicios, oportunidades, contadores y mensajes.
- CE4: uso de Bootstrap, grilla responsiva, etiquetas semanticas y atributos de accesibilidad.
- CE5: diseno visual coherente con colores, botones, tarjetas y jerarquia.
- CE6: interfaz ordenada y legible en escritorio y dispositivos moviles.
- CE7: separacion de responsabilidades en carpetas `css`, `js` y `assets`.
- CE8: inicializacion con `DOMContentLoaded` y funciones reutilizables.

## Archivos a entregar

```text
index.html
css/styles.css
js/app.js
assets/proviemplea-hero.png
README.md
docs/INFORME_EVALUACION_3.md
```

## Nota tecnica

Si la API no responde o no hay conexion a internet, el sitio mantiene su funcionamiento con datos locales de respaldo para que la entrega pueda revisarse sin romper la experiencia.

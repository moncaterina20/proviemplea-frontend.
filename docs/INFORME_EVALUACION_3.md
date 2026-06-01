# Informe de entrega - Evaluacion 3 Frontend

## Proyecto

Sitio web frontend para Proviemplea, propuesta asociada a Vinculacion con el Medio e inspirada en los servicios del Departamento de Empleo de Providencia. La solucion entrega informacion institucional, programas de empleabilidad, oportunidades laborales referenciales y un formulario de postulacion.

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
- Manejo de error en API con datos locales de respaldo adaptados a Proviemplea.
- Buscador de oportunidades laborales referenciales por texto.
- Filtro por modalidad presencial, hibrida o remota.
- Boton para guardar oportunidades, modificando clases y contenido del DOM.
- Persistencia de oportunidades guardadas con `localStorage`.
- Contador dinamico de oportunidades guardadas.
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

## Matriz de cumplimiento de rubrica

| Criterio | Evidencia en el proyecto |
| --- | --- |
| CE1 - Eventos e interactividad | `click` en contraste y guardar ofertas, `input` en buscador y formulario, `change` en filtros, `blur` en campos y `submit` en postulacion. |
| CE2 - Validacion de formularios | Nombre, correo, telefono, area y mensaje se validan antes de enviar. El telefono usa patron numerico y mensajes de error claros. |
| CE3 - Manipulacion del DOM | Render dinamico de servicios, ofertas, contadores, estados de API, mensajes de validacion y botones guardados. |
| CE4 - Diseno responsivo y framework | Bootstrap 5, grilla responsiva, navbar colapsable, cards y ajustes CSS para mobile. |
| CE5 - Organizacion visual | Hero con imagen local, jerarquia de titulos, colores consistentes, tarjetas y botones diferenciados. |
| CE6 - Usabilidad y accesibilidad | Etiquetas semanticas, `aria-live`, `aria-pressed`, `alt` descriptivo, skip link y modo contraste. |
| CE7 - Orden de archivos | Estructura separada en `index.html`, `css/styles.css`, `js/app.js`, `assets/` y `docs/`. |
| CE8 - Buenas practicas JS | Funciones reutilizables, `DOMContentLoaded`, `async/await`, manejo de errores y respaldo local. |
| API y datos externos | Consumo de `about-us` y `services` con token Bearer y fallback si la API no responde. |
| Persistencia | Ofertas guardadas en `localStorage` y contador actualizado en pantalla. |

## Adaptacion del actor externo

El contenido local del sitio fue ajustado a Proviemplea / Empleo Providencia, considerando:

- Consultoria Profesional.
- Inclusion Laboral.
- Linea Regular.
- Empleo Domestico.
- Bolsa de trabajo y entrevistas masivas.
- Contacto municipal: `empleo@providencia.cl`.
- Ubicacion: Los Jesuitas 881, Providencia.

## Fuentes consultadas

- Municipalidad de Providencia, seccion Empleo.
- Transparencia Municipalidad de Providencia, servicio de intermediacion laboral.

## Archivos a entregar

```text
index.html
css/styles.css
js/app.js
assets/proviemplea-hero-v2.png
README.md
docs/INFORME_EVALUACION_3.md
```

## Nota tecnica

Si la API no responde o no hay conexion a internet, el sitio mantiene su funcionamiento con datos locales de respaldo para que la entrega pueda revisarse sin romper la experiencia.

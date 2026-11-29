# Web de desarrollo freelance

Web estática en euskera, castellano e inglés para presentar servicios freelance de programación de videojuegos, Technical Art, shaders, VFX y herramientas a medida, con una selección de proyectos. `i18n.js` aplica el primer idioma compatible de las preferencias del navegador. El HTML está en castellano y se usa también cuando no hay coincidencia.

[Ver la web en GitHub Pages](https://mikelarrizabalaga.github.io/Mikel-Game-Dev-Web/)

Abre `index.html` directamente o ejecuta `node dev-server.mjs` desde la carpeta del proyecto y visita [la vista local](http://127.0.0.1:4173). El servidor escucha únicamente en este equipo.

`index.html` reúne la portada, los servicios y el contacto. `proyectos.html` contiene el catálogo. `styles.css` define el diseño adaptable. `binary-background.js` dibuja el fondo. `binary-reveal.js` escribe bits al entrar el texto en pantalla y los descifra. El texto sigue legible mientras permanece a la vista. `app.js` controla la navegación y las pestañas de servicios. `shader-preview.js` dibuja la muestra interactiva del polígono con WebGL.

La sección de contacto permite abrir la app de correo con el asunto y el destinatario del encargo ya rellenados, o copiar la dirección. Para habilitar el formulario de envío directo, pon el identificador público de un formulario verificado de [Formspree](https://help.formspree.io/articles/building-your-form/building-an-html-form/) en `contactFormId` en `contact.js` y configura el correo de destino en Formspree. Cuando el identificador está vacío, se muestran las opciones de correo directo. El pie enlaza el [aviso legal](aviso-legal.html) y la [política de privacidad](privacidad.html).

La [imagen para compartir](assets/social-preview.png) mide 1200 × 630 píxeles y usa la URL pública en los metadatos de la página.

## Créditos

La traducción inicial de la web al euskera y al inglés y parte del código del sitio se prepararon con asistencia de IA. Mikel revisó los textos y aportó correcciones. Las fichas del portfolio describen su participación en cada proyecto y enlazan a las muestras públicas disponibles.

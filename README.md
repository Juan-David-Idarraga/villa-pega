# Villa Pega

Un pueblo en 3D que se recorre con tu propio personaje. Diecisiete robots viven en casitas con techo propio y hacen tareas de verdad. Todo ocurre en el navegador: las fotos, los documentos y las finanzas no se suben a ningún servidor.

| Barrio | Robots |
| --- | --- |
| **Creativo** | **Pixel** quita fondos y entrega PNG · **Telón** pone fondos, escenas y formatos · **Lupa** lee texto de fotos y PDF |
| **Trabajo** | **Tasa** calcula cuánto cobrar · **Migas** divide un proyecto en tareas y horas · **Chispa** propone proyectos y mejoras · **Pancha** encuentra negocios de una zona, sugiere qué ofrecerles y prepara un mensaje para cada uno |
| **Carrera** | **Birrete** escribe el currículum a partir de cada oferta · **Miss Byte** entrevista en inglés por voz, transcribe y corrige · **Rama** cuida los repositorios de GitHub · **Catalejo** reúne ofertas de tecnología y las ordena según el perfil |
| **Vida diaria** | **Tilín** lleva la pizarra · **Chaucha** ordena gastos y ahorro · **Gotera** vigila suscripciones · **Cuota** proyecta la tarjeta de crédito |
| **Isla de Visitas** | **Timbal** recibe a los clientes · **Pudú** guía por los proyectos |

En la plaza están el tablón del día, la pizarra, el café, la chiva que lleva a cada barrio y Wilson, el gato bicolor que manda aquí. Desde el muelle sale un barco al Islote del Teléfono.

Se camina con WASD, las flechas, un clic en el suelo o la palanca en teléfonos. Con E se habla con quien esté más cerca.

## Pasaportes

Quien visita llega a la isla. Para cruzar el puente pide un pasaporte, y el dueño lo aprueba con un enlace firmado (ECDSA P-256).

1. En la Aduana, crea tu llave y guarda una copia privada.
2. Pega la parte pública en `llavePublica`, dentro de `js/config.js`.
3. Cuando llegue una solicitud, pégala en la Aduana, elige la vigencia y envía el enlace.

Es una puerta de cortesía: controla quién usa el pueblo, pero no protege secretos, porque el código del sitio es público. En el repositorio solo hay información profesional que ya es pública.

## Cómo abrirlo

No necesita compilación, solo un servidor de archivos:

```bash
npx serve .
```

## Cómo está hecho

- **Three.js** para el mapa y los robots, modelados con código, sin archivos 3D.
- **ONNX Runtime Web** con el modelo **U²-Netp** para separar el fondo, más un filtro guiado para afinar bordes.
- **Tesseract.js** para leer imágenes y **PDF.js** para abrir PDF.
- **jsPDF** para el currículum en PDF; el Word se arma con código propio.
- **Web Audio** para la música y los sonidos.
- JavaScript con módulos nativos, sin framework.

```
js/mundo.js      mapa, cámara, luz y rutinas
js/casas.js      planta, techo y adorno de cada casita
js/robots.js     cuerpo, cara y animación de cada robot
js/gato.js       Wilson
js/frases.js     dichos de Chile y Colombia
js/app.js        paneles, objetos, aduana y conversaciones
js/config.js     contacto y llave pública
js/pasaporte.js  firma y revisión de pasaportes
js/oficios/      la herramienta de cada robot
js/datos.js      memoria local y respaldo
```

## Privacidad

Algunas funciones consultan servicios externos, y solo cuando las usas:

- Miss Byte: el dictado del navegador y la revisión completa con [LanguageTool](https://languagetool.org).
- Catalejo: avisos públicos de [Get on Board](https://www.getonbrd.com), [Jobicy](https://jobicy.com), [Remotive](https://remotive.com) y [We Work Remotely](https://weworkremotely.com). Cada oferta enlaza al aviso original.
- Pancha: datos de [OpenStreetMap](https://www.openstreetmap.org/copyright), leídos con Overpass. Solo se envía la zona. No junta correos ni teléfonos, y no manda mensajes: cada uno lo revisa y lo envía la persona, con un tope de ocho al día.

Los datos quedan en `localStorage`. La clave opcional de GitHub se mantiene solo en memoria y se borra al cerrar la pestaña.

## Licencias de terceros

Three.js, ONNX Runtime y jsPDF (MIT); Tesseract.js, sus datos de idioma, PDF.js y U²-Net (Apache 2.0).

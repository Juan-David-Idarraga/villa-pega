# Villa Pega

Un pueblo-oficina en 3D que se recorre con tu propio personaje. Catorce robots hacen tareas de verdad y todo ocurre en el navegador: las fotos, los documentos y las finanzas no se suben a ningún servidor.

| Barrio | Robots |
| --- | --- |
| **Creativo** | **Pixel** quita fondos y entrega PNG · **Telón** pone fondos, escenas y formatos · **Lupa** lee texto de fotos y PDF |
| **Trabajo** | **Tasa** calcula cuánto cobrar · **Migas** divide un proyecto en tareas y horas · **Tilín** lleva la pizarra |
| **Carrera** | **Birrete** adapta el currículum a cada oferta, en formato Harvard · **Miss Byte** practica entrevistas en inglés · **Rama** cuida los repositorios de GitHub |
| **Vida diaria** | **Chaucha** ordena gastos y ahorro · **Gotera** vigila suscripciones · **Cuota** proyecta la tarjeta de crédito |
| **Isla de Visitas** | **Timbal** recibe a los clientes · **Pudú** guía por los proyectos |

Se camina con WASD, las flechas, un clic en el suelo o la palanca en teléfonos. Con E se habla con el vecino más cercano.

## Pasaportes

Quien visita llega a la isla. Para cruzar el puente pide un pasaporte, y el dueño lo aprueba con un enlace firmado (ECDSA P-256).

1. En la Aduana, crea tu llave y guarda una copia privada.
2. Pega la parte pública en `llavePublica`, dentro de `js/config.js`.
3. Cuando llegue una solicitud, pégala en la Aduana, elige la vigencia y envía el enlace.

Es una puerta de cortesía: controla quién usa el pueblo, pero no protege secretos, porque el código del sitio es público. No hay datos personales del dueño en el repositorio.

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
js/robots.js     cuerpo, cara y animación de cada robot
js/app.js        paneles, objetos, aduana y conversaciones
js/config.js     contacto y llave pública
js/pasaporte.js  firma y revisión de pasaportes
js/oficios/      la herramienta de cada robot
js/datos.js      memoria local y respaldo
```

## Privacidad

Los datos quedan en `localStorage`. La clave opcional de GitHub se mantiene solo en memoria y se borra al cerrar la pestaña.

## Licencias de terceros

Three.js, ONNX Runtime y jsPDF (MIT); Tesseract.js, sus datos de idioma, PDF.js y U²-Net (Apache 2.0).

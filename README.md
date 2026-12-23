# Villa Pega

Un pueblo-oficina en 3D donde seis robots hacen tareas de verdad. Todo ocurre en el navegador: las fotos, los documentos y las finanzas no se suben a ningún servidor.

| Robot | Oficina | Qué hace |
| --- | --- | --- |
| **Pixel** | Estudio de foto | Quita el fondo y entrega PNG transparente, o deja el producto centrado sobre blanco o negro. Incluye pincel de retoque y varias fotos a la vez. |
| **Lupa** | Digitación | Lee texto impreso en español desde fotos, escaneos y PDF. Destaca montos, fechas, RUT, correos y teléfonos. |
| **Chaucha** | Finanzas | Ordena ingresos, gastos y metas, y propone tres ritmos de ahorro con fecha de llegada. |
| **Tasa** | Cotizaciones | Calcula cuánto cobrar por un proyecto (horas, dudas, plazo, comisión, retención de boleta) y redacta el mensaje. |
| **Rama** | Huerto de proyectos | Revisa tus repositorios de GitHub: cada uno es una planta que florece o se seca, y te dice por dónde seguir. |
| **Tilín** | Secretaría | Lleva la pizarra de tareas y te acompaña en bloques de 25 minutos. |

También se puede jugar con la pizarra, el café, la radio, la fuente, la alcancía, la campanilla y el buzón. El pueblo sigue la hora real: de noche se encienden las luces.

## Cómo abrirlo

No necesita compilación, solo un servidor de archivos:

```bash
npx serve .
```

## Cómo está hecho

- **Three.js** para el mapa y los robots, modelados con código, sin archivos 3D.
- **ONNX Runtime Web** con el modelo **U²-Netp** para separar el fondo, más un filtro guiado para afinar bordes.
- **Tesseract.js** para leer imágenes y **PDF.js** para abrir PDF.
- **Web Audio** para la música y los sonidos.
- JavaScript con módulos nativos, sin framework.

```
js/mundo.js      mapa, cámara, luz y rutinas
js/robots.js     cuerpo, cara y animación de cada robot
js/app.js        paneles, objetos y conversaciones
js/oficios/      la herramienta de cada robot
js/datos.js      memoria local y respaldo
```

## Privacidad

Los datos quedan en `localStorage`. La clave opcional de GitHub se mantiene solo en memoria y se borra al cerrar la pestaña.

## Licencias de terceros

Three.js y ONNX Runtime (MIT); Tesseract.js, sus datos de idioma, PDF.js y U²-Net (Apache 2.0).

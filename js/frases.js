// Dichos de Chile y de Colombia, para que el pueblo suene a casa.
const h = () => new Date().getHours();
const SIEMPRE = [
  '¡Qué rica una marraqueta con mantequilla!', '¡Al tiro lo hago!', 'Hágale, pues.', '¿Un tintico?', '¡Qué bacano quedó el pueblo!', 'Con una arepita se piensa mejor.', '¿Cachái o te lo explico de nuevo?', 'De una, parce.', 'Pucha, se me enfrió el té.', 'Eso está más enredado que un kilo de estopa.', 'Filete, quedó filete.', 'Todo bien, todo bonito.', 'Dame un ratito y vuelvo al tiro.', 'Ya po, avancemos un poquito.', '¿Quihubo? ¿Qué más pues?', 'Una sopaipilla con pebre y quedo como nuevo.', 'Hoy provoca un pandebono calentito.', 'No hay apuro, pero tampoco pausa.', '¡Qué chévere verte por aquí!', 'Me tinca que hoy sale algo bueno.', 'A darle, que es mole… digo, que es cazuela.', 'El que tiene tienda, que la atienda.', 'Paso a paso se llega a Monserrate.', 'Más feliz que perro con dos colas.', '¿Y si pedimos empanadas? Las dos: la chilena y la colombiana.', 'Hay que echarle pa’ delante.', 'Estoy que me tomo un mote con huesillo.', 'Suave, que vamos bien.', 'Eso es pan comido. ¿Hay pan?', 'Un aguapanelita y se arregla el mundo.',
];
const MANANA = ['Buenos días. ¿Desayuno: arepa o marraqueta?', '¡Arriba, que el día está lindo!', 'Un cafecito colombiano y partimos.', 'Pan con palta y a la pega.', '¿Dormiste bien? Se te nota la buena cara.'];
const TARDE = ['¿Tomemos once?', 'Con este sol provoca un raspao.', 'Después de almuerzo cuesta, pero se puede.', '¿Hacemos una pausita? Cinco minutos.', 'A esta hora un cafecito cae de lujo.'];
const NOCHE = ['Ya es tarde, mijo. ¿Descansamos?', 'Mañana será otro día, y mejor.', 'Qué linda se ve la plaza de noche.', 'Guarda tus cambios y a dormir.', 'Un tecito y a la cama.'];
const CAFE = [['Este café sabe a finca.', 'A finca y a buena compañía.'], ['¿Con azúcar?', '¿Azúcar? Eso es café, no postre.'], ['¿Pan de bono o marraqueta?', 'No me hagas elegir.'], ['¿Supiste lo del jefe?', '¿Que nos puso techo nuevo? ¡Una belleza!'], ['¿Cómo va la pega?', 'Ahí, dándole. ¿Y tú?'], ['Este tinto está de campeonato.', 'Y eso que lo hizo una máquina.']];
const GATO = ['Miau.', 'Prrr…', '¿Miau?', 'Mrrp.', '*te mira con autoridad*', '*se estira larguísimo*'];
let ultima = '';
const saca = (l) => { let x; do x = l[Math.floor(Math.random() * l.length)]; while (x === ultima && l.length > 1); ultima = x; return x; };
export const dicho = () => { const n = h(); return Math.random() < 0.3 ? saca(n < 12 && n > 4 ? MANANA : n < 20 && n >= 12 ? TARDE : NOCHE) : saca(SIEMPRE); };
export const deCafe = () => saca(CAFE);
export const maullido = () => saca(GATO);

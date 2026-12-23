// Los seis vecinos de Villa Pega: cuerpo, cara y manera de moverse.
import * as THREE from 'three';
import { Lote, caja, cil, esf, cono, aro, media, textura } from './formas.js';

export const EQUIPO = {
  pixel: { nombre: 'Pixel', oficio: 'Estudio de foto', color: '#f27d68', hondo: '#b8432f', tenue: '#ffe3dc', saluda: ['¿Le quitamos el fondo a algo?', 'Pásame la foto, yo la dejo linda.', 'Hoy hay buena luz.'] },
  rama: { nombre: 'Rama', oficio: 'Huerto de proyectos', color: '#6fae52', hondo: '#3d7327', tenue: '#e4f3d8', saluda: ['¿Vamos a ver cómo crecen tus proyectos?', 'Un repo sin riego se marchita.', 'Aquí todo brota de a poco.'] },
  lupa: { nombre: 'Lupa', oficio: 'Digitación', color: '#9a86d6', hondo: '#5f49a3', tenue: '#ebe5fb', saluda: ['Si tiene letras, lo leo.', '¿Boleta, apunte o libro?', '¿Has visto mis lentes? Ah, los tengo puestos.'] },
  chaucha: { nombre: 'Chaucha', oficio: 'Finanzas', color: '#eab03d', hondo: '#8f6208', tenue: '#fff0cc', saluda: ['Moneda a moneda se llena la alcancía.', '¿Ordenamos las cuentas?', 'Hoy no gasto… casi nada.'] },
  chispa: { nombre: 'Chispa', oficio: 'Ideas nuevas', color: '#a3c43a', hondo: '#5a7012', tenue: '#f0f6d6', saluda: ['¡Se me prendió la ampolleta!', '¿Inventamos algo nuevo o mejoramos lo que tienes?', 'Tengo una idea… bueno, tengo varias.'] },
  telon: { nombre: 'Telón', oficio: 'Fondos y escenarios', color: '#e06a9f', hondo: '#a33468', tenue: '#fde2ee', saluda: ['¡Se abre el telón! ¿Qué escena ponemos?', 'Un buen fondo cambia todo.', 'Playa, estudio o confeti. Tú mandas.'] },
  gotera: { nombre: 'Gotera', oficio: 'Suscripciones', color: '#4aa3df', hondo: '#1f6596', tenue: '#def0fb', saluda: ['Gota a gota se va la plata.', '¿Buscamos cobros que ya no usas?', 'Siempre hay una suscripción olvidada.'] },
  cuota: { nombre: 'Cuota', oficio: 'Tarjeta de crédito', color: '#3fa66b', hondo: '#1f6b41', tenue: '#dcf3e5', saluda: ['Te digo cuándo se paga cada compra.', 'Las cuotas son fáciles de firmar.', 'Paga el total y seremos amigos.'] },
  migas: { nombre: 'Migas', oficio: 'Desarme de proyectos', color: '#ef8f3c', hondo: '#a3540e', tenue: '#ffe9d3', saluda: ['Lo grande se hace en pedacitos.', '¿Qué proyecto desarmamos?', 'Dame un proyecto y te doy las horas.'] },
  birrete: { nombre: 'Birrete', oficio: 'Currículum Harvard', color: '#b04a58', hondo: '#7a2733', tenue: '#f8e1e4', saluda: ['Pégame la oferta y ajusto tu currículum.', 'Una página, bien contada.', 'Aquí se destaca, pero no se inventa.'] },
  byte: { nombre: 'Miss Byte', oficio: 'Entrevistas en inglés', color: '#5a6fd8', hondo: '#34439c', tenue: '#e2e6fc', saluda: ['Hello! Ready for your interview?', 'Speak slowly, think clearly.', 'Let’s practice. Yo te corrijo en español.'] },
  timbal: { nombre: 'Timbal', oficio: 'Recepción', color: '#d95d4b', hondo: '#96301f', tenue: '#fde4df', saluda: ['¡Bienvenido a Villa Pega!', '¿Traes un proyecto en la maleta?', 'Deja que yo anote. Tú cuéntame.'] },
  pudu: { nombre: 'Pudú', oficio: 'Guía del pueblo', color: '#8a9a4b', hondo: '#55632a', tenue: '#eef2d8', saluda: ['¿Te llevo a ver los proyectos?', 'Soy chico, pero conozco todos los senderos.', 'Sígueme, o piérdete un rato. Las dos sirven.'] },
  tasa: { nombre: 'Tasa', oficio: 'Cotizaciones', color: '#42a5a8', hondo: '#1c6d70', tenue: '#d8f1f0', saluda: ['Tu tiempo vale. ¿Sacamos la cuenta?', 'Nunca regales la última hora.', 'Primero el alcance, después el precio.'] },
  pancha: { nombre: 'Pancha', oficio: 'Clientes de barrio', color: '#b565b0', hondo: '#76306f', tenue: '#f7e3f5', saluda: ['¡Caserito! ¿A quién visitamos hoy?', 'Yo conozco a todo el barrio.', 'Primero se saluda, después se vende.'] },
  catalejo: { nombre: 'Catalejo', oficio: 'Ofertas de trabajo', color: '#4b6fa8', hondo: '#274069', tenue: '#e0e9f6', saluda: ['¡Pega a la vista!', 'Déjame mirar el horizonte.', 'El que madruga, postula primero.'] },
  tilin: { nombre: 'Tilín', oficio: 'Secretaría', color: '#5b93dc', hondo: '#2a5c9f', tenue: '#dfebfc', saluda: ['Tengo la pizarra al día.', '¡Tilín! ¿Qué hacemos hoy?', 'De a una cosa, siempre de a una.'] },
};

// La cara es un lienzo: parpadea, sonríe y se concentra.
function cara(fondo, tinta, lente) {
  const est = { animo: 'normal', cerrado: false };
  const dibujar = (x, w, h) => {
    x.fillStyle = fondo; x.fillRect(0, 0, w, h); x.fillStyle = x.strokeStyle = tinta; x.lineCap = 'round'; x.lineWidth = 9; const y = h * 0.44, d = w * 0.2;
    if (lente) return;
    for (const s of [-1, 1]) {
      const cx = w / 2 + s * d;
      if (est.animo === 'feliz') { x.beginPath(); x.arc(cx, y + 8, 14, Math.PI * 1.1, Math.PI * 1.9); x.stroke(); }
      else if (est.cerrado || est.animo === 'sueno') { x.beginPath(); x.moveTo(cx - 12, y); x.lineTo(cx + 12, y); x.stroke(); }
      else { const alto = est.animo === 'trabajo' ? 13 : 19; x.beginPath(); x.ellipse(cx, y, 12, alto, 0, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(cx + 4, y - alto * 0.4, 4.5, 0, 7); x.fill(); x.fillStyle = tinta; }
    }
    x.globalAlpha = 0.35; x.fillStyle = '#ff6f6f'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(w / 2 + s * w * 0.33, h * 0.63, 12, 8, 0, 0, 7); x.fill(); } x.globalAlpha = 1;
    x.lineWidth = 7; x.beginPath(); if (est.animo === 'trabajo') { x.moveTo(w / 2 - 8, h * 0.68); x.lineTo(w / 2 + 8, h * 0.68); } else if (est.animo === 'feliz') { x.fillStyle = tinta; x.arc(w / 2, h * 0.6, 14, 0, Math.PI); x.fill(); } else x.arc(w / 2, h * 0.58, 12, Math.PI * 0.15, Math.PI * 0.85); x.stroke();
  };
  const t = textura(192, 128, dibujar); return { t, poner(c) { Object.assign(est, c); t.redibujar(); }, est };
}
const pantalla = (c, w, h, curva = 0.16) => { const g = new THREE.PlaneGeometry(w, h, 12, 8), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i) / (w / 2), y = a.getY(i) / (h / 2); a.setZ(i, -curva * (x * x + y * y * 0.6)); } g.computeVertexNormals(); return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: c.t, roughness: 0.45, transparent: true })); };

// Ropa disponible para quien recorre el pueblo.
const oscuro = (h) => '#' + new THREE.Color(h).multiplyScalar(0.45).getHexString();
export const ROPERO = { color: ['#e4604e', '#42a5a8', '#5b93dc', '#eab03d', '#9a86d6', '#6fae52'], piel: ['#ffe2c9', '#f3c69f', '#d99c6c', '#a86b42', '#70452b'], pelo: ['#3b2a22', '#7a4a2b', '#c98a3c', '#1f1c22', '#b5483a', '#d9d2c9'], gorro: [['vueltiao', 'Vueltiao'], ['chupalla', 'Chupalla'], ['lana', 'Gorro de lana'], ['jockey', 'Jockey'], ['ninguno', 'Sin gorro']], prenda: [['poncho', 'Poncho'], ['ruana', 'Ruana'], ['camiseta', 'Camiseta tricolor'], ['huaso', 'Traje de huaso']], accesorio: [['mochila', 'Mochila'], ['carriel', 'Carriel'], ['wayuu', 'Mochila wayúu'], ['ninguno', 'Nada']] };
export const vestir = (v = {}) => { const c = v.color ?? ROPERO.color[0]; return { nombre: v.nombre || 'Tú', color: c, hondo: oscuro(c), piel: v.piel ?? ROPERO.piel[1], pelo: v.pelo ?? ROPERO.pelo[0], gorro: v.gorro ?? 'vueltiao', prenda: v.prenda ?? 'poncho', accesorio: v.accesorio ?? 'mochila', largo: !!v.largo }; };

// Cada constructor devuelve { cuerpo, cabeza, brazos, piernas } listos para animar.
const MODELOS = {
  pixel(c) { // cabeza de cámara con boina
    const cu = new Lote().pon(caja(0.72, 0.66, 0.54, 0.2), c.color, [0, 0.66, 0]).pon(caja(0.42, 0.3, 0.06, 0.05), '#fff4ea', [0, 0.62, 0.27]).pon(aro(0.3, 0.05), '#5a3a34', [0, 0.95, 0.02], [Math.PI / 2, 0, 0]);
    const ca = new Lote().pon(caja(1.02, 0.76, 0.66, 0.18), '#fff4ea', [0, 0.38, 0]).pon(caja(1.04, 0.2, 0.68, 0.09), c.color, [0, 0.16, 0]).pon(cil(0.29, 0.31, 0.2, 28), '#4a3b3b', [0, 0.42, 0.38], [Math.PI / 2, 0, 0]).pon(cil(0.22, 0.22, 0.06, 28), '#22303f', [0, 0.42, 0.48], [Math.PI / 2, 0, 0]).pon(esf(0.07), '#bfe9ff', [0.08, 0.5, 0.5]).pon(esf(0.035), '#ffffff', [-0.07, 0.36, 0.51])
      .pon(caja(0.2, 0.12, 0.1, 0.04), '#ffe08a', [-0.36, 0.64, 0.32]).pon(cil(0.06, 0.06, 0.08), '#e04f3a', [0.36, 0.79, 0.05]).pon(esf(0.42), c.hondo, [-0.08, 0.8, -0.02], [0, 0, 0.14], [1, 0.34, 0.95]).pon(cil(0.03, 0.03, 0.1), c.hondo, [-0.1, 0.96, 0]);
    return { cu, ca, alto: 0.98, lente: true };
  },
  rama(c) { // macetero con hojas
    const cu = new Lote().pon(cil(0.46, 0.34, 0.66, 24), '#d98a57', [0, 0.62, 0]).pon(cil(0.51, 0.51, 0.14, 24), '#e79c68', [0, 0.95, 0]).pon(caja(0.36, 0.26, 0.06, 0.06), '#f4d9b4', [0, 0.62, 0.4]).pon(esf(0.07), c.color, [0, 0.62, 0.44], [0, 0, 0], [1, 1.4, 0.4]);
    const ca = new Lote().pon(esf(0.5, 24), '#8fca6b', [0, 0.42, 0], [0, 0, 0], [1, 0.92, 0.94]).pon(cil(0.035, 0.05, 0.3), c.hondo, [0, 0.96, 0]);
    for (const [r, x] of [[0.9, 0.2], [-0.9, -0.2]]) ca.pon(esf(0.22), c.color, [x, 1.13, 0], [0, 0, r], [0.55, 1.15, 0.28]);
    ca.pon(esf(0.1), '#ffd1dc', [-0.38, 0.72, 0.2]).pon(esf(0.045), '#ffc83d', [-0.41, 0.74, 0.28]); return { cu, ca, alto: 1.0, fondo: '#fbf7dd', cara: [0.62, 0.42, 0.44, 0.47] };
  },
  lupa(c) { // alta, con lentes enormes y pila de libros
    const cu = new Lote().pon(cil(0.27, 0.42, 0.86, 24), c.color, [0, 0.72, 0]).pon(cil(0.3, 0.3, 0.1, 24), '#fff4ea', [0, 1.13, 0]).pon(caja(0.46, 0.13, 0.32, 0.04), '#e77c6b', [0, 0.62, -0.42]).pon(caja(0.42, 0.13, 0.3, 0.04), '#f2c14e', [0.02, 0.76, -0.42]).pon(caja(0.45, 0.13, 0.31, 0.04), '#5aa9a3', [-0.01, 0.9, -0.42]);
    const ca = new Lote().pon(caja(0.86, 0.74, 0.68, 0.3), '#f3edff', [0, 0.37, 0]).pon(caja(0.88, 0.22, 0.7, 0.1), c.color, [0, 0.68, -0.01]).pon(esf(0.17), c.hondo, [0, 0.86, -0.12]);
    for (const x of [-0.21, 0.21]) ca.pon(aro(0.19, 0.038), '#4a3b6b', [x, 0.41, 0.41]); ca.pon(caja(0.08, 0.04, 0.04, 0.02), '#4a3b6b', [0, 0.43, 0.42]); return { cu, ca, alto: 1.16, fondo: '#f3edff', cara: [0.72, 0.5, 0.38, 0.36] };
  },
  chaucha(c) { // monedero con broche
    const cu = new Lote().pon(esf(0.52, 26), c.color, [0, 0.72, 0], [0, 0, 0], [1.08, 0.92, 0.86]).pon(caja(0.34, 0.05, 0.06, 0.02), '#6b4a10', [0, 0.92, 0.38], [-0.35, 0, 0]).pon(cil(0.15, 0.15, 0.05), '#fff0b8', [0, 0.62, 0.45], [Math.PI / 2, 0, 0]).pon(caja(0.035, 0.16, 0.03, 0.01), c.hondo, [0, 0.62, 0.48]);
    const ca = new Lote().pon(esf(0.52, 26), '#f6cf6f', [0, 0.36, 0], [0, 0, 0], [1.02, 0.8, 0.88]).pon(aro(0.5, 0.05, Math.PI), '#b8842a', [0, 0.45, 0]).pon(esf(0.11), '#fff0b8', [-0.1, 1.02, 0]).pon(esf(0.11), '#fff0b8', [0.1, 1.02, 0]); return { cu, ca, alto: 1.05, fondo: '#fff3d0', cara: [0.66, 0.42, 0.42, 0.425, 0.13] };
  },
  chispa(c) { // ampolleta con delantal de inventora
    const cu = new Lote().pon(caja(0.7, 0.7, 0.5, 0.18), c.color, [0, 0.68, 0]).pon(caja(0.44, 0.34, 0.06, 0.05), '#fffaf0', [0, 0.6, 0.25]).pon(cil(0.035, 0.035, 0.3, 8), '#e4604e', [-0.1, 0.78, 0.29]).pon(cil(0.035, 0.035, 0.26, 8), '#5b93dc', [0.02, 0.77, 0.29]).pon(cil(0.24, 0.3, 0.16, 18), '#8d9aa5', [0, 1.02, 0]);
    const ca = new Lote().pon(esf(0.5, 26), '#ffe88f', [0, 0.46, 0], [0, 0, 0], [1.02, 0.98, 0.96]).pon(cil(0.27, 0.3, 0.14, 20), '#6f7b86', [0, 0.03, 0]).pon(aro(0.29, 0.03), '#a7b2bb', [0, 0.05, 0], [Math.PI / 2, 0, 0]).pon(esf(0.09, 10), '#fffef2', [-0.24, 0.76, 0.3]); for (let i = 0; i < 5; i++) { const a = 0.5 + i * 0.535; ca.pon(caja(0.2, 0.06, 0.06, 0.03), '#ffb52e', [Math.cos(a) * 0.72, 0.5 + Math.sin(a) * 0.72, 0], [0, 0, a]); } return { cu, ca, alto: 1.06, fondo: '#fff3bd', cara: [0.64, 0.42, 0.44, 0.45, 0.13] };
  },
  pancha(c) { // casera de feria con pañuelo, delantal y canasto
    const cu = new Lote().pon(esf(0.47, 24), c.color, [0, 0.66, 0], [0, 0, 0], [1.02, 0.98, 0.9]).pon(caja(0.52, 0.46, 0.08, 0.06), '#fffaf0', [0, 0.6, 0.38], [-0.08, 0, 0]).pon(caja(0.3, 0.16, 0.05, 0.03), '#ffd7f2', [0, 0.52, 0.44]).pon(aro(0.27, 0.05), '#fffaf0', [0, 0.99, 0.02], [Math.PI / 2, 0, 0]);
    cu.pon(cil(0.25, 0.18, 0.2, 14), '#c98f52', [0.62, 0.5, 0.16]).pon(aro(0.21, 0.022, Math.PI), '#a9703a', [0.62, 0.6, 0.16]); [['#e4604e', 0.54, 0.1], ['#ffb84d', 0.7, 0.12], ['#8ccc6d', 0.61, 0.27]].forEach(([k, x, z]) => cu.pon(esf(0.095, 10), k, [x, 0.62, z]));
    const ca = new Lote().pon(esf(0.47, 26), '#ffe6d3', [0, 0.38, 0], [0, 0, 0], [1.04, 0.92, 0.94]).pon(esf(0.5, 26), c.color, [0, 0.5, -0.09], [-0.22, 0, 0], [1.03, 0.86, 0.94]).pon(esf(0.13, 12), c.hondo, [0, 0.2, -0.5]).pon(cono(0.13, 0.26, 8), c.hondo, [-0.11, 0.06, -0.52], [Math.PI, 0, 0.4]).pon(cono(0.13, 0.26, 8), c.hondo, [0.11, 0.06, -0.52], [Math.PI, 0, -0.4]);
    for (const [x, y, z] of [[-0.24, 0.83, 0.16], [0.02, 0.92, 0.06], [0.27, 0.82, 0.14], [-0.4, 0.66, -0.02], [0.41, 0.64, -0.04]]) ca.pon(esf(0.045, 8), '#fffaf0', [x, y, z]); for (const s of [-1, 1]) ca.pon(aro(0.06, 0.02), '#ffd766', [s * 0.48, 0.2, 0.08], [0, 0.4 * s, 0]); return { cu, ca, alto: 1.03, fondo: '#fff3e8', cara: [0.62, 0.4, 0.33, 0.43, 0.13] };
  },
  catalejo(c) { // vigía de faro con gorra y catalejo de bronce
    const cu = new Lote().pon(caja(0.7, 0.76, 0.5, 0.18), c.hondo, [0, 0.7, 0]).pon(caja(0.26, 0.4, 0.05, 0.03), '#fffaf0', [0, 0.86, 0.24]).pon(caja(0.26, 0.07, 0.06, 0.02), '#5b93dc', [0, 0.82, 0.245]).pon(caja(0.26, 0.07, 0.06, 0.02), '#5b93dc', [0, 0.96, 0.245]); for (const x of [-0.2, 0.2]) for (let i = 0; i < 3; i++) cu.pon(esf(0.04, 8), '#ffd766', [x, 0.5 + i * 0.15, 0.255]);
    cu.pon(cil(0.075, 0.075, 0.3, 14), '#c98d16', [0.5, 0.66, 0.24], [0.9, 0, -0.35]).pon(cil(0.1, 0.1, 0.22, 14), '#f2b92f', [0.57, 0.8, 0.43], [0.9, 0, -0.35]).pon(cil(0.12, 0.12, 0.05, 14), '#c98d16', [0.61, 0.87, 0.52], [0.9, 0, -0.35]);
    const ca = new Lote().pon(caja(0.88, 0.76, 0.7, 0.3), '#e6eef8', [0, 0.38, 0]).pon(cil(0.47, 0.42, 0.16, 26), '#fffaf0', [0, 0.86, -0.02], [-0.06, 0, 0]).pon(cil(0.4, 0.4, 0.14, 26), c.hondo, [0, 0.74, 0]).pon(caja(0.6, 0.045, 0.3, 0.02), '#26232a', [0, 0.69, 0.4], [0.2, 0, 0]).pon(aro(0.075, 0.022), '#ffd766', [0, 0.76, 0.41]).pon(esf(0.05, 8), '#ffd766', [0, 0.76, 0.42]).pon(esf(0.07, 8), '#fffaf0', [-0.26, 0.24, 0.35], [0, 0, 0], [1.4, 0.7, 0.4]).pon(esf(0.07, 8), '#fffaf0', [0.26, 0.24, 0.35], [0, 0, 0], [1.4, 0.7, 0.4]); return { cu, ca, alto: 1.08, fondo: '#f2f7fd', cara: [0.66, 0.44, 0.35, 0.36, 0.05] };
  },
  telon(c) { // rodillo de pintura con delantal manchado
    const cu = new Lote().pon(caja(0.74, 0.74, 0.5, 0.18), '#fff4ea', [0, 0.68, 0]).pon(caja(0.6, 0.52, 0.06, 0.05), c.color, [0, 0.62, 0.25]);
    [['#ffd34e', -0.16, 0.7], ['#5b93dc', 0.12, 0.54], ['#6fae52', 0.18, 0.76]].forEach(([k, x, y]) => cu.pon(esf(0.07, 10), k, [x, y, 0.28], [0, 0, 0], [1, 1, 0.4]));
    const ca = new Lote().pon(cil(0.38, 0.38, 1.0, 26), '#fde2ee', [0, 0.4, 0], [0, 0, Math.PI / 2]).pon(cil(0.4, 0.4, 0.2, 26), c.color, [-0.46, 0.4, 0], [0, 0, Math.PI / 2]).pon(cil(0.4, 0.4, 0.2, 26), c.color, [0.46, 0.4, 0], [0, 0, Math.PI / 2]).pon(cil(0.035, 0.035, 0.3), '#8f6242', [0.2, 0.88, 0], [0, 0, -0.3]).pon(cono(0.08, 0.2, 10), '#ffd34e', [0.27, 1.1, 0], [0, 0, -0.3]); return { cu, ca, alto: 1.06, fondo: '#fff3f8', cara: [0.62, 0.42, 0.41, 0.36, 0.08] };
  },
  gotera(c) { // gota con paraguas
    const cu = new Lote().pon(esf(0.46, 24), c.color, [0, 0.66, 0], [0, 0, 0], [1, 0.95, 0.88]).pon(caja(0.42, 0.2, 0.06, 0.04), '#ffe08a', [0, 0.62, 0.38]).pon(caja(0.5, 0.08, 0.4, 0.04), '#ffe08a', [0, 0.94, 0.06]);
    const ca = new Lote().pon(esf(0.47, 26), '#cfeafb', [0, 0.38, 0], [0, 0, 0], [1.02, 0.92, 0.94]).pon(cono(0.24, 0.42, 20), '#cfeafb', [0, 0.9, 0]).pon(cil(0.022, 0.022, 0.5), '#6d5a4e', [0, 1.15, 0]); for (let i = 0; i < 8; i++) ca.pon(cono(0.6, 0.26, 8), i % 2 ? '#fffaf0' : '#e4604e', [0, 1.36, 0], [0, i * 0.785, 0], [1, 1 - i * 0.002, 1]); return { cu, ca, alto: 0.98, fondo: '#effaff', cara: [0.62, 0.42, 0.4, 0.43, 0.13] };
  },
  cuota(c) { // tarjeta con chip y visera
    const cu = new Lote().pon(caja(0.7, 0.72, 0.48, 0.14), c.hondo, [0, 0.68, 0]).pon(caja(0.44, 0.5, 0.05, 0.02), '#fffaf0', [0, 0.66, 0.25]); for (let i = 0; i < 4; i++) cu.pon(caja(0.3 - (i % 2) * 0.08, 0.035, 0.03, 0.01), '#a9b7ae', [0, 0.82 - i * 0.1, 0.28]);
    const ca = new Lote().pon(caja(1.16, 0.74, 0.3, 0.12), c.color, [0, 0.4, 0]).pon(caja(1.17, 0.14, 0.31, 0.04), '#23352a', [0, 0.66, 0]).pon(caja(0.17, 0.14, 0.04, 0.03), '#ffd766', [-0.44, 0.2, 0.15]).pon(caja(0.9, 0.06, 0.34, 0.03), '#9ff0bd', [0, 0.84, 0.16], [0.2, 0, 0]); return { cu, ca, alto: 1.05, fondo: '#e9fbef', cara: [0.66, 0.42, 0.37, 0.115, 0.02] };
  },
  migas(c) { // caja armable con casco
    const cu = new Lote().pon(caja(0.76, 0.7, 0.54, 0.08), '#d9a877', [0, 0.66, 0]).pon(caja(0.14, 0.72, 0.56, 0.02), '#f2d9ae', [0, 0.66, 0]).pon(caja(0.78, 0.1, 0.56, 0.03), '#8f6242', [0, 0.44, 0]).pon(caja(0.16, 0.14, 0.06, 0.03), '#ffd766', [0, 0.44, 0.28]);
    const ca = new Lote().pon(caja(0.9, 0.7, 0.66, 0.14), '#ffe3bd', [0, 0.36, 0]).pon(media(0.52), c.color, [0, 0.62, -0.02], [0, 0, 0], [1, 0.78, 0.9]).pon(caja(1.08, 0.08, 0.98, 0.04), c.color, [0, 0.63, 0.06]).pon(caja(0.14, 0.12, 0.88, 0.05), '#fff4ea', [0, 1.0, -0.02], [0, 0, 0]); return { cu, ca, alto: 1.0, fondo: '#fff4e2', cara: [0.68, 0.44, 0.34, 0.345, 0.03] };
  },
  birrete(c) { // profesor con toga y birrete
    const cu = new Lote().pon(cil(0.24, 0.48, 0.84, 24), c.color, [0, 0.66, 0]).pon(caja(0.12, 0.6, 0.06, 0.02), '#ffd766', [-0.1, 0.7, 0.34], [-0.26, 0, 0.05]).pon(caja(0.12, 0.6, 0.06, 0.02), '#ffd766', [0.1, 0.7, 0.34], [-0.26, 0, -0.05]).pon(cil(0.06, 0.06, 0.5, 12), '#fffaf0', [0.5, 0.72, 0.18], [0, 0, 0.9]);
    const ca = new Lote().pon(esf(0.46, 26), '#f8ead9', [0, 0.38, 0], [0, 0, 0], [1.04, 0.92, 0.94]).pon(cil(0.38, 0.42, 0.2, 24), '#3a2a33', [0, 0.72, -0.02]).pon(caja(1.04, 0.07, 1.04, 0.03), '#3a2a33', [0, 0.86, -0.02], [0, Math.PI / 4, 0]).pon(cil(0.014, 0.014, 0.36, 6), '#ffd766', [0.5, 0.7, 0.18]).pon(cono(0.06, 0.16, 8), '#ffd766', [0.5, 0.5, 0.18]).pon(esf(0.05, 8), '#ffd766', [0, 0.92, 0]); return { cu, ca, alto: 1.1, fondo: '#fff8ec', cara: [0.62, 0.4, 0.36, 0.42, 0.13] };
  },
  byte(c) { // periodista con audífonos y micrófono
    const cu = new Lote().pon(caja(0.68, 0.76, 0.48, 0.18), c.color, [0, 0.7, 0]).pon(caja(0.24, 0.34, 0.05, 0.03), '#fffaf0', [0, 0.88, 0.235]).pon(caja(0.1, 0.3, 0.05, 0.02), '#ffb84d', [0, 0.84, 0.265]).pon(caja(0.22, 0.14, 0.04, 0.02), '#ffd766', [0.18, 0.58, 0.25]);
    const ca = new Lote().pon(esf(0.47, 26), '#e6e9ff', [0, 0.4, 0], [0, 0, 0], [1.04, 0.9, 0.94]).pon(aro(0.5, 0.055, Math.PI), '#2c3568', [0, 0.4, 0]).pon(esf(0.15, 14), '#ffb84d', [-0.5, 0.38, 0], [0, 0, 0], [0.6, 1.1, 1]).pon(esf(0.15, 14), '#ffb84d', [0.5, 0.38, 0], [0, 0, 0], [0.6, 1.1, 1]).pon(cil(0.02, 0.02, 0.34, 6), '#2c3568', [-0.4, 0.2, 0.22], [Math.PI / 2.3, 0, 0.6]).pon(esf(0.055, 10), '#2c3568', [-0.28, 0.13, 0.4]); return { cu, ca, alto: 1.06, fondo: '#f6f7ff', cara: [0.64, 0.42, 0.42, 0.43, 0.13] };
  },
  timbal(c) { // botones de hotel con gorro de timbre
    const cu = new Lote().pon(caja(0.68, 0.76, 0.5, 0.16), c.color, [0, 0.7, 0]).pon(caja(0.7, 0.09, 0.52, 0.03), '#ffd766', [0, 0.42, 0]); for (let i = 0; i < 3; i++) for (const x of [-0.13, 0.13]) cu.pon(esf(0.045, 8), '#ffd766', [x, 0.6 + i * 0.15, 0.25]); cu.pon(caja(0.2, 0.07, 0.3, 0.03), '#ffd766', [-0.32, 1.05, 0]).pon(caja(0.2, 0.07, 0.3, 0.03), '#ffd766', [0.32, 1.05, 0]);
    const ca = new Lote().pon(caja(0.88, 0.74, 0.7, 0.3), '#ffeadb', [0, 0.37, 0]).pon(cil(0.3, 0.34, 0.24, 24), c.hondo, [0, 0.82, 0]).pon(cil(0.35, 0.35, 0.06, 24), '#ffd766', [0, 0.72, 0]).pon(media(0.24), '#ffd766', [0, 0.94, 0]).pon(esf(0.05, 8), c.hondo, [0, 1.19, 0]); return { cu, ca, alto: 1.08, fondo: '#fff5ec', cara: [0.66, 0.44, 0.36, 0.36, 0.05] };
  },
  pudu(c) { // ciervo chico del sur de Chile, con pañuelo de guía
    const cu = new Lote().pon(esf(0.44, 24), '#a8683f', [0, 0.64, 0], [0, 0, 0], [0.98, 1, 0.88]).pon(esf(0.3, 20), '#e8c49c', [0, 0.6, 0.17], [0, 0, 0], [0.9, 1.05, 0.8]).pon(aro(0.27, 0.075), c.color, [0, 0.98, 0.03], [Math.PI / 2, 0, 0]).pon(cono(0.16, 0.24, 3), c.color, [0, 0.86, 0.34], [Math.PI - 0.3, 0, 0], [1, 1, 0.3]).pon(caja(0.4, 0.4, 0.2, 0.08), '#6b8f5a', [0, 0.7, -0.42]).pon(cil(0.08, 0.08, 0.5, 12), '#f2c14e', [0, 0.95, -0.42], [0, 0, Math.PI / 2]);
    const ca = new Lote().pon(esf(0.47, 26), '#b8774a', [0, 0.4, 0], [0, 0, 0], [1.02, 0.92, 0.94]).pon(esf(0.12, 14), '#5b3522', [0, 0.27, 0.5], [0, 0, 0], [1.1, 0.75, 0.6]); for (const x of [-1, 1]) ca.pon(esf(0.2, 14), '#a8683f', [x * 0.44, 0.72, -0.05], [0, 0, -x * 0.7], [0.55, 1.2, 0.35]).pon(esf(0.13, 12), '#f0c9ac', [x * 0.43, 0.71, 0.0], [0, 0, -x * 0.7], [0.5, 1.2, 0.3]).pon(cono(0.055, 0.24, 8), '#e9dcc4', [x * 0.15, 0.93, 0.02], [0, 0, -x * 0.12]); return { cu, ca, alto: 1.0, fondo: '#e8c49c', cara: [0.62, 0.34, 0.47, 0.405, 0.14] };
  },
  viajero(c) { // la persona que recorre el pueblo, con ropa de Colombia y de Chile
    const cu = new Lote(), P = c.prenda;
    if (P === 'ruana') { cu.pon(cil(0.2, 0.62, 0.62, 4), c.color, [0, 0.74, 0], [0, Math.PI / 4, 0], [1, 1, 0.86]).pon(cil(0.5, 0.56, 0.06, 4), '#fffaf0', [0, 0.57, 0], [0, Math.PI / 4, 0], [1, 1, 0.86]).pon(cil(0.42, 0.46, 0.05, 4), c.hondo, [0, 0.68, 0], [0, Math.PI / 4, 0], [1, 1, 0.86]).pon(cil(0.35, 0.385, 0.035, 4), '#fffaf0', [0, 0.77, 0], [0, Math.PI / 4, 0], [1, 1, 0.86]).pon(caja(0.07, 0.34, 0.04, 0.01), '#26232a', [0, 0.86, 0.255], [-0.5, 0, 0]).pon(caja(0.5, 0.3, 0.38, 0.1), '#5a6b86', [0, 0.42, 0]); }
    else if (P === 'camiseta') cu.pon(caja(0.6, 0.62, 0.42, 0.16), '#ffcf2e', [0, 0.74, 0]).pon(caja(0.605, 0.11, 0.425, 0.04), '#2f5fb3', [0, 0.63, 0]).pon(caja(0.605, 0.11, 0.425, 0.04), '#d8392f', [0, 0.53, 0]).pon(cil(0.17, 0.19, 0.07, 18), '#2f5fb3', [0, 1.03, 0.01]).pon(caja(0.54, 0.24, 0.38, 0.08), '#3b4a6b', [0, 0.4, 0]);
    else if (P === 'huaso') cu.pon(caja(0.56, 0.6, 0.4, 0.14), '#fffaf0', [0, 0.74, 0]).pon(caja(0.2, 0.56, 0.44, 0.08), '#2c2a30', [-0.22, 0.78, 0]).pon(caja(0.2, 0.56, 0.44, 0.08), '#2c2a30', [0.22, 0.78, 0]).pon(caja(0.6, 0.15, 0.44, 0.05), '#d8392f', [0, 0.53, 0]).pon(caja(0.1, 0.3, 0.05, 0.02), '#d8392f', [0.25, 0.38, 0.2]).pon(caja(0.54, 0.24, 0.38, 0.08), '#4b4a52', [0, 0.38, 0]);
    else cu.pon(cil(0.2, 0.42, 0.62, 24), c.color, [0, 0.72, 0]).pon(cil(0.385, 0.425, 0.08, 24), '#fffaf0', [0, 0.5, 0]).pon(cil(0.32, 0.345, 0.06, 24), '#ffd766', [0, 0.66, 0]);
    if (c.accesorio === 'mochila') cu.pon(caja(0.44, 0.46, 0.24, 0.1), '#8f6242', [0, 0.76, -0.33]).pon(caja(0.3, 0.2, 0.08, 0.04), '#b98455', [0, 0.68, -0.46]).pon(cil(0.09, 0.09, 0.52, 14), c.hondo, [0, 1.04, -0.33], [0, 0, Math.PI / 2]);
    if (c.accesorio === 'carriel') cu.pon(caja(0.16, 0.34, 0.36, 0.05), '#6b3f22', [0.5, 0.5, 0.08]).pon(caja(0.18, 0.18, 0.38, 0.04), '#f3e3c2', [0.51, 0.58, 0.08]).pon(esf(0.045, 8), '#26232a', [0.6, 0.6, 0.0]).pon(esf(0.045, 8), '#26232a', [0.6, 0.56, 0.16]).pon(caja(0.05, 0.06, 0.05, 0.01), '#d6b25e', [0.6, 0.44, 0.08]).pon(cil(0.02, 0.02, 0.95, 6), '#6b3f22', [0.1, 0.86, 0.27], [-0.2, 0, 0.92]);
    if (c.accesorio === 'wayuu') cu.pon(cil(0.2, 0.17, 0.34, 18), '#d8392f', [0.52, 0.48, 0.05]).pon(cil(0.203, 0.196, 0.07, 18), '#ffcf2e', [0.52, 0.56, 0.05]).pon(cil(0.195, 0.186, 0.07, 18), '#2f8f8a', [0.52, 0.44, 0.05]).pon(cil(0.02, 0.02, 0.95, 6), '#ffcf2e', [0.1, 0.86, 0.27], [-0.2, 0, 0.92]).pon(esf(0.05, 8), '#ffcf2e', [0.64, 0.34, 0.2]);
    const ca = new Lote().pon(esf(0.45, 26), c.piel, [0, 0.4, 0], [0, 0, 0], [1, 0.95, 0.94]).pon(media(0.475), c.pelo, [0, 0.43, -0.04], [-0.42, 0, 0], [1, 0.98, 1]); for (const x of [-1, 1]) ca.pon(esf(0.09, 10), c.piel, [x * 0.45, 0.37, 0]); if (c.largo) ca.pon(esf(0.36, 18), c.pelo, [0, 0.24, -0.23], [0, 0, 0], [1.15, 1.1, 0.7]);
    if (c.gorro === 'chupalla') ca.pon(cil(0.72, 0.74, 0.05, 28), '#ecd08a', [0, 0.7, -0.05], [-0.08, 0, 0]).pon(cil(0.32, 0.38, 0.26, 24), '#ecd08a', [0, 0.84, -0.06], [-0.08, 0, 0]).pon(cil(0.385, 0.395, 0.08, 24), c.hondo, [0, 0.755, -0.05], [-0.08, 0, 0]); if (c.gorro === 'vueltiao') { ca.pon(cil(0.7, 0.74, 0.05, 30), '#f3e6c4', [0, 0.7, -0.05], [-0.08, 0, 0]).pon(aro(0.7, 0.035), '#26232a', [0, 0.73, -0.05], [Math.PI / 2 - 0.08, 0, 0]).pon(aro(0.54, 0.022), '#26232a', [0, 0.725, -0.05], [Math.PI / 2 - 0.08, 0, 0]).pon(cil(0.3, 0.39, 0.32, 24), '#f3e6c4', [0, 0.86, -0.06], [-0.08, 0, 0]); for (const [y, r] of [[0.76, 0.395], [0.86, 0.36], [0.95, 0.33]]) ca.pon(cil(r - 0.012, r, 0.035, 24), '#26232a', [0, y, -0.055], [-0.08, 0, 0]); for (let i = 0; i < 10; i++) ca.pon(caja(0.05, 0.05, 0.02, 0.005), '#26232a', [Math.cos(i * 0.628) * 0.375, 0.81, -0.055 + Math.sin(i * 0.628) * 0.375], [0, -i * 0.628 + Math.PI / 2, 0.78]); } if (c.gorro === 'lana') ca.pon(media(0.5), c.color, [0, 0.52, -0.05], [-0.16, 0, 0], [1, 1, 1]).pon(aro(0.47, 0.07), '#fffaf0', [0, 0.54, -0.04], [Math.PI / 2 - 0.16, 0, 0]).pon(esf(0.12, 12), '#fffaf0', [0, 1.05, -0.12]); if (c.gorro === 'jockey') ca.pon(media(0.49), c.hondo, [0, 0.52, -0.04], [-0.1, 0, 0], [1, 0.8, 1]).pon(caja(0.56, 0.05, 0.4, 0.02), c.hondo, [0, 0.58, 0.5], [0.12, 0, 0]); return { cu, ca, alto: 1.0, fondo: c.piel, cara: [0.6, 0.38, 0.36, 0.39, 0.13] };
  },
  tasa(c) { // calculadora con corbata y lápiz
    const cu = new Lote().pon(caja(0.74, 0.8, 0.5, 0.12), c.color, [0, 0.72, 0]).pon(caja(0.1, 0.36, 0.04, 0.03), '#e4604e', [0, 0.78, 0.27]).pon(caja(0.14, 0.09, 0.06, 0.03), '#c44435', [0, 0.99, 0.27]);
    for (let i = 0; i < 4; i++) cu.pon(caja(0.11, 0.09, 0.04, 0.03), i % 2 ? '#ffe08a' : '#fff4ea', [i < 2 ? -0.22 : 0.22, 0.6 + (i % 2) * 0.17, 0.26]);
    const ca = new Lote().pon(caja(0.98, 0.7, 0.62, 0.15), '#e8f7f5', [0, 0.36, 0]).pon(caja(1.0, 0.14, 0.64, 0.06), c.hondo, [0, 0.7, 0]).pon(cil(0.035, 0.035, 0.56, 8), '#ffc83d', [0.53, 0.5, 0.05], [Math.PI / 2.4, 0, 0]).pon(cono(0.035, 0.1, 8), '#f4d9b4', [0.53, 0.58, 0.34], [Math.PI / 2.4, 0, 0]).pon(cil(0.02, 0.02, 0.22), '#54706f', [-0.3, 0.86, 0]).pon(esf(0.07), '#ff7d6b', [-0.3, 1.0, 0]); return { cu, ca, alto: 1.14, fondo: '#cdeee4', cara: [0.8, 0.46, 0.33, 0.33, 0.02] };
  },
  tilin(c) { // campana chiquita con libreta
    const cu = new Lote().pon(cil(0.2, 0.46, 0.6, 26), c.color, [0, 0.62, 0]).pon(cil(0.49, 0.49, 0.1, 26), '#f6d37a', [0, 0.32, 0]).pon(esf(0.1), '#e0a92e', [0, 0.24, 0]).pon(caja(0.2, 0.08, 0.06, 0.03), '#ff8f7d', [-0.09, 0.9, 0.24], [0, 0, 0.35]).pon(caja(0.2, 0.08, 0.06, 0.03), '#ff8f7d', [0.09, 0.9, 0.24], [0, 0, -0.35]);
    const ca = new Lote().pon(esf(0.46, 26), '#eaf3ff', [0, 0.4, 0], [0, 0, 0], [1.04, 0.92, 0.94]).pon(media(0.49), c.color, [0, 0.46, -0.03], [-0.28, 0, 0], [1, 0.86, 1]).pon(cil(0.03, 0.03, 0.12), '#e0a92e', [0, 0.9, -0.12]).pon(cil(0.06, 0.15, 0.17), '#f6d37a', [0, 1.0, -0.13]).pon(esf(0.05), '#c98d16', [0, 0.9, -0.12]); return { cu, ca, alto: 0.94, fondo: '#fffdf4', cara: [0.62, 0.4, 0.4, 0.4, 0.13] };
  },
};

const V = new THREE.Vector3();
export class Robot {
  constructor(id, vestido) {
    const c = vestido ?? EQUIPO[id]; Object.assign(this, { id, c, ruta: [], espera: 1 + Math.random() * 5, t: Math.random() * 9, salto: 0, saluda: 0, labor: 0, trabaja: false, mirada: null, vel: 1.75, alLlegar: null, parp: 2, alza: 0 });
    const m = MODELOS[id](c), g = this.grupo = new THREE.Group(); this.interior = new THREE.Group(); g.add(this.interior);
    this.cuerpo = m.cu.malla(); this.cabeza = new THREE.Group(); this.cabeza.add(m.ca.malla()); this.cabeza.position.y = m.alto; this.interior.add(this.cuerpo, this.cabeza);
    if (!m.lente) { this.cara = cara(m.fondo, '#4a3b32'); const [w, h, y, z, k] = m.cara, p = pantalla(this.cara, w, h, k ?? 0.09); p.position.set(0, y, z + 0.055); this.cabeza.add(p); }
    const brazo = (s) => { const b = new THREE.Group(), l = new Lote().pon(caja(0.15, 0.46, 0.16, 0.07), c.hondo, [0, -0.19, 0]).pon(esf(0.105), '#fff4ea', [0, -0.42, 0]); b.add(l.malla()); b.position.set(s * ({ lupa: 0.4, tilin: 0.36, birrete: 0.4, viajero: 0.33 }[id] ?? 0.49), m.alto - 0.14, 0.02); b.rotation.z = s * 0.2; this.interior.add(b); return b; };
    const pierna = (s) => { const b = new THREE.Group(); b.add(new Lote().pon(cil(0.075, 0.075, 0.26, 10), '#7a675c', [0, -0.12, 0]).pon(caja(0.24, 0.13, 0.33, 0.06), c.hondo, [0, -0.26, 0.05]).malla()); b.position.set(s * 0.19, 0.33, 0); this.interior.add(b); return b; };
    this.bi = brazo(-1); this.bd = brazo(1); this.pi = pierna(-1); this.pd = pierna(1);
    this.alto = m.alto + ({ rama: 1.35, gotera: 1.6, timbal: 1.3 }[id] ?? 1.05);
    const som = new THREE.Mesh(new THREE.CircleGeometry(0.56, 24), new THREE.MeshBasicMaterial({ color: '#2b2117', transparent: true, opacity: 0.2, depthWrite: false })); som.rotation.x = -Math.PI / 2; som.position.y = 0.025; g.add(som); this.sombra = som;
    // Carta que muestra cuando termina un encargo.
    this.sobre = new Lote().pon(caja(0.46, 0.32, 0.05, 0.03), '#fffaf0').pon(cono(0.2, 0.18, 3), c.color, [0, 0.05, 0.03], [Math.PI, 0, 0], [1.1, 1, 0.12]).malla(); this.sobre.position.set(0, m.alto - 0.2, 0.72); this.sobre.visible = false; this.interior.add(this.sobre);
    this.taza = new Lote().pon(cil(0.1, 0.08, 0.17, 14), '#fffaf0', [0, -0.45, 0.12]).pon(cil(0.085, 0.085, 0.02, 14), '#5b3522', [0, -0.37, 0.12]).malla({ sombra: false }); this.taza.rotation.x = 1.1; this.taza.visible = false; this.bd.add(this.taza);
    g.traverse((o) => { o.userData.robot = id; o.castShadow = false; });
  }
  get x() { return this.grupo.position.x; } get z() { return this.grupo.position.z; }
  ir(ruta, alLlegar) { this.ruta = ruta.map(([x, z]) => ({ x, z })); this.alLlegar = alLlegar; this.mirada = null; }
  animo(a) { this.cara?.poner({ animo: a }); }
  celebrar() { this.salto = 1.5; this.animo('feliz'); clearTimeout(this.tf); this.tf = setTimeout(() => this.animo(this.trabaja ? 'trabajo' : 'normal'), 2600); }
  entregar() { this.sobre.visible = true; this.celebrar(); clearTimeout(this.ts); this.ts = setTimeout(() => { this.sobre.visible = false; }, 3200); }
  trabajar(si) { this.trabaja = si; this.animo(si ? 'trabajo' : 'normal'); }
  paso(dt) {
    this.t += dt; const g = this.grupo, k = Math.min(1, dt * 9); let anda = 0;
    if (this.libre !== undefined && this.libre !== null) { anda = 1; this.girar(this.libre, k); } else if (this.ruta.length) {
      const d = this.ruta[0], dx = d.x - g.position.x, dz = d.z - g.position.z, l = Math.hypot(dx, dz), v = this.vel * dt;
      if (l <= v) { g.position.x = d.x; g.position.z = d.z; this.ruta.shift(); if (!this.ruta.length) { const f = this.alLlegar; this.alLlegar = null; f?.(); } }
      else { g.position.x += (dx / l) * v; g.position.z += (dz / l) * v; anda = 1; this.girar(Math.atan2(dx, dz), k); }
    } else if (this.mirada !== null) this.girar(this.mirada, k);
    this.labor += ((this.trabaja && !anda ? 1 : 0) - this.labor) * k; this.saluda = Math.max(0, this.saluda - dt); this.salto = Math.max(0, this.salto - dt);
    const f = this.t * (this.ritmo ?? 9.5), o = Math.sin(f) * anda, rep = Math.sin(this.t * 2), tec = Math.sin(this.t * 17), fest = this.salto > 0 ? 1 : 0;
    this.pi.rotation.x = o * 0.75; this.pd.rotation.x = -o * 0.75;
    this.bi.rotation.x = -o * 0.7 - this.labor * (1.15 + tec * 0.18); this.bd.rotation.x = o * 0.7 - this.labor * (1.15 - tec * 0.18);
    this.bi.rotation.z = -0.2 - fest * 2.3; this.bd.rotation.z = 0.2 + fest * 2.3 + (this.saluda > 0 ? 2.35 + Math.sin(this.t * 13) * 0.35 : 0); if (this.sobre.visible) { this.bi.rotation.set(-1.25, 0, 0.35); this.bd.rotation.set(-1.25, 0, -0.35); }
    if (this.taza.visible && !anda) { this.bd.rotation.x = -1.15 - Math.max(0, Math.sin(this.t * 0.9)) * 0.55; this.bd.rotation.z = 0.05; }
    const br = Math.abs(Math.sin(this.t * 7.5)) * 0.42 * fest; this.interior.position.y = Math.abs(o) * 0.055 + br; this.interior.rotation.z = Math.sin(f) * 0.035 * anda;
    this.cuerpo.scale.set(1, 1 + rep * 0.014, 1); this.cabeza.rotation.z = Math.sin(this.t * 0.9) * 0.05; this.cabeza.rotation.x = this.labor * 0.16 + Math.sin(this.t * 1.3) * 0.025 - (this.alza += ((this.lugar === 'frente' && !anda && !this.labor ? 0.36 : anda ? 0 : 0.16) - this.alza) * k); this.cabeza.rotation.y = anda ? 0 : Math.sin(this.t * 0.55) * 0.2 * (1 - this.labor);
    this.sombra.scale.setScalar(1 - br * 0.6);
    if (this.cara && (this.parp -= dt) < 0) { const c = !this.cara.est.cerrado; this.cara.poner({ cerrado: c }); this.parp = c ? 0.12 : 2 + Math.random() * 4; }
  }
  girar(a, k) { const g = this.grupo; let d = a - g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); g.rotation.y += d * k; }
  cabezaEn(cam, w, h) { V.set(this.x, this.alto + 0.15 + this.interior.position.y, this.z).project(cam); return { x: ((V.x + 1) / 2) * w, y: ((1 - V.y) / 2) * h, ve: V.z < 1 }; }
}

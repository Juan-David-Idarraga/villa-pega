// Los seis vecinos de Villa Pega: cuerpo, cara y manera de moverse.
import * as THREE from 'three';
import { Lote, caja, cil, esf, cono, aro, media, textura } from './formas.js';

export const EQUIPO = {
  pixel: { nombre: 'Pixel', oficio: 'Estudio de foto', color: '#f27d68', hondo: '#b8432f', tenue: '#ffe3dc', saluda: ['¿Le quitamos el fondo a algo?', 'Pásame la foto, yo la dejo linda.', 'Hoy hay buena luz.'] },
  rama: { nombre: 'Rama', oficio: 'Huerto de proyectos', color: '#6fae52', hondo: '#3d7327', tenue: '#e4f3d8', saluda: ['¿Vamos a ver cómo crecen tus proyectos?', 'Un repo sin riego se marchita.', 'Aquí todo brota de a poco.'] },
  lupa: { nombre: 'Lupa', oficio: 'Digitación', color: '#9a86d6', hondo: '#5f49a3', tenue: '#ebe5fb', saluda: ['Si tiene letras, lo leo.', '¿Boleta, apunte o libro?', '¿Has visto mis lentes? Ah, los tengo puestos.'] },
  chaucha: { nombre: 'Chaucha', oficio: 'Finanzas', color: '#eab03d', hondo: '#8f6208', tenue: '#fff0cc', saluda: ['Moneda a moneda se llena la alcancía.', '¿Ordenamos las cuentas?', 'Hoy no gasto… casi nada.'] },
  tasa: { nombre: 'Tasa', oficio: 'Cotizaciones', color: '#42a5a8', hondo: '#1c6d70', tenue: '#d8f1f0', saluda: ['Tu tiempo vale. ¿Sacamos la cuenta?', 'Nunca regales la última hora.', 'Primero el alcance, después el precio.'] },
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
  constructor(id) {
    const c = EQUIPO[id]; Object.assign(this, { id, c, ruta: [], espera: 1 + Math.random() * 5, t: Math.random() * 9, salto: 0, saluda: 0, labor: 0, trabaja: false, mirada: null, vel: 1.75, alLlegar: null, parp: 2, alza: 0 });
    const m = MODELOS[id](c), g = this.grupo = new THREE.Group(); this.interior = new THREE.Group(); g.add(this.interior);
    this.cuerpo = m.cu.malla(); this.cabeza = new THREE.Group(); this.cabeza.add(m.ca.malla()); this.cabeza.position.y = m.alto; this.interior.add(this.cuerpo, this.cabeza);
    if (!m.lente) { this.cara = cara(m.fondo, '#4a3b32'); const [w, h, y, z, k] = m.cara, p = pantalla(this.cara, w, h, k ?? 0.09); p.position.set(0, y, z + 0.055); this.cabeza.add(p); }
    const brazo = (s) => { const b = new THREE.Group(), l = new Lote().pon(caja(0.15, 0.46, 0.16, 0.07), c.hondo, [0, -0.19, 0]).pon(esf(0.105), '#fff4ea', [0, -0.42, 0]); b.add(l.malla()); b.position.set(s * (id === 'lupa' ? 0.4 : id === 'tilin' ? 0.36 : 0.49), m.alto - 0.14, 0.02); b.rotation.z = s * 0.2; this.interior.add(b); return b; };
    const pierna = (s) => { const b = new THREE.Group(); b.add(new Lote().pon(cil(0.075, 0.075, 0.26, 10), '#7a675c', [0, -0.12, 0]).pon(caja(0.24, 0.13, 0.33, 0.06), c.hondo, [0, -0.26, 0.05]).malla()); b.position.set(s * 0.19, 0.33, 0); this.interior.add(b); return b; };
    this.bi = brazo(-1); this.bd = brazo(1); this.pi = pierna(-1); this.pd = pierna(1);
    this.alto = m.alto + (id === 'rama' ? 1.35 : 1.05);
    const som = new THREE.Mesh(new THREE.CircleGeometry(0.56, 24), new THREE.MeshBasicMaterial({ color: '#2b2117', transparent: true, opacity: 0.2, depthWrite: false })); som.rotation.x = -Math.PI / 2; som.position.y = 0.025; g.add(som); this.sombra = som;
    // Carta que muestra cuando termina un encargo.
    this.sobre = new Lote().pon(caja(0.46, 0.32, 0.05, 0.03), '#fffaf0').pon(cono(0.2, 0.18, 3), c.color, [0, 0.05, 0.03], [Math.PI, 0, 0], [1.1, 1, 0.12]).malla(); this.sobre.position.set(0, m.alto - 0.2, 0.72); this.sobre.visible = false; this.interior.add(this.sobre);
    g.traverse((o) => { o.userData.robot = id; });
  }
  get x() { return this.grupo.position.x; } get z() { return this.grupo.position.z; }
  ir(ruta, alLlegar) { this.ruta = ruta.map(([x, z]) => ({ x, z })); this.alLlegar = alLlegar; this.mirada = null; }
  animo(a) { this.cara?.poner({ animo: a }); }
  celebrar() { this.salto = 1.5; this.animo('feliz'); clearTimeout(this.tf); this.tf = setTimeout(() => this.animo(this.trabaja ? 'trabajo' : 'normal'), 2600); }
  entregar() { this.sobre.visible = true; this.celebrar(); clearTimeout(this.ts); this.ts = setTimeout(() => { this.sobre.visible = false; }, 3200); }
  trabajar(si) { this.trabaja = si; this.animo(si ? 'trabajo' : 'normal'); }
  paso(dt) {
    this.t += dt; const g = this.grupo, k = Math.min(1, dt * 9); let anda = 0;
    if (this.ruta.length) {
      const d = this.ruta[0], dx = d.x - g.position.x, dz = d.z - g.position.z, l = Math.hypot(dx, dz), v = this.vel * dt;
      if (l <= v) { g.position.x = d.x; g.position.z = d.z; this.ruta.shift(); if (!this.ruta.length) { const f = this.alLlegar; this.alLlegar = null; f?.(); } }
      else { g.position.x += (dx / l) * v; g.position.z += (dz / l) * v; anda = 1; this.girar(Math.atan2(dx, dz), k); }
    } else if (this.mirada !== null) this.girar(this.mirada, k);
    this.labor += ((this.trabaja && !anda ? 1 : 0) - this.labor) * k; this.saluda = Math.max(0, this.saluda - dt); this.salto = Math.max(0, this.salto - dt);
    const f = this.t * 9.5, o = Math.sin(f) * anda, rep = Math.sin(this.t * 2), tec = Math.sin(this.t * 17), fest = this.salto > 0 ? 1 : 0;
    this.pi.rotation.x = o * 0.75; this.pd.rotation.x = -o * 0.75;
    this.bi.rotation.x = -o * 0.7 - this.labor * (1.15 + tec * 0.18); this.bd.rotation.x = o * 0.7 - this.labor * (1.15 - tec * 0.18);
    this.bi.rotation.z = -0.2 - fest * 2.3; this.bd.rotation.z = 0.2 + fest * 2.3 + (this.saluda > 0 ? 2.35 + Math.sin(this.t * 13) * 0.35 : 0); if (this.sobre.visible) { this.bi.rotation.set(-1.25, 0, 0.35); this.bd.rotation.set(-1.25, 0, -0.35); }
    const br = Math.abs(Math.sin(this.t * 7.5)) * 0.42 * fest; this.interior.position.y = Math.abs(o) * 0.055 + br; this.interior.rotation.z = Math.sin(f) * 0.035 * anda;
    this.cuerpo.scale.set(1, 1 + rep * 0.014, 1); this.cabeza.rotation.z = Math.sin(this.t * 0.9) * 0.05; this.cabeza.rotation.x = this.labor * 0.16 + Math.sin(this.t * 1.3) * 0.025 - (this.alza += ((this.lugar === 'frente' && !anda && !this.labor ? 0.36 : anda ? 0 : 0.16) - this.alza) * k); this.cabeza.rotation.y = anda ? 0 : Math.sin(this.t * 0.55) * 0.2 * (1 - this.labor);
    this.sombra.scale.setScalar(1 - br * 0.6);
    if (this.cara && (this.parp -= dt) < 0) { const c = !this.cara.est.cerrado; this.cara.poner({ cerrado: c }); this.parp = c ? 0.12 : 2 + Math.random() * 4; }
  }
  girar(a, k) { const g = this.grupo; let d = a - g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); g.rotation.y += d * k; }
  cabezaEn(cam, w, h) { V.set(this.x, this.alto + 0.15 + this.interior.position.y, this.z).project(cam); return { x: ((V.x + 1) / 2) * w, y: ((1 - V.y) / 2) * h, ve: V.z < 1 }; }
}

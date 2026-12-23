import { leer, guardar, alCambiar, entregas, bajar, respaldo, restaurar, crearTarea, copiar, h, hoy } from './datos.js';
import { CONFIG } from './config.js';
import { EQUIPO, ROPERO } from './robots.js';
import { crearMundo, BARRIOS, OFICINAS } from './mundo.js';
import { radio, sonar } from './sonido.js';
import { mandar } from './mensajes.js';
import * as P from './pasaporte.js';
import foto from './oficios/foto.js';
import fondo from './oficios/fondo.js';
import texto from './oficios/texto.js';
import ahorro, { progreso } from './oficios/ahorro.js';
import suscripciones, { proximo } from './oficios/suscripciones.js';
import tarjeta from './oficios/tarjeta.js';
import tarifa from './oficios/tarifa.js';
import proyecto from './oficios/proyecto.js';
import curriculum from './oficios/curriculum.js';
import ingles from './oficios/ingles.js';
import github, { consejos, salud } from './oficios/github.js';
import tareas, { orden, saludo, vigilar } from './oficios/tareas.js';
import recepcion from './oficios/recepcion.js';
import guia from './oficios/guia.js';
import ideas from './oficios/ideas.js';
import ofertas from './oficios/ofertas.js';
import clientes from './oficios/clientes.js';
import { abrirDia, resumenCorto } from './oficios/dia.js';
import { dicho, deCafe, maullido } from './frases.js';

const OFICIOS = { pixel: foto, telon: fondo, lupa: texto, tasa: tarifa, migas: proyecto, tilin: tareas, birrete: curriculum, byte: ingles, rama: github, chaucha: ahorro, gotera: suscripciones, cuota: tarjeta, chispa: ideas, pancha: clientes, catalejo: ofertas, timbal: recepcion, pudu: guia };
const CORTO = { pixel: 'Quitar fondo', telon: 'Poner fondo', lupa: 'Leer texto', tasa: 'Cuánto cobrar', migas: 'Horas y tareas', tilin: 'Pizarra', birrete: 'Currículum', byte: 'Inglés', rama: 'GitHub', chaucha: 'Gastos y ahorro', gotera: 'Suscripciones', cuota: 'Tarjeta', chispa: 'Ideas nuevas', pancha: 'Clientes', catalejo: 'Ofertas', timbal: 'Tu proyecto', pudu: 'Ver trabajos' };
const VACANTES = [
  ['Tictac', 'Horas reales', 'Mide cuánto toma cada proyecto y le enseña a Migas a estimar mejor.'],
  ['Cobrín', 'Cobranza', 'Recuerda quién te debe y prepara un mensaje amable para cobrar.'],
  ['Firma', 'Acuerdos simples', 'Deja por escrito el alcance, las entregas, los pagos y qué pasa si piden algo más.'],
  ['Postal', 'Llevar tu pueblo contigo', 'Pasa tus datos entre el computador y el teléfono sin crear una cuenta.'],
];
const $ = (s) => document.querySelector(s), panel = $('#panel'), cuerpo = $('#p-cuerpo'), voz = $('#p-voz');
let mundo, yo = { rol: 'abierto', puede: true }, simula = false, modo = 'seguir', abierto = null, sesion = null, caras = {}, foco, cerca = null;
const puede = () => yo.puede && !simula, permitido = (id) => puede() || OFICINAS[id]?.barrio === 'visitas';

function fallar(e) { console.error(e); const c = $('#carga'); c.classList.remove('fuera'); c.innerHTML = '<b>Villa Pega</b><span>No pude dibujar el pueblo aquí. Prueba con otro navegador o activa la aceleración gráfica.</span>'; }

// --- Globos y rótulos sobre el mapa ---
const flot = $('#flotantes'), globos = {}, rotulos = [];
function decir(id, t, seg = 4.5) { const g = globos[id]; g.el.textContent = t; g.hasta = performance.now() + seg * 1000; if (abierto === id) voz.textContent = t; }
const manejo = (id) => { const r = mundo.robots[id]; return { dueno: puede() && (yo.rol === 'dueno' || yo.rol === 'abierto'), decir: (t) => decir(id, t), trabajar: (s) => r.trabajar(s), celebrar: () => { r.celebrar(); sonar('listo'); }, entregar: () => { r.entregar(); sonar('listo'); }, moneda: () => sonar('moneda'), pasar: (otro, extra) => abrir(otro, extra), objeto: (o) => OBJETOS[o](), cerrar: () => cerrar(), llevar: (p) => { const [x, z] = mundo.enPuesto(p); mundo.irA(x, z, () => { mundo.yo.mirada = Math.PI - 0.4; }); mundo.volar(p); } }; };
function bocaDe(id) { const [x, y, z] = id === 'wilson' ? [mundo.wilson.x, 1.35, mundo.wilson.z] : mundo.donde(id); return mundo.punto(x, y - 0.15, z); }
function ubicar(t, dt) {
  mandos(dt); const [w, alto] = mundo.tamano(), ya = performance.now(), chico = w < 760, tope = abierto && chico ? alto * 0.36 : alto - 30, v = mundo.vista;
  for (const id in globos) { const g = globos[id], p = ya < g.hasta && v.d < 90 ? bocaDe(id) : null, ve = !!p && p.ve && p.y < tope && p.y > 60 && p.x > 0 && p.x < w; g.el.classList.toggle('ve', ve); if (ve) { const mw = g.el.offsetWidth / 2 + 8; g.el.style.transform = `translate(${Math.min(w - mw, Math.max(mw, p.x))}px,${p.y - 10}px) translate(-50%,-100%)`; } }
  for (const r of rotulos) { const [x, y, z] = r.robot && modo !== 'mapa' ? mundo.donde(r.robot) : r.wilson ? [mundo.wilson.x, 1.5, mundo.wilson.z] : r.pos, si = !abierto && (r.barrio ? modo === 'mapa' && (puede() || r.barrio === 'visitas') : r.wilson ? modo === 'seguir' && Math.hypot(x - mundo.yo.x, z - mundo.yo.z) < 6 : r.robot ? modo === OFICINAS[r.robot].barrio && !['paseo', 'cafe'].includes(mundo.robots[r.robot].lugar) : modo === 'seguir' ? Math.hypot(x - mundo.yo.x, z - mundo.yo.z) < 8.5 : modo === 'libre' && v.d < 70 && Math.hypot(x - v.x, z - v.z) < 15); if (!si) { if (r.ve) { r.ve = false; r.el.style.visibility = 'hidden'; } continue; } const p = mundo.punto(x, y, z), ve = p.ve && p.y > (modo === 'mapa' ? 40 : 96) && p.y < alto - 84 && !((r.robot || r.wilson) && performance.now() < globos[r.robot ?? 'wilson'].hasta); r.ve = ve; r.el.style.visibility = ve ? 'visible' : 'hidden'; if (ve) r.el.style.transform = `translate(${p.x}px,${p.y}px) translate(-50%,-50%)`; }
}

// --- Caminar: teclado, palanca y botón de acción ---
const teclas = new Set(), palo = [0, 0]; let revisa = 0;
const DIR = { KeyW: [0, -1], ArrowUp: [0, -1], KeyS: [0, 1], ArrowDown: [0, 1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };
function mandos(dt) {
  let x = palo[0], z = palo[1]; for (const k of teclas) { x += DIR[k][0]; z += DIR[k][1]; } mundo.empujar(x, z); if (Math.hypot(x, z) > 0.12) { if (modo !== 'seguir' && !abierto) ponerModo('seguir'); }
  else if (!mundo.vista.seguir && modo === 'seguir' && !abierto && !mundo.aBordo) ponerModo('libre'); if (mundo.vista.seguir && modo !== 'seguir' && !abierto) ponerModo('seguir');
  if ((revisa -= dt) < 0) { revisa = 0.15; cerca = abierto || modo !== 'seguir' ? null : mundo.cercano(); const b = $('#accion'); b.hidden = !cerca; if (cerca && b.textContent !== cerca.t) b.textContent = cerca.t; }
}
const usar = () => cerca && OBJETOS[cerca.que](cerca.dato);
function conectarMandos() {
  const escribe = (e) => e.target.closest?.('input,textarea,select,[contenteditable]');
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && abierto) { cerrar(); return; } if (escribe(e) || e.ctrlKey || e.metaKey || e.altKey || !$('#bienvenida').hidden) return; if (DIR[e.code] && !(abierto && e.code.startsWith('Arrow'))) { teclas.add(e.code); e.preventDefault(); } if ((e.code === 'KeyE' || (e.key === 'Enter' && !e.target.closest('button,a,summary'))) && !abierto) usar(); });
  addEventListener('keyup', (e) => teclas.delete(e.code)); addEventListener('blur', () => teclas.clear()); $('#accion').onclick = usar;
  const p = $('#palanca'), i = p.firstElementChild, mueve = (e) => { const r = p.getBoundingClientRect(), R = r.width / 2; let x = (e.clientX - r.left - R) / R, y = (e.clientY - r.top - R) / R; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } palo[0] = x; palo[1] = y; i.style.transform = `translate(${x * 36}px,${y * 36}px)`; }, suelta = () => { palo[0] = palo[1] = 0; i.style.transform = ''; };
  p.onpointerdown = (e) => { p.setPointerCapture(e.pointerId); mueve(e); }; p.onpointermove = (e) => { if (e.buttons) mueve(e); }; p.onpointerup = p.onpointercancel = suelta;
}

// --- Vistas: seguir a la persona, un barrio o el mapa completo ---
function ponerModo(m) { modo = m; document.body.classList.toggle('en-mapa', m === 'mapa'); const b = BARRIOS[m]; $('#b-mapa').textContent = m === 'seguir' ? 'Mapa' : 'Volver a mí'; document.querySelectorAll('#barrios button').forEach((x) => x.setAttribute('aria-pressed', x.dataset.b === m)); bandeja(b ? m : null); }
function bandeja(m) { const e = $('#equipo'); e.hidden = !m; document.body.classList.toggle('con-bandeja', !!m); if (!m || e.dataset.b === m) { if (!m) e.dataset.b = ''; return; } e.dataset.b = m; e.replaceChildren(...BARRIOS[m].robots.map((id) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.id = id; b.style.setProperty('--tenue', EQUIPO[id].tenue); b.innerHTML = `<img src="${caras[id]}" alt="" width="62" height="62">${EQUIPO[id].nombre}<small>${CORTO[id]}</small>`; b.onclick = () => abrir(id); return b; })); }
function verBarrio(m) { if (m !== 'visitas' && !puede()) { OBJETOS.aduana(); return; } if (abierto) cerrar(false); if (modo === m) { volverAMi(); return; } mundo.volar(m); ponerModo(m); }
function volverAMi() { if (mundo.aBordo) { mundo.navegar(false, () => decir('timbal', '¡Bienvenido de vuelta!')); ponerModo('seguir'); return; } mundo.seguir(); ponerModo('seguir'); }

// --- Panel ---
function vestir(c) { for (const [k, v] of [['--c', c.color], ['--hondo', c.hondo], ['--tenue', c.tenue]]) panel.style.setProperty(k, v); }
function abrir(id, extra) {
  if (!permitido(id)) { OBJETOS.aduana(); return; }
  cerrar(false); foco ??= document.activeElement; abierto = id; const c = EQUIPO[id]; vestir(c);
  $('#p-cara').src = caras[id]; $('#p-cara').hidden = false; $('#p-nombre').textContent = c.nombre; $('#p-oficio').textContent = c.oficio; panel.hidden = false; cuerpo.scrollTop = 0; document.body.classList.add('con-panel');
  bandeja(null);
  mundo.llamar(id); mundo.volar(id); sonar('hola'); cuerpo.replaceChildren(); const raiz = document.createElement('div'); cuerpo.append(raiz); sesion = OFICIOS[id].abrir(raiz, manejo(id), extra) ?? {};
  decir(id, id === 'tilin' ? saludo() : c.saluda[Math.floor(Math.random() * c.saluda.length)]); panel.focus({ preventScroll: true });
}
function abrirObjeto(punto, titulo, bajada, frase, html) {
  cerrar(false); foco ??= document.activeElement; abierto = 'objeto'; mundo.estado.punto = true; vestir(EQUIPO.tilin); $('#p-cara').hidden = true; $('#p-nombre').textContent = titulo; $('#p-oficio').textContent = bajada; voz.textContent = frase;
  panel.hidden = false; cuerpo.onclick = null; cuerpo.innerHTML = html; cuerpo.scrollTop = 0; document.body.classList.add('con-panel'); bandeja(null); mundo.volar(punto); panel.focus({ preventScroll: true });
}
function cerrar(volver = true) {
  if (abierto) { cuerpo.onclick = null; sesion?.cerrar?.(); sesion = null; if (EQUIPO[abierto]) mundo.soltar(abierto); abierto = null; mundo.estado.punto = false; panel.hidden = true; cuerpo.replaceChildren(); document.body.classList.remove('con-panel'); }
  if (volver) { volverAMi(); foco?.isConnected && foco.focus?.({ preventScroll: true }); foco = null; }
}

function mimar() { const w = mundo.wilson; w.ruta = []; if (w.hace === 'anda') w.poner('sentado', 7); w.querer(); sonar('gato'); guardar((d) => { d.wilson.mimos++; }); decir('wilson', maullido(), 3); if (abierto === 'objeto' && $('#p-nombre').textContent === 'Wilson') voz.textContent = 'Prrr… prrr…'; }
const saludoDia = () => { const H = new Date().getHours(), n = leer().visita?.nombre; return `${H < 12 ? 'Buenos días' : H < 20 ? 'Buenas tardes' : 'Buenas noches'}${n ? `, ${n}` : ''}. ${H < 12 ? 'Primero el café, después esto.' : H < 20 ? 'Así va tu día.' : 'Cerremos bien la jornada.'}`; };
// --- Objetos del pueblo ---
const OBJETOS = {
  pizarra: () => { abrir('tilin'); mundo.volar('pizarra'); }, campanilla: () => { sonar('campana'); if (abierto !== 'tilin') abrir('tilin'); },
  alcancia: () => { sonar('moneda'); if (abierto !== 'chaucha') abrir('chaucha'); const p = progreso(leer().ahorro); decir('chaucha', leer().ahorro.metas.length ? `La alcancía va en ${Math.round(p * 100)}%.` : 'Está vacía. Crea una meta y la llenamos.'); },
  repo: (n) => abrir('rama', { repo: n }), suelo: ([x, z]) => { if (abierto) cerrar(); mundo.irA(x, z) && ponerModo('seguir'); }, proyecto: (p) => abrir('pudu', { proyecto: p }), robot: (id) => (abierto === id ? (mundo.robots[id].celebrar(), sonar('hola')) : abrir(id)),
  fuente: () => { mundo.salpicar(); sonar('agua'); const id = ['tasa', 'migas', 'tilin', 'birrete', 'byte', 'rama'][Math.floor(Math.random() * 6)]; if (abierto !== id) decir(id, '¡Pide un deseo!', 3); },
  radio: () => alternarRadio(),
  cafe: () => { sonar('agua'); const van = mundo.cafe(); if (!van.length) { const ya = Object.keys(mundo.robots).find((i) => mundo.robots[i].lugar === 'cafe'); if (ya) decir(ya, 'La mesa ya está llena. ¡Pero siempre cabe un cuento!'); return; } const [a, b] = deCafe(); setTimeout(() => decir(van[0], a, 5), 4200); if (van[1]) setTimeout(() => decir(van[1], b, 5), 7200); },
  tablon() { abrirObjeto('tablon', 'Tu día', new Date().toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' }), saludoDia(), '<div></div>'); const quitar = abrirDia(cuerpo.firstElementChild, { abrir, celebrar: () => { sonar('listo'); mundo.robots.tilin.celebrar(); voz.textContent = ['¡Una menos!', '¡Eso, parce!', 'Filete.', 'Así se hace.'][Math.floor(Math.random() * 4)]; } }); sesion = { cerrar: quitar }; guardar((d) => { d.ultimoDia = hoy(); }); },
  chiva() { abrirObjeto('cafe', 'La chiva', 'Bus de escalera', '¡Súbase, súbase, que hay puesto! ¿Para dónde va?', `<p>La chiva te deja en la entrada del barrio que elijas.</p><div class="destinos">${Object.entries(BARRIOS).map(([k, b]) => `<button type="button" data-chiva="${k}" style="--b:${b.hondo}">${b.nombre}</button>`).join('')}</div>`); cuerpo.onclick = (e) => { const k = e.target.closest('[data-chiva]')?.dataset.chiva; if (!k) return; const [x, z] = { creativo: [-11.5, -8.9], trabajo: [-16, 5.4], carrera: [-11.5, 18.4], vida: [16.8, 4.7], visitas: [0, 44] }[k]; cerrar(); mundo.aparecer(x, z); sonar('campana'); }; },
  wilson: () => mimar(), casaWilson: () => OBJETOS.jugarWilson(),
  jugarWilson() { const w = mundo.wilson, n = leer().wilson.mimos; abrirObjeto('wilson', 'Wilson', 'Gato bicolor y dueño del pueblo', maullido(), `<p class="cifra"><span>Mimos recibidos</span><b>${n}</b></p><p>${n < 5 ? 'Te está conociendo. Acércale la mano con calma.' : n < 25 ? 'Ya te reconoce y levanta la cola cuando llegas.' : 'Eres su persona favorita. No lo va a admitir.'}</p><div class="destinos"><button type="button" data-w="mimo">Acariciar</button><button type="button" data-w="come">Darle comida</button><button type="button" data-w="juega">Jugar con el ovillo</button><button type="button" data-w="duerme">Dejarlo dormir</button><button type="button" data-w="ven">Que me acompañe</button></div>`); cuerpo.onclick = (e) => { const k = e.target.closest('[data-w]')?.dataset.w; if (!k) return; w.ruta = []; if (k === 'mimo') { mimar(); cuerpo.querySelector('.cifra b').textContent = leer().wilson.mimos; } else if (k === 'ven') { mundo.acompanar(180); cerrar(); decir('wilson', 'Mrrp. *te sigue*'); } else { mundo.acompanar(0); w.poner(k, k === 'duerme' ? 40 : 12); sonar(k === 'come' ? 'agua' : 'gato'); voz.textContent = { come: 'Ñam, ñam. Aprobado.', juega: '*modo cazador activado*', duerme: 'Zzz… prrr…' }[k]; } }; },
  bote() { abrirObjeto('bote', 'El barco', 'Con rumbo al teléfono de ' + CONFIG.dueno, '¿Zarpamos? El viaje es cortito.', `<p>El barco te lleva al Islote del Teléfono. Desde ahí puedes escribirle o llamar a ${h(CONFIG.dueno)}.</p><button type="button" class="principal ancho" data-z="1">Subirme al barco</button><button type="button" class="ancho" data-z="2">Ver el número sin navegar</button>`); cuerpo.onclick = (e) => { const z = e.target.closest('[data-z]')?.dataset.z; if (z === '1') { cerrar(false); foco = null; sonar('campana'); mundo.navegar(true, () => OBJETOS.telefono()); } if (z === '2') OBJETOS.telefono(); }; },
  telefono() { const n = CONFIG.whatsapp, bonito = n.replace(/^(\d{2})(\d)(\d{4})(\d{4})$/, '+$1 $2 $3 $4'); abrirObjeto('telefono', 'Teléfono', CONFIG.dueno, mundo.aBordo ? '¡Tierra a la vista! Aquí está el número.' : 'Aquí está el número.', `<p class="cifra"><span>${h(CONFIG.dueno)}</span><b class="tel">${bonito}</b></p><div class="destinos"><a class="boton principal" target="_blank" rel="noreferrer" href="https://wa.me/${n}?text=${encodeURIComponent(`Hola ${CONFIG.dueno}, llegué en barco desde Villa Pega.`)}">Escribir por WhatsApp</a><a class="boton" href="tel:+${n}">Llamar</a><button type="button" data-n="copia">Copiar número</button><button type="button" data-n="vcf">Guardar contacto</button>${mundo.aBordo ? '<button type="button" data-n="vuelve">Volver al muelle</button>' : ''}</div>`); cuerpo.onclick = (e) => { const b = e.target.closest('[data-n]'); if (!b) return; if (b.dataset.n === 'copia') copiar('+' + n, b); if (b.dataset.n === 'vcf') bajar(`${CONFIG.dueno}.vcf`, new Blob([`BEGIN:VCARD\r\nVERSION:3.0\r\nFN:${CONFIG.dueno}\r\nTEL;TYPE=CELL:+${n}\r\nEMAIL:${CONFIG.correo}\r\nURL:${CONFIG.portafolio}\r\nEND:VCARD\r\n`], { type: 'text/vcard' })); if (b.dataset.n === 'vuelve') cerrar(); }; },
  buzon() {
    const d = leer(); abrirObjeto('buzon', 'Buzón', 'Trabajos entregados', entregas.length ? 'Esto se entregó en esta visita.' : 'Cuando un robot termine algo, llegará aquí.',
      `${entregas.map((e, i) => `<div class="entrega">${e.blob.type.startsWith('image/') ? `<img src="${e.url}" alt="">` : ''}<span>${h(e.nombre)}</span><button type="button" data-baja="${i}">Bajar</button></div>`).join('')}<p class="nota">Los archivos se borran al cerrar la página. En total el equipo ha entregado ${d.entregadas}.</p>
       <h3>Respaldo del pueblo</h3><p>Tareas, metas y tarifas viven solo en este navegador. Guarda una copia si vas a cambiar de equipo.</p><div class="fila"><button class="principal" type="button" id="r-g">Guardar copia</button><button type="button" id="r-c">Cargar copia</button><input class="oculto" type="file" accept="application/json,.json"></div>`);
    const f = cuerpo.querySelector('input'); cuerpo.querySelector('#r-g').onclick = () => bajar(`villa-pega-${hoy()}.json`, new Blob([respaldo()], { type: 'application/json' })); cuerpo.querySelector('#r-c').onclick = () => f.click(); f.onchange = async () => { try { restaurar(await f.files[0].text()); voz.textContent = 'Todo volvió a su lugar.'; } catch (e) { voz.textContent = e instanceof SyntaxError ? 'Ese archivo no es un respaldo de Villa Pega.' : e.message; } };
  },
  libro: () => bienvenida(true),
  buzonVisitas() {
    abrirObjeto('buzonVisitas', 'Buzón de notas', 'Sugerencias y saludos', 'Tu nota le llega directo a ' + CONFIG.dueno + '.', `<form><div class="chips">${['Sugerencia', 'Saludo', 'Encontré un error', 'Idea de robot'].map((t, i) => `<button type="button" data-tipo="${t}" aria-pressed="${!i}">${t}</button>`).join('')}</div><label class="campo">Tu nota<textarea name="t" rows="6" required maxlength="800" placeholder="Me gustaría que…"></textarea></label><label class="campo">Tu nombre<input name="n" maxlength="60" value="${h(leer().visita?.nombre ?? '')}" placeholder="Opcional"></label><button class="principal ancho" type="submit">Dejar la nota</button></form><div></div>`);
    const f = cuerpo.querySelector('form'); let tipo = 'Sugerencia'; f.onclick = (e) => { const b = e.target.closest('[data-tipo]'); if (b) { tipo = b.dataset.tipo; f.querySelectorAll('[data-tipo]').forEach((x) => x.setAttribute('aria-pressed', x === b)); } }; f.onsubmit = (e) => { e.preventDefault(); mandar(f.nextElementSibling, `${tipo} para Villa Pega`, `${tipo} para Villa Pega${f.n.value.trim() ? ` de ${f.n.value.trim()}` : ''}:\n\n${f.t.value.trim()}`); sonar('listo'); };
  },
  aduana() { aduana(); },
  aviso() { abrirObjeto('aviso', 'Se busca robot', 'Próximas contrataciones', '¿A quién te gustaría contratar primero?', VACANTES.map(([n, o, d]) => `<div class="vacante"><h3>${n}</h3><b>${o}</b><p>${d}</p><button type="button" data-contrata="${n}">Lo quiero en el equipo</button></div>`).join('')); },
};
// --- Aduana: pedir, revisar y entregar pasaportes ---
function aduana() {
  const v = leer().visita ?? {}, dueno = !simula && (yo.rol === 'dueno' || yo.rol === 'abierto'), listo = (t) => { voz.textContent = t; };
  if (!dueno && yo.rol === 'vecino' && !simula) { abrirObjeto('aduana', 'Aduana', 'Tu pasaporte', `¡Pasa, ${yo.nombre}!`, `<p class="cifra"><span>Pasaporte vigente</span><b>${yo.hasta ? new Date(yo.hasta).toLocaleDateString('es-CL') : 'Sin límite'}</b></p><p>Puedes cruzar el puente y usar todos los robots. Lo que anotes queda solo en tu navegador.</p>`); return; }
  if (!dueno) {
    abrirObjeto('aduana', 'Aduana', 'Puente a Villa Pega', { vencido: 'Tu pasaporte venció. Pide otro, no cuesta nada.', invalido: 'Ese pasaporte no es válido.' }[yo.aviso] ?? 'Para cruzar necesitas un pasaporte.', `<p>Al otro lado hay robots que quitan fondos, leen documentos, cotizan y más. ${h(CONFIG.dueno)} revisa cada solicitud y te responde con un enlace.</p><form><label class="campo">Tu nombre<input name="n" required maxlength="60" value="${h(v.nombre ?? '')}"></label><label class="campo">Dónde te respondo<input name="c" required maxlength="80" placeholder="Correo o teléfono"></label><label class="campo">¿Para qué quieres usar el pueblo?<textarea name="m" rows="3" required maxlength="300"></textarea></label><button class="principal ancho" type="submit">Pedir pasaporte</button></form><div id="d-e"></div><h3>Ya tengo uno</h3><form class="linea" id="d-p"><input name="p" required placeholder="Pega el enlace o código" aria-label="Pasaporte"><button type="submit">Usar</button></form>`);
    const [f, g] = cuerpo.querySelectorAll('form'); f.onsubmit = (e) => { e.preventDefault(); const o = { n: f.n.value.trim(), c: f.c.value.trim(), m: f.m.value.trim() }; mandar(cuerpo.querySelector('#d-e'), `Pasaporte para ${o.n}`, `Hola ${CONFIG.dueno}, soy ${o.n} y quiero un pasaporte para Villa Pega.\n\nMotivo: ${o.m}\nContacto: ${o.c}\n\nCódigo de solicitud:\n${P.solicitud(o)}`); };
    g.onsubmit = async (e) => { e.preventDefault(); const t = g.p.value.trim().split('pase=').pop(), r = await P.verificar(t, CONFIG.llavePublica || P.publica(P.llavePropia())); if (!r || r.vencido) { listo(r ? 'Ese pasaporte ya venció.' : 'Ese código no es válido. Revisa que esté completo.'); return; } if (!simula) { P.guardarPase(t); yo = { rol: 'vecino', puede: true, nombre: r.n, hasta: r.h }; } else simula = false; aplicarPase(); sonar('campana'); cerrar(); decir('timbal', `¡Bienvenido, ${r.n}! El puente está abierto.`); }; return;
  }
  const k = P.llavePropia(), activa = k && P.publica(k) === CONFIG.llavePublica;
  abrirObjeto('aduana', 'Aduana', 'Solo tú ves esto', activa ? 'Aquí decides quién cruza el puente.' : 'Falta un paso para cerrar el puente.', `${!k ? `<p>Con tu llave firmas los pasaportes. Se crea en este navegador y la parte secreta no sale de aquí.</p><button class="principal ancho" type="button" id="d-k">Crear mi llave</button><label class="boton ancho">Traer una llave guardada<input type="file" accept=".json,application/json" id="d-i"></label>` : `${activa ? '' : `<p class="consejo"><b>El puente está abierto para todos.</b> Para cerrarlo, copia esta parte pública y ponla en <b>js/config.js</b>, en "llavePublica". No es secreta: si alguien te ayuda con el código, puedes compartirla.</p><p class="codigo">${P.publica(k)}</p><button type="button" id="d-c">Copiar parte pública</button>`}<h3>Aprobar un pasaporte</h3><form id="d-a"><label class="campo">Pega el mensaje que recibiste<textarea name="s" rows="4" required></textarea></label><div id="d-v"></div><label class="campo">Vigencia<select name="d"><option value="7">7 días</option><option value="30" selected>30 días</option><option value="180">6 meses</option><option value="0">Sin límite</option></select></label><button class="principal ancho" type="submit">Crear pasaporte</button></form><div id="d-r"></div><h3>Tu llave</h3><p>Guarda una copia privada. Si la pierdes, tendrás que crear otra y los pasaportes anteriores dejarán de servir.</p><button type="button" id="d-g">Guardar copia de la llave</button>`}<h3>Probar como visita</h3><p>Mira el pueblo tal como lo ve alguien que llega por primera vez.</p><button type="button" id="d-s">Entrar como visita</button>`);
  const q = (x) => cuerpo.querySelector(x); if (q('#d-k')) q('#d-k').onclick = async () => { try { await P.crearLlave(); aduana(); } catch (e) { listo(e.message); } }; if (q('#d-i')) q('#d-i').onchange = async (e) => { try { await P.traerLlave(await e.target.files[0].text()); aduana(); } catch (x) { listo(x.message); } };
  if (q('#d-c')) q('#d-c').onclick = (e) => copiar(P.publica(k), e.target); if (q('#d-g')) q('#d-g').onclick = () => { bajar('llave-villa-pega.json', new Blob([JSON.stringify(k)], { type: 'application/json' })); listo('Guárdala como guardas una contraseña. No se la envíes a nadie.'); }; q('#d-s').onclick = () => { simula = true; cerrar(false); aplicarPase(); mundo.aparecer(0, 55.6); ponerModo('seguir'); bienvenida(); };
  const f = q('#d-a'); if (f) { f.s.oninput = () => { const o = P.leerSolicitud(f.s.value); q('#d-v').innerHTML = o ? `<p class="consejo"><b>${h(o.n)}</b><br>${h(o.m)}<br>${h(o.c)}</p>` : f.s.value.length > 20 ? '<p class="nota">No veo un código de solicitud en ese texto.</p>' : ''; }; f.onsubmit = async (e) => { e.preventDefault(); const o = P.leerSolicitud(f.s.value); if (!o) { listo('Ese mensaje no trae un código de solicitud.'); return; } const p = await P.firmar({ nombre: o.n, dias: +f.d.value }), t = `¡Hola, ${o.n}! Tu pasaporte para Villa Pega está aprobado${+f.d.value ? ` por ${f.d.options[f.d.selectedIndex].text}` : ''}. Ábrelo aquí:\n${P.enlaceDe(p)}`; q('#d-r').innerHTML = `<label class="campo">Respuesta lista para enviar<textarea rows="5" readonly>${h(t)}</textarea></label><button type="button">Copiar respuesta</button>`; q('#d-r button').onclick = (x) => copiar(t, x.target); sonar('campana'); }; }
}
function aplicarPase() { mundo.abrirPaso(puede()); let b = $('#b-simula'); if (simula && !b) { b = document.createElement('button'); b.type = 'button'; b.id = 'b-simula'; b.innerHTML = 'Salir<span class="ancha"> de visita</span>'; b.onclick = () => { simula = false; $('#bienvenida').hidden = true; if (abierto) cerrar(); aplicarPase(); }; $('#botones').prepend(b); } if (!simula) b?.remove(); refrescar(); }

// --- Bienvenida: un registro corto y el aspecto de quien camina ---
function bienvenida(cambiar) {
  const caja = $('#bienvenida'), previo = leer().visita, v = { color: ROPERO.color[0], piel: ROPERO.piel[1], pelo: ROPERO.pelo[0], gorro: 'vueltiao', prenda: 'poncho', accesorio: 'mochila', largo: false, motivo: '', ...previo }, afuera = !puede(), puntos = (k) => `<div class="opc" role="group" aria-label="${{ color: 'Color de ropa', piel: 'Tono de piel', pelo: 'Color de pelo' }[k]}">${{ piel: '<span>Piel</span>', pelo: '<span>Pelo</span>' }[k] ?? ''}${ROPERO[k].map((c) => `<button type="button" data-k="${k}" data-v="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div>`;
  caja.innerHTML = `<form><h2>${cambiar ? '¿Cómo te ves hoy?' : afuera ? '¡Llegaste a Villa Pega!' : 'Este es tu personaje'}</h2>${cambiar ? '' : `<p>${afuera ? `El pueblo de ${h(CONFIG.dueno)}. Firma el libro y recorre la isla a tu ritmo.` : 'Con él recorres el pueblo. Puedes cambiarlo cuando quieras en el libro de visitas.'}</p>`}<div class="yo"><img alt="" width="128" height="128"><div><input name="n" maxlength="30" placeholder="Tu nombre" aria-label="Tu nombre" value="${h(v.nombre ?? '')}" autocomplete="given-name">${puntos('color')}</div></div>${puntos('piel')}${puntos('pelo')}${[['prenda', 'Ropa'], ['gorro', 'Gorro'], ['accesorio', 'Lleva']].map(([k, t]) => `<div class="opc t" role="group" aria-label="${t}"><span>${t}</span>${ROPERO[k].map(([a, b]) => `<button type="button" data-k="${k}" data-v="${a}">${b}</button>`).join('')}${k === 'gorro' ? '<button type="button" data-largo="1">Pelo largo</button>' : ''}</div>`).join('')}${afuera && !cambiar ? `<div class="opc t" role="group" aria-label="Motivo de la visita">${['Busco quien haga mi proyecto', 'Reclutamiento', 'Soy del rubro', 'Curiosidad'].map((m) => `<button type="button" data-k="motivo" data-v="${m}">${m}</button>`).join('')}</div>${CONFIG.formulario ? `<p class="nota">Al entrar, ${h(CONFIG.dueno)} recibe tu nombre y el motivo de tu visita.</p>` : ''}` : ''}<button class="entrar" type="submit">${cambiar ? 'Listo' : 'Entrar'}</button>${afuera && !cambiar ? '<button class="solo" type="button">Pasar sin firmar</button>' : ''}</form>`;
  const f = caja.querySelector('form'), ver = () => { caja.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', v[b.dataset.k] === b.dataset.v)); caja.querySelector('[data-largo]').setAttribute('aria-pressed', v.largo); caja.querySelector('img').src = mundo.retratos(v).viajero; };
  const entrar = () => { caja.hidden = true; mundo.poner(v); $('#mapa').focus?.(); if (cambiar) return; if (afuera) { decir('timbal', v.nombre ? `¡Hola, ${v.nombre}! Pasa, mira y pregunta.` : '¡Bienvenido! Pasa, mira y pregunta.', 8); mundo.robots.timbal.saluda = 3; } else decir('tilin', `Hola${v.nombre ? `, ${v.nombre}` : ''}. Camina por donde quieras.`, 7); };
  f.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k) { v[b.dataset.k] = b.dataset.v; ver(); } if (b.dataset.largo) { v.largo = !v.largo; ver(); } if (b.classList.contains('solo')) { try { sessionStorage.setItem('villa-visto', '1'); } catch { /* sin sesión */ } entrar(); } };
  f.onsubmit = (e) => { e.preventDefault(); v.nombre = f.n.value.trim(); v.cuando = Date.now(); guardar((d) => { d.visita = v; }); if (afuera && !cambiar && CONFIG.formulario && v.nombre && !simula) fetch(CONFIG.formulario, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ asunto: 'Nueva visita en Villa Pega', nombre: v.nombre, motivo: v.motivo || 'Sin indicar' }) }).catch(() => {}); sonar('hola'); entrar(); }; caja.hidden = false; ver();
}

cuerpo.addEventListener('click', (e) => { const b = e.target.closest('[data-baja],[data-contrata]'); if (!b) return; if (b.dataset.baja) { const x = entregas[+b.dataset.baja]; bajar(x.nombre, x.blob); } else { crearTarea(`Contratar a ${b.dataset.contrata}`, { proyecto: 'Villa Pega' }); b.textContent = 'Anotado en la pizarra'; b.disabled = true; sonar('listo'); } });
function alternarRadio() { const s = radio(); mundo.estado.musica = s; $('#b-radio').setAttribute('aria-pressed', s); $('#b-radio').textContent = s ? 'Radio encendida' : 'Radio'; }

// --- Estado del pueblo ---
function refrescar() {
  const d = leer(), p = orden(d.tareas); mundo.anunciar(puede() ? 'Hoy' : 'Bienvenidos', puede() ? resumenCorto(d) : ['Recorre los proyectos', 'Deja una nota', 'Pide tu pasaporte']); mundo.clavar(p.map((t) => t.texto)); mundo.llenar(progreso(d.ahorro)); $('#estado').textContent = puede() ? saludo(d) : 'Estás en la Isla de Visitas';
  rotulos.forEach((r) => { if (r.id === 'pizarra') r.el.innerHTML = `Pizarra${p.length ? `<b>${p.length}</b>` : ''}`; if (r.id === 'buzon') r.el.innerHTML = `Buzón${entregas.length ? `<b>${entregas.length}</b>` : ''}`; });
}
let firma = ''; function huerto() { const r = leer().github.repos, f = JSON.stringify(r); if (f === firma) return; firma = f; mundo.plantar(r.map((x) => ({ nombre: x.nombre, salud: salud(x), alerta: (consejos(x)[0]?.peso ?? 0) >= 80 }))); }
const HORAS = [['real', 'Hora real'], ['dia', 'Día', 12], ['tarde', 'Tarde', 19.5], ['noche', 'Noche', 23]];
function ponerHora() { const m = HORAS.find((x) => x[0] === leer().ajustes.hora) ?? HORAS[0], a = new Date(); mundo.hora(m[2] ?? a.getHours() + a.getMinutes() / 60); $('#b-hora').textContent = m[1]; $('#b-hora').setAttribute('aria-label', `Hora del pueblo: ${m[1]}. Cambiar`); }

// Conversaciones sueltas basadas en lo que de verdad pasa.
function charla() {
  if (!puede()) { const [i, t] = [['pudu', '¿Te muestro los proyectos?'], ['timbal', '¿Tienes una idea dando vueltas?'], ['pudu', 'El que se pierde aquí, encuentra algo.'], ['timbal', 'Al otro lado del puente hay más vecinos.']][Math.floor(Math.random() * 4)]; if (abierto !== i) decir(i, t); return; }
  const d = leer(), p = orden(d.tareas), op = []; if (document.hidden) return;
  if (p[0]) op.push(['tilin', `¿Vemos «${p[0].texto.slice(0, 42)}${p[0].texto.length > 42 ? '…' : ''}»?`]); else op.push(['tilin', 'Pizarra limpia, corazón contento.']);
  const mal = d.github.repos.flatMap(consejos).sort((a, b) => b.peso - a.peso)[0]; op.push(['rama', mal ? `${mal.repo} necesita un poco de agua.` : d.github.repos.length ? 'Todo florece por aquí.' : 'Este huerto espera tus proyectos.']);
  const m = d.ahorro.metas.find((x) => x.juntado < x.monto); op.push(['chaucha', m ? `${m.nombre}: vamos en ${Math.round((m.juntado / m.monto) * 100)}%.` : 'Una meta chiquita también vale.']);
  op.push(['pixel', 'Qué linda luz hay ahora.'], ['lupa', 'Me falta leer un estante.'], ['tasa', d.tarifa.proyecto ? `¿Enviaste la cotización de ${d.tarifa.proyecto}?` : '¿Cuánto vale una hora tuya?']);
  const pr = d.suscripciones.map((s) => [proximo(s), s.nombre]).sort()[0]; op.push(['gotera', pr ? `Lo próximo que se cobra es ${pr[1]}.` : '¿Ninguna suscripción? No te creo.'], ['cuota', 'Pagar el total es mi deporte favorito.'], ['telon', 'Hoy me quedó lindo el atardecer.'], ['migas', 'Paso a paso, pedazo a pedazo.'], ['birrete', 'Un buen verbo abre puertas.'], ['byte', 'Practice makes progress!']);
  if (Math.random() < 0.6) { const l = Object.keys(EQUIPO).filter((i) => i !== abierto && Math.hypot(mundo.robots[i].x - mundo.vista.x, mundo.robots[i].z - mundo.vista.z) < 16); if (Math.random() < 0.18) { decir('wilson', maullido(), 3); return; } if (l.length) { decir(l[Math.floor(Math.random() * l.length)], dicho(), 5.5); return; } }
  if (mundo.sueno()) op.push(['lupa', 'Ya es tarde. ¿Descansamos?']); const [id, t] = op[Math.floor(Math.random() * op.length)]; if (abierto !== id) decir(id, t);
}

async function empezar() {
  try { await Promise.race([Promise.all(['800 40px Nunito', '700 25px Nunito'].map((f) => document.fonts.load(f))), new Promise((r) => setTimeout(r, 2500))]); } catch { /* sigue con la fuente del sistema */ }
  yo = await P.identidad();
  mundo = crearMundo($('#mapa'), { ropa: leer().visita ?? {}, tocar: (que, dato) => OBJETOS[que]?.(dato), alFallar: () => fallar('Se perdió el contexto gráfico') }); caras = mundo.retratos();
  if (location.search.includes('revision')) globalThis.villa = mundo;
  for (const id in EQUIPO) { const g = document.createElement('div'); g.className = 'globo'; flot.append(g); globos[id] = { el: g, hasta: 0 }; }
  const rotular = (o, t, clase, f) => { const el = document.createElement('button'); el.type = 'button'; el.className = `rotulo ${clase}`; el.style.visibility = 'hidden'; el.textContent = t; el.onclick = f; flot.append(el); rotulos.push({ ...o, el }); return el; };
  for (const [id, t, pos] of [['pizarra', 'Pizarra', [-5.7, 3.6, -2.6]], ['tablon', 'Mi día', [0, 5, -5.6]], ['buzon', 'Buzón', [-4.7, 2.3, 3.7]], ['radio', 'Radio', [4.9, 2.0, 3.6]], ['cafe', 'Café', [5.9, 3.2, -2.6]], ['chiva', 'La chiva', [10.9, 3.4, -2.2]], ['aviso', 'Se busca', [8.4, 2.5, 6.6]], ['casaWilson', 'Casa de Wilson', [5.2, 2.6, 12.6]], ['aduana', 'Aduana', [3.1, 3.4, 36.9]], ['buzonVisitas', 'Deja una nota', [3.7, 2.6, 54.4]], ['libro', 'Libro de visitas', [-3.7, 1.9, 54.4]], ['bote', 'El barco', [2.7, 2.6, 59.3]]]) rotular({ id, pos }, t, '', () => OBJETOS[id]());
  { const g = document.createElement('div'); g.className = 'globo'; flot.append(g); globos.wilson = { el: g, hasta: 0 }; rotular({ wilson: true }, 'Wilson', 'nombre', () => OBJETOS.jugarWilson()); } $('#estado').onclick = () => (puede() ? OBJETOS.tablon() : OBJETOS.aduana());
  for (const [k, b] of Object.entries(BARRIOS)) { rotular({ barrio: k, pos: k === 'vida' ? [20, 0.5, 5] : [b.vista[0], 0.5, b.vista[1] + 1.5] }, b.nombre, 'barrio', () => verBarrio(k)).style.setProperty('--b', b.hondo); b.robots.forEach((r) => rotular({ robot: r, pos: [OFICINAS[r].x, 2, OFICINAS[r].z] }, EQUIPO[r].nombre, 'nombre', () => abrir(r))); const t = document.createElement('button'); t.type = 'button'; t.dataset.b = k; t.textContent = b.corto; t.style.setProperty('--b', b.color); t.setAttribute('aria-pressed', false); t.onclick = () => verBarrio(k); $('#barrios').append(t); }
  $('#p-cerrar').onclick = () => cerrar(); $('#b-mapa').onclick = () => { if (abierto) cerrar(false); if (modo !== 'seguir') volverAMi(); else { mundo.volar('mapa'); ponerModo('mapa'); } }; $('#b-radio').onclick = alternarRadio; $('#b-hora').onclick = () => { const i = HORAS.findIndex((x) => x[0] === leer().ajustes.hora); guardar((d) => { d.ajustes.hora = HORAS[(i + 1) % 4][0]; }); ponerHora(); }; conectarMandos();
  // Soltar un archivo en cualquier parte se lo entrega al robot que corresponde.
  addEventListener('dragover', (e) => { e.preventDefault(); panel.classList.add('encima'); }); addEventListener('dragleave', (e) => { if (!e.relatedTarget) panel.classList.remove('encima'); });
  addEventListener('drop', (e) => { e.preventDefault(); panel.classList.remove('encima'); const f = e.dataTransfer.files; if (!f.length) return; if (!puede()) return; if (!sesion?.soltar) abrir(f[0].type.startsWith('image/') ? 'pixel' : 'lupa'); sesion.soltar(f); });
  mundo.enCadaCuadro(ubicar); alCambiar(() => { refrescar(); huerto(); }); refrescar(); huerto(); ponerHora(); setInterval(ponerHora, 120000); setInterval(charla, 9000); vigilar((t) => { sonar('campana'); mundo.robots.tilin.trabajar(false); mundo.robots.tilin.celebrar(); decir('tilin', t ? `¡25 minutos en «${t.slice(0, 40)}»! Toma un descanso.` : '¡25 minutos! Toma un descanso.', 12); });
  mundo.abrirPaso(puede()); puede() ? mundo.iniciar(0.2, 3.3) : mundo.iniciar(0, 55.6); aplicarPase();
  setTimeout(() => { $('#carga').classList.add('fuera'); let visto = leer().visita; try { visto ||= sessionStorage.getItem('villa-visto'); } catch { /* sin sesión */ } if (!visto) bienvenida(); else { decir(puede() ? 'wilson' : 'timbal', puede() ? 'Miau. *te estaba esperando*' : 'Qué bueno verte de nuevo.', 6); if (puede() && leer().ultimoDia !== hoy()) setTimeout(() => { if (!abierto && !mundo.aBordo) OBJETOS.tablon(); }, 1400); } if (yo.aviso === 'nuevo') { sonar('campana'); decir('timbal', `¡Pasaporte al día, ${yo.nombre}! Cruza cuando quieras.`, 9); } if (yo.aviso === 'vencido' || yo.aviso === 'invalido') OBJETOS.aduana(); }, 500);
}
empezar().catch(fallar);

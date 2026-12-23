import { leer, guardar, alCambiar, entregas, bajar, respaldo, restaurar, crearTarea, h, hoy } from './datos.js';
import { EQUIPO } from './robots.js';
import { crearMundo } from './mundo.js';
import { radio, sonar } from './sonido.js';
import foto from './oficios/foto.js';
import texto from './oficios/texto.js';
import ahorro, { progreso } from './oficios/ahorro.js';
import tarifa from './oficios/tarifa.js';
import github, { consejos, salud } from './oficios/github.js';
import tareas, { orden, saludo, vigilar } from './oficios/tareas.js';

const OFICIOS = { pixel: foto, rama: github, lupa: texto, chaucha: ahorro, tasa: tarifa, tilin: tareas };
const VACANTES = [
  ['Pancha', 'Clientes y propuestas', 'Sigue cada postulación de Workana: enviada, respondida o ganada. Avisa cuándo insistir.'],
  ['Notario Timbre', 'Documentos', 'Convierte una cotización en un PDF ordenado, con tus datos y condiciones.'],
  ['Faro', 'Vigilancia de sitios', 'Revisa que tus páginas publicadas sigan abriendo y te avisa si una se cae.'],
  ['Pregón', 'Difusión', 'Arma con plantillas la publicación de un proyecto terminado para LinkedIn y tu README.'],
  ['Candado', 'Privacidad', 'Tapa datos en capturas y borra la ubicación oculta de tus fotos antes de compartirlas.'],
  ['Profe Tiza', 'Estudio', 'Transforma tus apuntes de clases en tarjetas para repasar.'],
];
const $ = (s) => document.querySelector(s), panel = $('#panel'), cuerpo = $('#p-cuerpo'), voz = $('#p-voz');
let mundo, abierto = null, sesion = null, caras = {}, foco;

function fallar(e) { console.error(e); const c = $('#carga'); c.classList.remove('fuera'); c.innerHTML = '<b>Villa Pega</b><span>No pude dibujar el pueblo aquí. Prueba con otro navegador o activa la aceleración gráfica.</span>'; }

// --- Globos y rótulos sobre el mapa ---
const flot = $('#flotantes'), globos = {}, rotulos = [];
function decir(id, t, seg = 4.5) { const g = globos[id]; g.el.textContent = t; g.hasta = performance.now() + seg * 1000; if (abierto === id) voz.textContent = t; }
const manejo = (id) => { const r = mundo.robots[id]; return { decir: (t) => decir(id, t), trabajar: (s) => r.trabajar(s), celebrar: () => { r.celebrar(); sonar('listo'); }, entregar: () => { r.entregar(); sonar('listo'); }, moneda: () => sonar('moneda') }; };
function ubicar() {
  const [w, alto] = mundo.tamano(), t = performance.now(), chico = w < 760, tope = abierto && chico ? alto * 0.36 : alto - 30;
  for (const id in globos) { const g = globos[id], p = mundo.robots[id].cabezaEn(mundo.camara, w, alto), ve = t < g.hasta && p.ve && p.y < tope && p.y > 60; g.el.classList.toggle('ve', ve); if (ve) { const mw = g.el.offsetWidth / 2 + 8; g.el.style.transform = `translate(${Math.min(w - mw, Math.max(mw, p.x))}px,${p.y - 10}px) translate(-50%,-100%)`; } }
  for (const r of rotulos) { const p = mundo.punto(...r.pos), ve = p.ve && !(abierto && (chico || p.x > w - 470)) && p.y > 100 && p.y < alto - 125; r.el.style.opacity = ve ? 1 : 0; r.el.style.visibility = ve ? '' : 'hidden'; r.el.style.transform = `translate(${p.x}px,${p.y}px) translate(-50%,-50%)`; }
}

// --- Panel ---
function vestir(c) { for (const [k, v] of [['--c', c.color], ['--hondo', c.hondo], ['--tenue', c.tenue]]) panel.style.setProperty(k, v); }
function abrir(id, extra) {
  cerrar(false); foco ??= document.activeElement; abierto = id; const c = EQUIPO[id]; vestir(c);
  $('#p-cara').src = caras[id]; $('#p-cara').hidden = false; $('#p-nombre').textContent = c.nombre; $('#p-oficio').textContent = c.oficio; panel.hidden = false; cuerpo.scrollTop = 0; document.body.classList.add('con-panel');
  document.querySelectorAll('#equipo button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === id)); $('#b-mapa').classList.remove('oculto');
  mundo.llamar(id); mundo.volar(id); sonar('hola'); cuerpo.replaceChildren(); const raiz = document.createElement('div'); cuerpo.append(raiz); sesion = OFICIOS[id].abrir(raiz, manejo(id), extra) ?? {};
  decir(id, id === 'tilin' ? saludo() : c.saluda[Math.floor(Math.random() * c.saluda.length)]); panel.focus({ preventScroll: true });
}
function abrirObjeto(punto, titulo, bajada, frase, html) {
  cerrar(false); foco ??= document.activeElement; abierto = 'objeto'; mundo.estado.punto = true; vestir(EQUIPO.tilin); $('#p-cara').hidden = true; $('#p-nombre').textContent = titulo; $('#p-oficio').textContent = bajada; voz.textContent = frase;
  panel.hidden = false; cuerpo.innerHTML = html; cuerpo.scrollTop = 0; document.body.classList.add('con-panel'); $('#b-mapa').classList.remove('oculto'); mundo.volar(punto); panel.focus({ preventScroll: true });
}
function cerrar(volver = true) {
  if (abierto) { sesion?.cerrar?.(); sesion = null; if (EQUIPO[abierto]) mundo.soltar(abierto); abierto = null; mundo.estado.punto = false; panel.hidden = true; cuerpo.replaceChildren(); document.body.classList.remove('con-panel'); document.querySelectorAll('#equipo button').forEach((b) => b.setAttribute('aria-pressed', false)); }
  if (volver) { mundo.volar(null); $('#b-mapa').classList.add('oculto'); foco?.focus?.({ preventScroll: true }); foco = null; }
}

// --- Objetos del pueblo ---
const OBJETOS = {
  pizarra: () => { abrir('tilin'); mundo.volar('pizarra'); }, campanilla: () => { sonar('campana'); if (abierto !== 'tilin') abrir('tilin'); },
  alcancia: () => { sonar('moneda'); if (abierto !== 'chaucha') abrir('chaucha'); const p = progreso(leer().ahorro); decir('chaucha', leer().ahorro.metas.length ? `La alcancía va en ${Math.round(p * 100)}%.` : 'Está vacía. Crea una meta y la llenamos.'); },
  repo: (n) => abrir('rama', { repo: n }), oficina: (id) => abierto !== id && abrir(id), robot: (id) => (abierto === id ? (mundo.robots[id].celebrar(), sonar('hola')) : abrir(id)),
  fuente: () => { mundo.salpicar(); sonar('agua'); const id = Object.keys(EQUIPO)[Math.floor(Math.random() * 6)]; if (abierto !== id) decir(id, '¡Pide un deseo!', 3); },
  radio: () => alternarRadio(),
  cafe: () => { sonar('agua'); mundo.cafe(); const ids = Object.keys(EQUIPO).filter((i) => mundo.robots[i].lugar === 'plaza').slice(-2); ids.forEach((i, k) => setTimeout(() => decir(i, ['Ya era hora de un cafecito.', '¡Yo invito!'][k % 2], 4), 500 + k * 900)); if (!abierto) mundo.volar('plaza'), $('#b-mapa').classList.remove('oculto'); },
  buzon() {
    const d = leer(); abrirObjeto('buzon', 'Buzón', 'Trabajos entregados', entregas.length ? 'Esto se entregó en esta visita.' : 'Cuando un robot termine algo, llegará aquí.',
      `${entregas.map((e, i) => `<div class="entrega">${e.blob.type.startsWith('image/') ? `<img src="${e.url}" alt="">` : ''}<span>${h(e.nombre)}</span><button type="button" data-baja="${i}">Bajar</button></div>`).join('')}<p class="nota">Los archivos se borran al cerrar la página. En total el equipo ha entregado ${d.entregadas}.</p>
       <h3>Respaldo del pueblo</h3><p>Tareas, metas y tarifas viven solo en este navegador. Guarda una copia si vas a cambiar de equipo.</p><div class="fila"><button class="principal" type="button" id="r-g">Guardar copia</button><button type="button" id="r-c">Cargar copia</button><input class="oculto" type="file" accept="application/json,.json"></div>`);
    const f = cuerpo.querySelector('input'); cuerpo.querySelector('#r-g').onclick = () => bajar(`villa-pega-${hoy()}.json`, new Blob([respaldo()], { type: 'application/json' })); cuerpo.querySelector('#r-c').onclick = () => f.click(); f.onchange = async () => { try { restaurar(await f.files[0].text()); voz.textContent = 'Todo volvió a su lugar.'; } catch (e) { voz.textContent = e instanceof SyntaxError ? 'Ese archivo no es un respaldo de Villa Pega.' : e.message; } };
  },
  aviso() { abrirObjeto('aviso', 'Se busca robot', 'Próximas contrataciones', '¿A quién te gustaría contratar primero?', VACANTES.map(([n, o, d]) => `<div class="vacante"><h3>${n}</h3><b>${o}</b><p>${d}</p><button type="button" data-contrata="${n}">Lo quiero en el equipo</button></div>`).join('')); },
};
cuerpo.addEventListener('click', (e) => { const b = e.target.closest('[data-baja],[data-contrata]'); if (!b) return; if (b.dataset.baja) { const x = entregas[+b.dataset.baja]; bajar(x.nombre, x.blob); } else { crearTarea(`Contratar a ${b.dataset.contrata}`, { proyecto: 'Villa Pega' }); b.textContent = 'Anotado en la pizarra'; b.disabled = true; sonar('listo'); } });
function alternarRadio() { const s = radio(); mundo.estado.musica = s; $('#b-radio').setAttribute('aria-pressed', s); $('#b-radio').textContent = s ? 'Radio encendida' : 'Radio'; }

// --- Estado del pueblo ---
function refrescar() {
  const d = leer(), p = orden(d.tareas); mundo.clavar(p.map((t) => t.texto)); mundo.llenar(progreso(d.ahorro)); $('#estado').textContent = saludo(d);
  rotulos.forEach((r) => { if (r.id === 'pizarra') r.el.innerHTML = `Pizarra${p.length ? `<b>${p.length}</b>` : ''}`; if (r.id === 'buzon') r.el.innerHTML = `Buzón${entregas.length ? `<b>${entregas.length}</b>` : ''}`; });
}
let firma = ''; function huerto() { const r = leer().github.repos, f = JSON.stringify(r); if (f === firma) return; firma = f; mundo.plantar(r.map((x) => ({ nombre: x.nombre, salud: salud(x), alerta: (consejos(x)[0]?.peso ?? 0) >= 80 }))); }
const HORAS = [['real', 'Hora real'], ['dia', 'Día', 12], ['tarde', 'Tarde', 19.5], ['noche', 'Noche', 23]];
function ponerHora() { const m = HORAS.find((x) => x[0] === leer().ajustes.hora) ?? HORAS[0], a = new Date(); mundo.hora(m[2] ?? a.getHours() + a.getMinutes() / 60); $('#b-hora').textContent = m[1]; $('#b-hora').setAttribute('aria-label', `Hora del pueblo: ${m[1]}. Cambiar`); }

// Conversaciones sueltas basadas en lo que de verdad pasa.
function charla() {
  const d = leer(), p = orden(d.tareas), op = []; if (document.hidden) return;
  if (p[0]) op.push(['tilin', `¿Vemos «${p[0].texto.slice(0, 42)}${p[0].texto.length > 42 ? '…' : ''}»?`]); else op.push(['tilin', 'Pizarra limpia, corazón contento.']);
  const mal = d.github.repos.flatMap(consejos).sort((a, b) => b.peso - a.peso)[0]; op.push(['rama', mal ? `${mal.repo} necesita un poco de agua.` : d.github.repos.length ? 'Todo florece por aquí.' : 'Este huerto espera tus proyectos.']);
  const m = d.ahorro.metas.find((x) => x.juntado < x.monto); op.push(['chaucha', m ? `${m.nombre}: vamos en ${Math.round((m.juntado / m.monto) * 100)}%.` : 'Una meta chiquita también vale.']);
  op.push(['pixel', 'Qué linda luz hay ahora.'], ['lupa', 'Me falta leer un estante.'], ['tasa', d.tarifa.proyecto ? `¿Enviaste la cotización de ${d.tarifa.proyecto}?` : '¿Cuánto vale una hora tuya?']);
  if (mundo.sueno()) op.push(['lupa', 'Ya es tarde. ¿Descansamos?']); const [id, t] = op[Math.floor(Math.random() * op.length)]; if (abierto !== id) decir(id, t);
}

async function empezar() {
  try { await Promise.race([Promise.all(['800 40px Nunito', '700 25px Nunito'].map((f) => document.fonts.load(f))), new Promise((r) => setTimeout(r, 2500))]); } catch { /* sigue con la fuente del sistema */ }
  mundo = crearMundo($('#mapa'), { tocar: (que, dato) => OBJETOS[que]?.(dato), alFallar: () => fallar('Se perdió el contexto gráfico') }); caras = mundo.retratos();
  for (const id in EQUIPO) {
    const c = EQUIPO[id], b = document.createElement('button'); b.type = 'button'; b.dataset.id = id; b.setAttribute('aria-pressed', false); b.style.setProperty('--tenue', c.tenue); b.innerHTML = `<img src="${caras[id]}" alt="" width="58" height="58">${c.nombre}<small>${{ pixel: 'Fotos', rama: 'GitHub', lupa: 'Leer texto', chaucha: 'Finanzas', tasa: 'Cobrar', tilin: 'Tareas' }[id]}</small>`; b.onclick = () => (abierto === id ? cerrar() : abrir(id)); $('#equipo').append(b);
    const g = document.createElement('div'); g.className = 'globo'; flot.append(g); globos[id] = { el: g, hasta: 0 };
  }
  for (const [id, t, pos] of [['pizarra', 'Pizarra', [-9.6, 3.5, -0.3]], ['buzon', 'Buzón', [-3.2, 2.3, 0.6]], ['radio', 'Radio', [3.1, 2.0, 0.5]], ['cafe', 'Café', [9.2, 3.2, -0.5]], ['aviso', 'Se busca', [16.2, 2.5, 1.6]]]) { const el = document.createElement('button'); el.type = 'button'; el.className = 'rotulo'; el.textContent = t; el.onclick = () => OBJETOS[id](); flot.append(el); rotulos.push({ id, el, pos }); }
  $('#p-cerrar').onclick = $('#b-mapa').onclick = () => cerrar(); $('#b-radio').onclick = alternarRadio; $('#b-hora').onclick = () => { const i = HORAS.findIndex((x) => x[0] === leer().ajustes.hora); guardar((d) => { d.ajustes.hora = HORAS[(i + 1) % 4][0]; }); ponerHora(); };
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && abierto) cerrar(); });
  // Soltar un archivo en cualquier parte se lo entrega al robot que corresponde.
  addEventListener('dragover', (e) => { e.preventDefault(); panel.classList.add('encima'); }); addEventListener('dragleave', (e) => { if (!e.relatedTarget) panel.classList.remove('encima'); });
  addEventListener('drop', (e) => { e.preventDefault(); panel.classList.remove('encima'); const f = e.dataTransfer.files; if (!f.length) return; if (!sesion?.soltar) abrir(f[0].type.startsWith('image/') ? 'pixel' : 'lupa'); sesion.soltar(f); });
  mundo.enCadaCuadro(ubicar); alCambiar(() => { refrescar(); huerto(); }); refrescar(); huerto(); ponerHora(); setInterval(ponerHora, 120000); setInterval(charla, 11000); vigilar((t) => { sonar('campana'); mundo.robots.tilin.trabajar(false); mundo.robots.tilin.celebrar(); decir('tilin', t ? `¡25 minutos en «${t.slice(0, 40)}»! Toma un descanso.` : '¡25 minutos! Toma un descanso.', 12); });
  mundo.iniciar(); setTimeout(() => { $('#carga').classList.add('fuera'); decir('tilin', leer().tareas.length ? saludo() : 'Hola, soy Tilín. Toca a cualquiera y te ayudamos.', 8); mundo.robots.tilin.saluda = 3; }, 500);
}
empezar().catch(fallar);

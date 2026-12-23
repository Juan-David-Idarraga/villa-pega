// Memoria del pueblo. Todo queda en este navegador; nada se envía a ningún servidor.
const CLAVE = 'villa-pega-v1';
const VACIO = {
  tareas: [], entregadas: 0, riegos: 0,
  github: { usuario: '', repos: [], revisado: null },
  ahorro: { ingreso: 0, gastos: [], metas: [], movimientos: [] },
  tarifa: {}, ajustes: { hora: 'real' }, dolar: 950,
  suscripciones: [], tarjetas: [], curriculum: null, ingles: { sesiones: [] }, visita: null, rutina: [], ideas: [], wilson: { mimos: 0 }, ultimoDia: '', postulaciones: [], descartadas: [], clientes: [], contactos: {}, zona: null,
};
let datos = structuredClone(VACIO);
try { const g = JSON.parse(localStorage.getItem(CLAVE)); if (g) datos = { ...datos, ...g, ahorro: { ...datos.ahorro, ...g.ahorro }, github: { ...datos.github, ...g.github } }; } catch { /* sin almacenamiento */ }

const oyentes = new Set();
export const leer = () => datos;
export function guardar(cambio) {
  cambio?.(datos);
  try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch { /* modo privado */ }
  oyentes.forEach((f) => f(datos));
}
export const alCambiar = (f) => { oyentes.add(f); return () => oyentes.delete(f); };
export const respaldo = () => JSON.stringify(datos, null, 2);
export function restaurar(texto) {
  const g = JSON.parse(texto);
  if (!Array.isArray(g?.tareas) || !g.ahorro) throw new Error('Ese archivo no es un respaldo de Villa Pega.');
  datos = { ...structuredClone(VACIO), ...g }; guardar();
}

export const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
export function crearTarea(texto, extra = {}) {
  if (datos.tareas.some((t) => !t.hecha && t.texto === texto)) return false;
  guardar((d) => d.tareas.unshift({ id: id(), texto, proyecto: '', fecha: '', hecha: false, creada: Date.now(), ...extra }));
  return true;
}
export const hoy = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

// Entregas de esta visita: viven en memoria y se pueden volver a bajar desde el buzón.
export const entregas = [];
export function entregar(nombre, blob) {
  entregas.unshift({ nombre, blob, url: URL.createObjectURL(blob), hora: new Date() });
  if (entregas.length > 30) URL.revokeObjectURL(entregas.pop().url);
  guardar((d) => d.entregadas++);
}
// En la vista previa de Claude las descargas pasan por su propio permiso; en la web normal, por un enlace.
let descargas = null; globalThis.claude?.use?.('downloads').then((d) => { descargas = d; }, () => {});
export async function bajar(nombre, blob) {
  if (descargas) { try { await descargas.save({ filename: nombre, data: blob }); } catch { /* la persona prefirió no guardar */ } return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nombre; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 20000);
}

// --- Utilidades de interfaz compartidas ---
// Lo último que recortó Pixel queda en la mesa para que Telón le ponga fondo.
export const mesa = { recorte: null, nombre: '' };
export const pesos = (n) => (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString('es-CL');
export const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const numero = (v) => Number(String(v).replace(/[^\d-]/g, '')) || 0;
export async function copiar(texto, boton) { try { await navigator.clipboard.writeText(texto); const a = boton.textContent; boton.textContent = 'Copiado'; setTimeout(() => { boton.textContent = a; }, 1500); } catch { boton.textContent = 'Selecciona y copia a mano'; } }
// Los campos de dinero muestran puntos de miles mientras se escribe.
export function dinero(raiz) { raiz.addEventListener('input', (e) => { const i = e.target; if (!i.matches?.('[data-dinero]')) return; const n = numero(i.value); i.value = n ? n.toLocaleString('es-CL') : ''; }); }

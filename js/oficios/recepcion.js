import { leer, h } from '../datos.js';
import { CONFIG } from '../config.js';
import { mandar } from '../mensajes.js';
const QUE = ['Sitio web', 'Tienda o catálogo', 'App móvil', 'Sistema de ventas', 'Panel de datos', 'Automatizar algo', 'Aún no lo sé'];
export default {
  abrir(raiz, robot) {
    const v = leer().visita ?? {};
    raiz.innerHTML = `<p>${v.nombre ? `¡Hola, ${h(v.nombre)}! ` : ''}Cuéntame qué necesitas y te armo un resumen para ${h(CONFIG.dueno)}. Toma un minuto.</p>
      <form><h3>¿Qué quieres construir?</h3><div class="chips">${QUE.map((q) => `<button type="button" data-q="${q}" aria-pressed="false">${q}</button>`).join('')}</div>
      <label class="campo">Cuéntame un poco<textarea name="d" rows="4" required maxlength="900" placeholder="Tengo una panadería y quiero que me hagan pedidos por internet…"></textarea></label>
      <div class="dos"><label class="campo">¿Para cuándo?<select name="p"><option>Sin apuro</option><option>En 1 a 3 meses</option><option>Este mes</option><option>Es urgente</option></select></label><label class="campo">Presupuesto<select name="m"><option>Quiero que me orienten</option><option>Hasta $300.000</option><option>$300.000 a $800.000</option><option>$800.000 a $2.000.000</option><option>Más de $2.000.000</option></select></label>
      <label class="campo">Tu nombre<input name="n" required maxlength="60" value="${h(v.nombre ?? '')}" autocomplete="name"></label><label class="campo">Cómo te contacto<input name="c" required maxlength="80" placeholder="Correo o teléfono"></label></div>
      <button class="principal ancho" type="submit">Preparar mi mensaje</button></form><div id="r-e"></div>
      <h3>También puedes</h3><div class="fila"><button type="button" data-ir="pudu">Ver proyectos</button><button type="button" data-ob="buzonVisitas">Dejar una nota</button><button type="button" data-ob="aduana">Pedir pasaporte</button></div>`;
    let q = ''; raiz.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.q) { q = b.dataset.q; raiz.querySelectorAll('[data-q]').forEach((x) => x.setAttribute('aria-pressed', x === b)); } if (b.dataset.ir) robot.pasar(b.dataset.ir); if (b.dataset.ob) robot.objeto(b.dataset.ob); };
    raiz.querySelector('form').onsubmit = (e) => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); mandar(raiz.querySelector('#r-e'), `Proyecto de ${f.n}`, `Hola ${CONFIG.dueno}, soy ${f.n}. Vengo de Villa Pega.\n\nNecesito: ${q || 'orientación'}\n${f.d.trim()}\n\nPlazo: ${f.p}\nPresupuesto: ${f.m}\nMi contacto: ${f.c}`, () => robot.celebrar()); robot.decir('¡Tilín! Resumen listo. Solo falta enviarlo.'); };
    return {};
  },
};

import { h } from '../datos.js';
import { PROYECTOS } from '../proyectos.js';
import { CONFIG } from '../config.js';
export default {
  abrir(raiz, robot, { proyecto } = {}) {
    let n = proyecto ? PROYECTOS.findIndex((p) => p.id === proyecto) : -1;
    function pintar(mover) {
      if (n < 0) { raiz.innerHTML = `<p>Te muestro lo que ${h(CONFIG.dueno)} ha construido. Puedo llevarte uno por uno, o eliges tú.</p><button type="button" class="principal ancho" data-n="0">Empezar el recorrido</button><div class="galeria">${PROYECTOS.map((p, i) => `<button type="button" data-n="${i}"><img src="img/${p.id}-1.webp" alt="" loading="lazy"><b>${h(p.nombre)}</b><span>${h(p.tipo)}</span></button>`).join('')}</div><div class="fila"><a class="boton" href="${CONFIG.portafolio}" target="_blank" rel="noreferrer">Portafolio completo</a><a class="boton" href="${CONFIG.github}" target="_blank" rel="noreferrer">GitHub</a><a class="boton" href="${CONFIG.linkedin}" target="_blank" rel="noreferrer">LinkedIn</a></div>`; return; }
      const p = PROYECTOS[n]; if (mover) robot.llevar(p.id);
      raiz.innerHTML = `<p class="nota corta">${n + 1} de ${PROYECTOS.length}</p><h3 class="grande">${h(p.nombre)}</h3><p class="nota corta">${h(p.tipo)} · ${h(p.estado)}</p><div class="fotos">${[1, 2, 3].map((i) => `<img src="img/${p.id}-${i}.webp" alt="${h(p.nombre)}, vista ${i}" loading="lazy">`).join('')}</div><p>${h(p.texto)}</p><p class="consejo"><b>El desafío.</b> ${h(p.reto)}</p><p class="pista">${p.tec.map((t) => `<span class="ficha">${h(t)}</span>`).join('')}</p>${p.enlace ? `<a class="boton" href="${p.enlace}" target="_blank" rel="noreferrer">Abrir el sitio</a>` : ''}<div class="fila fin"><button type="button" data-n="${n - 1}">${n ? 'Anterior' : 'Volver'}</button>${n + 1 < PROYECTOS.length ? `<button type="button" class="principal" data-n="${n + 1}">Siguiente</button>` : '<button type="button" class="principal" data-t="1">Quiero algo así</button>'}</div><button type="button" class="ancho" data-c="1">Quedarme explorando por aquí</button>`;
      robot.decir(['Da hambre solo mirarlo.', 'Mi favorito: ayuda a que vuelvan a casa.', 'Aquí manda la fotografía.', 'Pura velocidad de mostrador.', 'Este ya está en línea. Puedes abrirlo.', 'Del campo al teléfono.'][n]);
    }
    raiz.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.n) { n = +b.dataset.n; pintar(true); raiz.parentElement.scrollTop = 0; } if (b.dataset.t) robot.pasar('timbal'); if (b.dataset.c) robot.cerrar(); };
    pintar(false); return {};
  },
};

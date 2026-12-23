// Pasaportes firmados con la llave del dueño. El sitio solo conoce la parte pública, así que nadie puede fabricar uno.
// Es una puerta de cortesía: controla quién usa el pueblo, pero no guarda secretos (el código del sitio es público).
import { CONFIG } from './config.js';
const LLAVE = 'villa-pega-llave', PASE = 'villa-pega-pase', ALG = { name: 'ECDSA', namedCurve: 'P-256' }, FIRMA = { name: 'ECDSA', hash: 'SHA-256' };
const b64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), un = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const aTexto = (o) => b64(new TextEncoder().encode(JSON.stringify(o))), deTexto = (s) => JSON.parse(new TextDecoder().decode(un(s)));
const lee = (k) => { try { return localStorage.getItem(k); } catch { return null; } }, pon = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); return true; } catch { return false; } };

export const llavePropia = () => { try { return JSON.parse(lee(LLAVE)); } catch { return null; } };
export const publica = (j) => (j ? `${j.x}.${j.y}` : '');
export async function crearLlave() { const k = await crypto.subtle.generateKey(ALG, true, ['sign', 'verify']), j = await crypto.subtle.exportKey('jwk', k.privateKey), v = { kty: j.kty, crv: j.crv, x: j.x, y: j.y, d: j.d }; if (!pon(LLAVE, JSON.stringify(v))) throw new Error('Este navegador no me deja guardar la llave.'); return v; }
export async function traerLlave(texto) { let j; try { j = JSON.parse(texto); await crypto.subtle.importKey('jwk', j, ALG, false, ['sign']); } catch { throw new Error('Ese archivo no es una llave de Villa Pega.'); } pon(LLAVE, JSON.stringify(j)); return j; }

export async function verificar(pase, conPublica = CONFIG.llavePublica) {
  try { const [d, f] = pase.trim().split('.'), [x, y] = conPublica.split('.'), k = await crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', x, y }, ALG, false, ['verify']); if (!(await crypto.subtle.verify(FIRMA, k, un(f), new TextEncoder().encode(d)))) return null; const v = deTexto(d); if (v.h && v.h < Date.now()) return { ...v, vencido: true }; if (CONFIG.revocados.includes(v.c)) return null; return v; } catch { return null; }
}
export async function firmar({ nombre, dias }) { const j = llavePropia(); if (!j) throw new Error('Primero crea tu llave.'); const d = aTexto({ n: nombre, h: dias ? Date.now() + dias * 864e5 : 0, c: Math.random().toString(36).slice(2, 8) }), k = await crypto.subtle.importKey('jwk', j, ALG, false, ['sign']); return `${d}.${b64(await crypto.subtle.sign(FIRMA, k, new TextEncoder().encode(d)))}`; }
export const guardarPase = (p) => pon(PASE, p);
export const enlaceDe = (p) => `${location.origin}${location.pathname}#pase=${p}`;
export const solicitud = (o) => 'VP1.' + aTexto(o);
export function leerSolicitud(t) { const m = t.match(/VP1\.([\w-]+)/); if (!m) return null; try { return deTexto(m[1]); } catch { return null; } }

// Quién eres: dueño, vecino con pasaporte o visita. Sin llave configurada el pueblo está abierto.
export async function identidad() {
  let aviso = ''; const m = location.hash.match(/pase=([\w.-]+)/); if (m) { const v = await verificar(m[1]); if (v && !v.vencido) { guardarPase(m[1]); aviso = 'nuevo'; } else aviso = v?.vencido ? 'vencido' : 'invalido'; try { history.replaceState(null, '', location.pathname + location.search); } catch { /* visor sin historial */ } }
  if (!CONFIG.llavePublica) return { rol: 'abierto', puede: true, aviso: '' };
  if (publica(llavePropia()) === CONFIG.llavePublica) return { rol: 'dueno', puede: true, aviso };
  const v = lee(PASE) ? await verificar(lee(PASE)) : null; if (v && !v.vencido) return { rol: 'vecino', puede: true, nombre: v.n, hasta: v.h, aviso }; return { rol: 'visita', puede: false, aviso: aviso || (v?.vencido ? 'vencido' : '') };
}

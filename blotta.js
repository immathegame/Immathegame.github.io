// Olika sätt att blotta ett kort. Varje funktion får kortet och vad som händer när det är framme,
// och lämnar tillbaka en funktion som visar kortet direkt.
import { duk, vibrera } from './stamning.js';
function el(k, text = '', tagg = 'div') { const e = document.createElement(tagg); e.className = k; e.textContent = text; if (tagg === 'button') e.type = 'button'; return e; }
const synlig = r => r.classList.remove('dolt');
function avsluta(lager, klart, tid = 550) { let gjort = false; return () => { if (gjort) return; gjort = true; lager.classList.add('borta'); vibrera(35); setTimeout(() => lager.remove(), tid); klart(); }; }
const halvor = l => ['v', 'h'].map(s => { const e = el('tyg ' + s); l.append(e); return e; });

function imma(ruta, klart) { const bort = duk(ruta, klart); ruta.querySelector('canvas').addEventListener('pointerdown', () => synlig(ruta), { once: true }); return bort; }

function dragkedja(ruta, klart) {
  const l = el('lager kedja'), [v, h] = halvor(l), grepp = el('grepp'), rad = el('ledtext', 'Dra ner'); l.append(grepp, rad); ruta.append(l);
  const bort = avsluta(l, klart); let nere = false, max = 0;
  const satt = y => { max = Math.max(max, y); const w = max * 46; v.style.clipPath = `polygon(0 0, ${100 - w * 2}% 0, 100% ${max * 100}%, 100% 100%, 0 100%)`; h.style.clipPath = `polygon(${w * 2}% 0, 100% 0, 100% 100%, 0 100%, 0 ${max * 100}%)`; grepp.style.top = 4 + max * 88 + '%'; rad.style.opacity = 1 - max * 4; if (max > .9) bort(); };
  const y = e => { const r = l.getBoundingClientRect(); return (e.clientY - r.top) / r.height; }; let fran = 0;
  l.onpointerdown = e => { l.setPointerCapture(e.pointerId); nere = true; synlig(ruta); fran = y(e) - max; };
  l.onpointermove = e => { if (nere) { const f = Math.floor(max * 14); satt(Math.min(1, Math.max(0, (y(e) - fran) * 1.15))); if (Math.floor(max * 14) > f) vibrera(8); } };
  l.onpointerup = l.onpointercancel = () => { nere = false; }; return bort;
}

function knappar(ruta, klart) {
  const l = el('lager knappt'), t = halvor(l), bort = avsluta(l, klart); let n = 0; l.append(el('ledtext', 'Knäpp upp'));
  for (let i = 0; i < 4; i++) { const k = el('knappen', '', 'button'); k.setAttribute('aria-label', `Knapp ${i + 1} av 4`); k.style.top = 14 + i * 24 + '%'; k.onclick = () => { if (k.disabled) return; k.disabled = true; synlig(ruta); vibrera(18); n++; t[0].style.transform = `translateX(${-n * 4}%)`; t[1].style.transform = `translateX(${n * 4}%)`; if (n === 4) setTimeout(bort, 260); }; l.append(k); }
  ruta.append(l); return bort;
}

const SATT = { imma, dragkedja, knappar };
let forra = '';
export function blotta(ruta, klart) {
  const kan = Object.keys(SATT).filter(k => k !== forra); forra = kan[Math.random() * kan.length | 0]; return SATT[forra](ruta, klart);
}

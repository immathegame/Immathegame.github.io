import { NIVA, LOCKELSE, SANNING, SAMTAL, OPPEN, GOR, DUELL, FORBUD, MAKT, FORLUST, BREV, FINAL, EFTERAT, FRAGOR, EFTERVARD, TIPS, PAUSER } from './kort.js';
import * as st from './stamning.js';
import { PLAGG, passar, efter } from './klader.js';
import { amneOk, textOk, tidigast } from './val.js';
import { blotta } from './blotta.js';
import { handelser } from './handelser.js';

const $ = id => document.getElementById(id), scen = $('scen'), ark = $('ark'), svart = $('svart');
const KEY = 'imma.v1';
const tom = () => ({ ok: false, namn: [], kon: [null, null], egna: [], n: {}, minne: {}, brev: [], sist: null, intensitet: 'vanligt', lage: 'lang', kinks: {}, favoriter: {}, ord: '', inteNytt: {}, val: { ljud: true, vib: true, rost: false, auto: true }, g: null });
let S = tom();
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* börja om */ }
for (const k of Object.keys(S)) if (!(k in tom())) delete S[k]; // rensa sådant som äldre versioner sparat
const spara = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* privat läge */ } };
for (const [gammal, ny] of [['edging2', 'vanta'], ['edging3', 'vanta'], ['anal2', 'bakvag'], ['rim', 'kyssen'], ['anal', 'bakvag'], ['facesit', 'tron'], ['overstim', 'mycket'], ['dom', 'order'], ['titel', 'agd'], ['freeuse', 'anvand'], ['sub', 'service'], ['switch', 'ombytt'], ['nastan', 'utanpa']]) { // sammanslagna ämnen
  if (S.favoriter?.[gammal]) { S.favoriter[ny] = true; delete S.favoriter[gammal]; } if (S.sist?.id === gammal) S.sist = null; if (S.inteNytt?.[gammal]) { S.inteNytt[ny] = 1; delete S.inteNytt[gammal]; }
}
S.val = { ...tom().val, ...S.val }; Object.assign(st.val, S.val);

function h(tag, p, ...barn) {
  const [t, ...k] = tag.split('.'), e = document.createElement(t); if (k.length) e.className = k.join(' '); if (t === 'button') e.type = 'button';
  for (const [n, v] of Object.entries(p || {})) if (v !== undefined && v !== false && v !== null) n.startsWith('on') ? e.addEventListener(n.slice(2), v) : n in e && n !== 'list' ? e[n] = v : e.setAttribute(n, v);
  e.append(...barn.flat().filter(x => x !== null && x !== undefined && x !== false)); return e;
}
const knapp = (t, f, k = '') => h('button.knapp' + k, { onclick: f }, t), tomknapp = (t, f) => knapp(t, f, '.tom'), lank = (t, f) => h('button.lank', { onclick: f }, t);
const fyll = () => h('div.fyll'), slump = a => a[Math.random() * a.length | 0], blanda = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
let stopp = null; // städar en pågående timer
function visa(...barn) { stopp?.(); stopp = null; st.tyst(); scen.replaceChildren(h('div.in', {}, ...barn)); scen.scrollTop = 0; topp(); rymma(); }
// Långa korttexter krymper tills knapparna får plats på skärmen.
function rymma() { const t = scen.querySelector('.kort .text, .yta .text, .hjarta ~ .stor'); if (!t || scen.scrollHeight <= scen.clientHeight + 1) return; const kortet = t.closest('.kort'); if (kortet) kortet.style.minHeight = '0'; let px = parseFloat(getComputedStyle(t).fontSize); while (scen.scrollHeight > scen.clientHeight + 1 && px > 20) t.style.fontSize = (px -= 1.5) + 'px'; }
function topp() { const g = S.g; $('topp').hidden = !g; st.niva(g ? g.niva : 1); st.varme(g ? Math.min(1, g.hetta / 100) * .75 + g.niva / 24 : .1); if (g) $('niva').textContent = g.slut ? (g.slut.i < g.slut.steg.length ? 'Finalen' : 'Eftervård') : g.nytt ? nyttRubrik() : NIVA[g.niva].namn; }
const gen = n => /[sxz]$/i.test(n) ? n : n + 's';
const fmt = (t, a) => {
  const kon = S.kon || [null, null];
  const sida = vem => {
    const idx = vem === 'a' ? a : 1 - a;
    const k = kon[idx];
    const namn = S.namn[idx] || '';
    if (k === 'man') return { namn, noun: 'kuk', egen: 'sin kuk', din: 'din kuk' };
    if (k === 'kvinna') return { namn, noun: 'fitta', egen: 'sin fitta', din: 'din fitta' };
    return { namn, noun: 'kön', egen: 'sitt kön', din: 'ditt kön' };
  };
  const A = sida('a'), B = sida('b');
  const mi = kon.indexOf('man'), ki = kon.indexOf('kvinna');
  const han = mi >= 0 && ki >= 0 ? (S.namn[mi] || '') : '', hon = mi >= 0 && ki >= 0 ? (S.namn[ki] || '') : '';
  return t
    .replace(/@hennes/g, hon ? gen(hon) : '')
    .replace(/@hans/g, han ? gen(han) : '')
    .replace(/@han\b/g, han)
    .replace(/@hon\b/g, hon)
    .replace(/@dinA/g, A.din).replace(/@dinB/g, B.din)
    .replace(/@egenA/g, A.egen).replace(/@egenB/g, B.egen)
    .replace(/@genitalA/g, A.noun).replace(/@genitalB/g, B.noun)
    .replace(/@oralA/g, `ge ${A.namn} oralsex`).replace(/@oralB/g, `ge ${B.namn} oralsex`)
    .replace(/@(as|bs|a|b)(?![a-zåäö])/g, (_, k) => ({ a: S.namn[a], b: S.namn[1 - a], as: gen(S.namn[a]), bs: gen(S.namn[1 - a]) })[k]);
};
const raktPar = () => { const k = S.kon || []; return k.includes('man') && k.includes('kvinna'); };
// Man och kvinna: mf när han är @a, fm när hon är @a. Finns bara den ena används den för båda.
const variant = (k, a) => !raktPar() ? null : (S.kon[a] === 'kvinna' ? k.fm || k.mf : k.mf || k.fm) || null;
const textAv = (k, a) => fmt(variant(k, a) || k.x, a);
// Dra det som har visats minst gånger, så att inget upprepas i onödan.
function dra(pool, id) { if (!pool.length) return null; const m = Math.min(...pool.map(k => S.n[id(k)] || 0)), v = slump(pool.filter(k => (S.n[id(k)] || 0) === m)); S.n[id(v)] = m + 1; return v; }

/* ---------- Start ---------- */
const lage = (namnet, vad, f, k = '') => h('button.knapp.lage' + k, { onclick: () => { st.vackLjud(); f(); } }, h('b', {}, namnet), h('span', {}, vad));
function start() {
  if (!S.ok) return visa(fyll(), h('h1.titel', {}, 'Imma'), h('p', {}, 'Ett spel för två, strax utanför det ni brukar våga.'), fyll(),
    h('p.svag.liten', {}, 'Ni är båda över 18 och vill det här. Strax väljer ni ett ord som stoppar allt.'),
    knapp('Vi är med', () => { st.vackLjud(); S.ok = true; spara(); start(); }));
  if (S.g) return visa(fyll(), h('h1', {}, 'Ni är inte klara med varandra.'), h('p.svag', {}, S.g.slut ? 'Finalen väntar.' : S.g.nytt ? `Ni ${S.g.nytt.spar ? 'var på' : 'testade'} ”${amne(S.g.nytt.id)?.namn}”.` : `Senast var ni på ”${NIVA[S.g.niva].namn}”.`), fyll(),
    knapp('Fortsätt', () => { st.vackLjud(); fortsatt(); }), tomknapp('Avsluta den kvällen', () => { minns(); S.g = null; spara(); start(); }));
  const harNamn = S.namn.length === 2 && S.kon?.every(Boolean);
  const tillSetup = () => { if (!harNamn) return namn(setup); setup(); };
  const tillRakt = () => { if (!harNamn) return namn(() => safeword(raktPa)); safeword(raktPa); };
  visa(fyll(), h('h1.titel', {}, 'Imma'), h('p', {}, harNamn ? `Välkomna tillbaka, ${S.namn[0]} och ${S.namn[1]}.` : 'Ett spel för två, strax utanför det ni brukar våga.'), fyll(), skuldrad(),
    lage('Kom närmare', 'Från första ordet till utan broms. Ungefär en timme.', () => tillSetup()),
    lage('Rakt på', 'Hett från start, och korten rullar själva. Runt 40 minuter.', () => tillRakt(), '.tom'),
    lage('Testa något nytt', 'En lottad sak, från början till slut. 15 till 30 minuter.', () => harNamn ? safeword(nagotNytt) : namn(() => safeword(nagotNytt)), '.tom'),
    h('div.lankar', {}, harNamn && lank('Byt namn', () => namn()), lank('Egna kort', egna), lank('Inställningar', () => meny()), lank('Favoriter', favoriter)));
}
function setup() {
  S.intensitet = S.intensitet || 'vanligt';
  S.lage = S.lage || 'lang';
  S.kinks = S.kinks || {};
  const valdStyle = aktiv => aktiv ? 'box-shadow:inset 3px 0 0 var(--text);padding-left:14px;' : 'opacity:.65;';
  const intens = ['mjukt', 'vanligt', 'utan broms'].map(i => h('button.val', { style: valdStyle(S.intensitet === i), 'aria-pressed': String(S.intensitet === i), onclick: () => { S.intensitet = i; spara(); setup(); } }, h('b', {}, i === 'utan broms' ? 'Hetare' : i.charAt(0).toUpperCase() + i.slice(1)), h('span', {}, i === 'mjukt' ? 'Långsammare och mjukare' : i === 'vanligt' ? 'Som vanligt' : 'Startar hetare, snabbare tempo')));
  const lage = ['snabb', 'lang', 'overraska', 'en styr', 'fragor forst'].map(l => h('button.val', { style: valdStyle(S.lage === l), 'aria-pressed': String(S.lage === l), onclick: () => { S.lage = l; spara(); setup(); } }, h('b', {}, l === 'snabb' ? 'Snabb' : l === 'lang' ? 'Lång kväll' : l === 'overraska' ? 'Överraska oss' : l === 'en styr' ? 'En styr' : 'Frågor först'), h('span', {}, l === 'snabb' ? '20–30 min' : l === 'lang' ? 'En hel kväll' : l === 'overraska' ? 'Slumpar nivå och upplägg' : l === 'en styr' ? 'En person styr hela kvällen' : 'Bara frågor i början, sedan handling')));
  const kinkLista = [
    { id: 'dominance', namn: 'En styr' },
    { id: 'submission', namn: 'En ger sig' },
    { id: 'femdom', namn: 'Hon styr' },
    { id: 'bondage', namn: 'Bundna händer' },
    { id: 'bdsm', namn: 'Hårdare lek' },
    { id: 'oral', namn: 'Med munnen' },
    { id: 'anal', namn: 'Bakvägen' },
    { id: 'leksaker', namn: 'Leksaker' },
    { id: 'smisk', namn: 'Smisk' },
    { id: 'edging', namn: 'På gränsen' },
    { id: 'public', namn: 'Nästan påkomna' },
    { id: 'freeuse', namn: 'Tillgänglig' },
    { id: 'breeding', namn: 'Inuti' },
    { id: 'hair', namn: 'Håret' },
    { id: 'peg', namn: 'Leksaken in' },
    { id: 'penetration', namn: 'Precis utanför' }
  ];
  const kinks = kinkLista.map(k => h('label', { style: 'display:flex;align-items:center;gap:10px;min-height:36px;' }, h('input', { type: 'checkbox', checked: S.kinks[k.id] !== false, onchange: e => { S.kinks[k.id] = e.target.checked; spara(); } }), k.namn));
  visa(h('h1', {}, 'Hur vill ni ha det ikväll?'), h('h2', {}, 'Intensitet'), h('div', {}, ...intens), h('h2', {}, 'Läge'), h('div', {}, ...lage), h('h2', {}, 'Innehåll (avmarkera det ni vill hoppa över)'), h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:4px 12px;' }, ...kinks), fyll(), knapp('Börja', () => { st.vackLjud(); safeword(nyKvall); }));
}
/* Varje kväll börjar med att båda är överens om ett ord som stoppar allt. */
function safeword(klar) {
  const FARDIGA = ['Rött', 'Ananas', 'Paus'], eget = S.ord && !FARDIGA.includes(S.ord) ? S.ord : '';
  const falt = h('input.falt', { value: eget, maxLength: 16, autocomplete: 'off', placeholder: 'Eller ert eget ord', 'aria-label': 'Eget safeword', oninput: () => valj(falt.value.trim(), true) });
  const b = FARDIGA.map(o => h('button', { role: 'radio', onclick: () => { falt.value = ''; valj(o); } }, o));
  const rad = h('p', { 'aria-live': 'polite' }), k = knapp('Vi är överens', () => { spara(); klar(); });
  const valj = o => { S.ord = o; b.forEach(x => x.setAttribute('aria-checked', String(x.textContent === o))); k.disabled = !o; rad.textContent = o ? `Säger någon ”${o}” stannar ni direkt. Inga frågor, inget dåligt samvete.` : 'Välj ett ord som ni aldrig säger annars.'; };
  visa(h('h1', {}, 'Ett ord som stoppar allt'), h('div.tre', { role: 'radiogroup', 'aria-label': 'Safeword' }, b), falt, rad,
    h('p.svag.liten', {}, 'En del kort leker med makt, smärta och motstånd. Där kan ett ”nej” höra till leken. Ordet gör det aldrig.'),
    h('p.svag.liten', {}, 'Går det inte att prata gäller två klapp. Ni kan också trycka Nej på vilket kort som helst, eller pausa.'),
    h('p.svag.liten', {}, 'Ni är båda vuxna, nyktra nog att välja och med för att ni vill.'), fyll(), k);
  valj(S.ord || '');
}
function favoriter() {
  S.favoriter = S.favoriter || {};
  const fav = Object.entries(S.favoriter).filter(([, v]) => v).map(([id]) => ({ id, namn: S.minne?.[id] || amne(id)?.namn || id }));
  visa(h('h1', {}, 'Favoriter'), fav.length ? h('ul.lista', {}, fav.map(({ id, namn }) => h('li.rad', { style: 'align-items:center' }, h('span', {}, namn), h('button.lank', { style: 'flex:none', onclick: () => { delete S.favoriter[id]; spara(); favoriter(); } }, 'Ta bort')))) : h('p.svag', {}, 'Inga sparade än. Tryck på ”Spara favorit” på ett kort ni gillar.'), fyll(), knapp('Stäng', start));
}
function namn(efter = setup) {
  const f = [0, 1].map(i => h('input.falt', { value: S.namn[i] || '', maxLength: 14, autocomplete: 'off', placeholder: i ? 'Den andra' : 'Den ena', 'aria-label': i ? 'Den andras namn' : 'Den enas namn', oninput: () => { k.disabled = !ok(); } }));
  const kon = [0, 1].map(i => h('select.falt', { 'aria-label': i ? 'Den andras kön' : 'Den enas kön', onchange: () => { k.disabled = !ok(); } },
    h('option', { value: '', selected: !S.kon?.[i] }, 'Välj kön'),
    h('option', { value: 'kvinna', selected: S.kon?.[i] === 'kvinna' }, 'Kvinna'),
    h('option', { value: 'man', selected: S.kon?.[i] === 'man' }, 'Man'),
    h('option', { value: 'annat', selected: S.kon?.[i] === 'annat' }, 'Annat')));
  const ok = () => f.every(x => x.value.trim()) && f[0].value.trim() !== f[1].value.trim() && kon.every(x => x.value);
  const k = knapp('Kom närmare', () => { S.namn = f.map(x => x.value.trim()); S.kon = kon.map(x => x.value); spara(); efter(); }); k.disabled = !ok();
  visa(h('h1', {}, 'Vilka är ni ikväll?'), h('p.svag', {}, 'Era egna namn, eller några ni bara använder i kväll.'), ...f.flatMap((x, i) => [x, kon[i]]), fyll(), h('p.svag', {}, 'Lägg mobilen mellan er. Allt på skärmen är för er båda, om jag inte säger till.'), k);
}

/* ---------- Kvällen ---------- */
function nyKvall() {
  const int = S.intensitet || 'vanligt', valtLage = S.lage || 'lang';
  const startNiva = int === 'utan broms' ? 3 : 1;
  const g = S.g = { niva: startNiva, max: 6, hetta: 0, tur: Math.random() * 2 | 0, forbud: [], mott: {}, fas: {}, mer: {}, trad: null, antal: 0, slut: null, forra: '', klad: startNiva >= 3 ? [2, 2] : [3, 3], start: Date.now(), intensitet: int, lage: valtLage, styr: null };
  if (valtLage === 'overraska') {
    g.niva = slump([1, 2, 3]);
    g.klad = g.niva >= 3 ? [2, 2] : [3, 3];
    if (Math.random() < .35) g.fragorKvar = 3;
  }
  if (valtLage === 'en styr') {
    visa(fyll(), h('h1', {}, 'Vem styr ikväll?'), fyll(), ...[0, 1].map(i => knapp(S.namn[i], () => { g.styr = i; g.tur = i; spara(); fortsattNy(); })), lank('Ingen, vanligt', () => { g.lage = 'lang'; fortsattNy(); }));
    return;
  }
  if (valtLage === 'fragor forst') {
    g.fragorKvar = 4;
  }
  fortsattNy();
}
// Snabbläge: ingen uppvärmning. Börjar på Hett, rullar själv till finalen.
function raktPa() {
  const int = S.intensitet || 'vanligt';
  S.g = { niva: 4, max: 6, hetta: 0, tur: Math.random() * 2 | 0, forbud: [], mott: {}, fas: {}, mer: {}, trad: null, antal: 0, slut: null, forra: '', klad: [1, 1], start: Date.now(), intensitet: int, lage: 'rakt', styr: null, rakt: true, tandning: 2 };
  spara();
  avkladdning();
}
function avkladdning() {
  let kvar = 30, id;
  const siffra = h('span', {}, '30');
  const vidare = () => { clearInterval(id); stopp = null; tandningKort(); };
  visa(fyll(), h('h1', {}, 'Ta av allt utom underkläderna.'), h('p.svag', {}, 'Den här skärmen går vidare av sig själv.'), h('p.stor', { style: 'font-size:clamp(56px,17vw,84px);text-align:center' }, siffra), fyll());
  id = setInterval(() => { if (pausad) return; if (--kvar <= 0) vidare(); else siffra.textContent = kvar; }, 1000);
  stopp = () => clearInterval(id);
}
/* ---------- Testa något nytt: ett ämne lottas och får en hel kväll, från förspel till avslut ---------- */
const VARDAG = ['berom', 'olja', 'dusch', 'uppassad', 'service', 'tease']; // för vanliga för att vara nya
const HELA = { bakvag: 'analsex, i små steg hela vägen' }; // där frågan i Sanning bara nämner början
const PRICKAR = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
const tarning = () => { const e = h('span.tarning', { role: 'img' }, ...Array.from({ length: 9 }, () => h('i'))); e.visa = n => { [...e.children].forEach((x, i) => x.classList.toggle('pa', PRICKAR[n].includes(i))); e.setAttribute('aria-label', `Tärningen visar ${n}`); }; return e; };
function nagotNytt(byt) {
  const gammal = byt === true && S.g?.nytt ? S.g : null, forra = gammal?.nytt.id, mojliga = LOCKELSE.filter(l => kinkOk(l) && textOk(l.slut, S.kinks) && !S.inteNytt[l.id] && !VARDAG.includes(l.id) && l.id !== forra && gammal?.mott[l.id] !== 'sen' && (!gammal || l.kort.filter(k => passar(k.x, 0, gammal.klad)).length > 1));
  const pool = mojliga.filter(l => typeof S.minne[l.id] !== 'string'), alla = pool.length ? pool : mojliga;
  if (!alla.length) return visa(fyll(), h('h1', {}, 'Det finns inget kvar att lotta.'), h('p', {}, 'Ni har valt bort allt. Kryssa i något på startskärmen, eller ta tillbaka det ni sagt nej till.'), fyll(), knapp('Ta tillbaka allt', () => { S.inteNytt = {}; spara(); nagotNytt(byt); }), tomknapp('Tillbaka', () => { S.g = null; spara(); start(); }));
  const l = dra(alla, x => 'ny' + x.id); let a = Math.random() * 2 | 0, i = 0;
  let scenIdx = l.scener?.length ? l.scener.indexOf(dra(l.scener, x => 'sc' + l.id + x.namn)) : -1;
  const geScen = () => scenIdx >= 0 ? { ...l, ...l.scener[scenIdx], basNamn: l.namn, scen: true } : l;
  let aktiv = geScen();
  const namnet = h('h1.small', {}, slump(alla).namn), under = h('div.in', { style: 'display:flex;flex-direction:column;gap:12px', hidden: true });
  const vad = HELA[l.id] || OPPEN.find(o => o[2] === l.id)?.[1], leder = h('button.bricka', { onclick: () => { a = 1 - a; rita(); } });
  const forsta = h('p', {}), rollRad = h('p.svag', { hidden: !aktiv.roller }), rita = () => {
    namnet.textContent = aktiv.namn;
    if (aktiv.roller) { rollRad.hidden = false; rollRad.textContent = `${S.namn[a]}: ${aktiv.roller[0]}. ${S.namn[1 - a]}: ${aktiv.roller[1]}.`; }
    leder.replaceChildren(`${S.namn[a]} leder. `, h('em', {}, 'Byt'));
    forsta.textContent = `Så här börjar det: ${textAv(aktiv.kort[0], a)}`;
  };
  rita();
  // Varsin tärning, högst leder. Lika slår om av sig självt.
  const t = [tarning(), tarning()], bord = h('div.bord', { hidden: true }, ...t.map((x, j) => h('div', {}, x, h('span', {}, S.namn[j])))); let slar = 0;
  const kasta = h('button.bricka.kasta', { onclick: () => {
    clearInterval(slar); let v = 0, slut = [1, 1]; do slut = slut.map(() => 1 + (Math.random() * 6 | 0)); while (slut[0] === slut[1]);
    kasta.disabled = true; namnet.hidden = true; bord.hidden = false; bord.classList.add('rullar'); t.forEach(x => x.parentNode.classList.remove('vann'));
    slar = setInterval(() => { if (pausad) return; if (++v < 13) { t.forEach(x => x.visa(1 + (Math.random() * 6 | 0))); st.vibrera(8); return; }
      if (v === 13) { bord.classList.remove('rullar'); t.forEach((x, j) => x.visa(slut[j])); a = slut[0] > slut[1] ? 0 : 1; t[a].parentNode.classList.add('vann'); rita(); st.klang(); }
      if (v > 42) { clearInterval(slar); bord.hidden = true; namnet.hidden = false; kasta.disabled = false; } }, 85); stopp = () => clearInterval(slar);
  } }, 'Kasta tärning');
  const bytKnapp = l.scener?.length > 1 && tomknapp('Byt scenario', () => {
    const valbara = l.scener.filter((_, idx) => idx !== scenIdx);
    scenIdx = l.scener.indexOf(dra(valbara, x => 'sc' + l.id + x.namn));
    aktiv = geScen(); rita(); st.klang();
  });
  under.append(...[vad && h('p.stor', { style: 'font-size:26px;line-height:1.15' }, vad[0].toUpperCase() + vad.slice(1) + '.'), rollRad, forsta, l.not && h('p.svag.liten', {}, fmt(l.not, a)), h('div.rad.ledrad', {}, leder, kasta),
    knapp('Vi provar', () => startaNytt(l, a, gammal, scenIdx)), bytKnapp, h('div.rad', {}, tomknapp('Lotta om', () => nagotNytt(byt)), tomknapp('Aldrig den', () => { S.inteNytt[l.id] = 1; spara(); nagotNytt(byt); }))].filter(Boolean));
  visa(h('p.svag', {}, pool.length ? 'Något ni inte har provat här' : 'Ni har provat allt. Då tar vi om något'), fyll(), namnet, bord, fyll(), under);
  const id = setInterval(() => { if (pausad) return; if (++i < 16) { namnet.textContent = slump(alla).namn; return; } clearInterval(id); namnet.textContent = aktiv.namn; under.hidden = false; st.klang(); }, 90); stopp = () => clearInterval(id);
}
function startaNytt(l, a, gammal, scenIdx = -1) {
  const scen = { ...(gammal?.scen || {}) };
  if (scenIdx >= 0 && l.scener?.[scenIdx]) scen[l.id] = scenIdx;
  const s = scenIdx >= 0 && l.scener?.[scenIdx] ? { ...l, ...l.scener[scenIdx], basNamn: l.namn, scen: true } : l;
  const steg = s.kort.map((k, f) => ({ f })), forspel = gammal || s.scen ? [] : [{ niva: 2 }, { niva: 2 }, { niva: 3 }, { niva: 3 }]; // redan varma vid byte, och en scen är sitt eget förspel
  S.g = { niva: 2, max: 6, hetta: 0, tur: a, forbud: [], mott: gammal?.mott || {}, fas: {}, mer: {}, trad: null, antal: gammal?.antal || 0, slut: null, forra: '', klad: gammal?.klad || [3, 3], start: gammal?.start || Date.now(), lage: 'nytt', styr: null, scen, nytt: { id: l.id, a, i: 0, plan: [...forspel, ...steg] } };
  spara(); tur();
}
const nyttRubrik = () => { const n = S.g.nytt, p = n.plan[n.i]; return p?.niva === 2 ? 'Förspel' : p?.niva === 3 ? 'Uppvärmning' : scenFor(amne(n.id))?.namn || ''; };
const LUGNA = ['bunden', 'utstrackt', 'bindel', 'blind', 'titta', 'smisk', 'straff', 'uppvisad', 'freeuse', 'tron', 'mycket', 'halsband'];
const tipsFor = l => blanda(l.stegvis || LUGNA.includes(l.id) ? TIPS.lugna : TIPS.rorliga).slice(0, 2);
// Lek ett ämne ur grundspelet fullt ut, från nästa steg till sista, och kom sedan tillbaka till spelet. Gäller när kortet är klart.
// Steg där någon kommer hoppas över, eftersom kvällen fortsätter efteråt.
const kvarAv = (l, fran) => l.kort.map((k, f) => ({ k, f })).filter(({ k, f }) => f >= fran && (l.scener || ![k.x, k.mf, k.fm].some(x => x && tidigast(x) > 5))).map(({ f }) => ({ f }));
const sparbar = (k, o) => k.lock && !o.klar && !S.g.nytt && !S.g.slut && kvarAv(k.lock, k.lock.kort.findIndex(x => x.x === k.x) + 1).length > 0;
function sparKnapp(k, typ = lank) {
  const text = () => S.g.spar?.id === k.lock.id ? 'Ni leker den här fullt ut. Ångra' : 'Lek den här fullt ut';
  const b = typ(text(), () => { const g = S.g; g.spar = g.spar?.id === k.lock.id ? null : { id: k.lock.id, a: k.a }; spara(); b.textContent = text(); });
  return b;
}
// Vägen ut syns på varje kort. Är kläderna av går kvällen vidare från Hett, annars från där ni var.
function lamnaSpar() {
  const g = S.g; g.niva = Math.min(g.niva, Math.max(g.nytt.spar, Math.max(...har()) < 2 ? 4 : 1)); g.senast = g.nytt.id; g.nytt = null; g.hetta = Math.min(g.hetta, 50); g.nyss = null; spara(); tur();
}
// Fantasin är lekt. Går tillbaka av sig själv, så att ingen behöver trycka.
function sparKlar(l) {
  const g = S.g; g.fas[l.id] = l.kort.length; g.mott[l.id] = 'ja'; spara();
  visa(fyll(), h('p.svag', {}, l.namn), h('h1', {}, 'Hela vägen.'), h('p', {}, 'Nu är ni tillbaka i spelet, med alla kort igen.'), fyll(), knapp('Tillbaka till spelet', lamnaSpar), tomknapp('Avsluta kvällen med det här', () => { g.nytt.avsluta = 1; g.forbud = []; spara(); nyttSteg(); }));
  let kvar = 20; const id = setInterval(() => { if (!pausad && S.val.auto && --kvar <= 0) lamnaSpar(); }, 1000); stopp = () => clearInterval(id);
}
const utKnapp = () => S.g.nytt?.spar && !S.g.slut ? lank('Tillbaka till spelet', lamnaSpar) : null;
function startaSpar() {
  const g = S.g, { id, a } = g.spar, l = scenFor(amne(id)), fran = g.fas[id] || 0; g.spar = null;
  const plan = kvarAv(l, fran); if (!plan.length) return tur();
  const varm = g.niva < 3 ? [{ niva: 3 }, { niva: 3 }] : []; // hinn bli varma först
  g.nytt = { id, a, i: 0, plan: [...varm, ...plan], spar: g.niva }; g.nyss = null; g.andrum = 0; spara(); nyttSteg();
}
function nyttSteg() {
  const g = S.g, n = g.nytt, l = scenFor(amne(n.id)), p = n.plan[n.i], nasta = () => { n.i++; g.antal++; spara(); if (S.val.auto && !l.scen && p.f && p.f % 2 === 0 && n.plan[n.i]) { g.tur = n.i % 4 > 1 ? 1 - n.a : n.a; return andrum(nyttSteg, true); } nyttSteg(); }; // andrum efter vartannat steg
  if (!l) { g.nytt = null; return tur(); }
  if (!p) { // avslutet
    if (n.spar && !n.avsluta) return sparKlar(l);
    // En scen slutar med avslöjandet, och sedan ett riktigt avslut.
    if (l.scen) { g.niva = 6; const sista = { ...goren(6, n.a), a: n.a, rubrik: `${l.namn}. Avslutet`, tips: blanda(TIPS.rorliga).slice(0, 2) }; sista.t = Math.max(sista.t || 0, 240); g.slut = { steg: [{ x: l.slut, mf: l.mf, fm: l.fm, a: n.a, t: 15, rubrik: l.namn }, sista], i: 0 }; spara(); return final(); }
    const slut = () => { g.niva = 6; g.slut = { steg: [{ x: l.slut, mf: l.mf, fm: l.fm, a: n.a, t: 300, dold: 1, rubrik: l.namn, not: l.not, lock: l, tips: tipsFor(l) }], i: 0 }; spara(); final(); };
    g.niva = 6; return avMed(0, l.slut, slut);
  }
  if (p.niva) {
    g.niva = p.niva; g.tur = n.i % 2 ? 1 - n.a : n.a; const kvarPa = x => { const k = [...har()]; efter(x, g.tur, k); return k.join() === har().join(); };
    const k = dra(GOR[p.niva].filter(k => ok(k.x) && kvarPa(k.x)), k => k.x) || goren(p.niva); // kläderna sparas till ämnet
    const kk = { ...k, t: Math.min(k.t || 45, 75), a: g.tur }, o = { klar: nasta, passa: nasta }; return n.i && S.val.auto ? rull(kk, o) : kort(kk, o); // bara första kortet blottas för hand
  }
  g.tur = n.a; const k = l.kort[p.f], sist = p.f === l.kort.length - 1; g.niva = Math.max(n.spar || 0, p.f === 0 ? 3 : sist ? 6 : p.f === 1 ? 4 : 5);
  if (!ok(k.x, n.a)) { n.i++; spara(); return nyttSteg(); }
  const kor = () => { const kk = { ...k, ...(l.scen && p.f < 3 ? { t: k.t && Math.min(k.t, 60) } : {}), a: n.a, lock: l, rubrik: `${l.namn}, steg ${p.f + 1} av ${l.kort.length}`, not: l.not }, o = { klar: nasta, passa: nyttNej };
    if (!p.f || !S.val.auto) return kort(kk, o);
    // Mitt i ett av stegen byter ni roller, om kortet går att vända på.
    if (l.scen) { if (p.f === 3) kk.tips = blanda(TIPS.rorliga).slice(0, 2); return rull(kk, o); } // rollerna ligger fast i en scen
    n.byt ??= 1 + (Math.random() * (l.kort.length - 1) | 0); kk.tips = tipsFor(l);
    if (n.byt === p.f && !l.stegvis && ok(k.x, 1 - n.a) && textAv(k, n.a) !== textAv(k, 1 - n.a)) kk.byt = 1;
    rull(kk, o); };
  if (l.scen) return p.f === 3 ? avMed(0, k.x, kor) : kor(); // kläderna på tills det händer
  p.f === 0 ? kor() : avMed(sist ? 0 : 1, k.x, kor);
}
// Klär av lagom mycket före nästa steg, om steget går att göra så.
function avMed(tak, x, sen) {
  const g = S.g, k = har(), ny = k.map(v => Math.min(v, tak)); if (Math.max(...k) <= tak || !passar(x, g.nytt.a, ny)) return sen();
  visa(fyll(), h('h1', {}, tak ? 'Av med allt utom underkläderna.' : 'Av med det sista.'), S.ord && h('p.svag', {}, `Ordet är ”${S.ord}”.`), fyll(), knapp('Kom', () => vidare()));
  let kvar = 20; const id = setInterval(() => { if (!pausad && S.val.auto && --kvar <= 0) vidare(); }, 1000), vidare = () => { clearInterval(id); stopp = null; g.klad = ny; spara(); sen(); }; stopp = () => clearInterval(id); // går vidare av sig själv
}
function nyttNej() {
  const g = S.g, n = g.nytt, l = amne(n.id);
  const tillbaka = () => { g.mott[n.id] = 'sen'; lamnaSpar(); };
  visa(fyll(), h('h1', {}, 'Inte det. Vad vill ni då?'), fyll(), !l.stegvis && n.i < n.plan.length - 1 && knapp('Hoppa över det här steget', () => { n.i++; spara(); nyttSteg(); }), n.spar ? tomknapp('Tillbaka till spelet', tillbaka) : tomknapp('Testa något annat', () => { g.mott[n.id] = 'sen'; spara(); nagotNytt(true); }), tomknapp('Avsluta mjukt', () => { g.slut = { steg: [], i: 0 }; spara(); final(); }), lank('Tillbaka till steget', nyttSteg));
}
function tandningKort() {
  const g = S.g;
  if (!g.tandning) { spara(); return tur(); }
  const pool = GOR[3].filter(k => ok(k.x) && textOk(k.x, S.kinks));
  const k = dra(pool.length ? pool : GOR[3].filter(k => textOk(k.x, S.kinks)), k => k.x) || RESERV;
  const kortK = { ...k, t: Math.min(k.t || 45, 60), a: g.tur, rubrik: 'Tändning' };
  const anvant = () => { g.tandning--; };
  kort(kortK, { klar: () => { anvant(); klarMedKort(0); }, passa: () => { anvant(); g.tur = 1 - g.tur; tur(); } });
}
function fortsattNy() {
  const g = S.g, l = amne(S.sist?.id);
  if (!l || l.baraNytt || !kinkOk(l)) { spara(); return tur(); }
  g.niva = Math.max(g.niva, 2); gilla(l.id); g.fas[l.id] = Math.max(0, Math.min(S.sist.steg, l.kort.length - 1) - (l.stegvis ? 2 : 0)); spara();
  visa(fyll(), h('p.svag', {}, 'Sist stannade ni vid'), h('h1.small', {}, l.namn), h('p.stor', {}, 'Inte ikväll.'), fyll(), knapp('Kom', tur), lank('Börja om från början', () => { S.sist = null; nyKvall(); }));
}
const amne = id => LOCKELSE.find(l => l.id === id);
const starkast = () => { const g = S.g; return LOCKELSE.filter(l => g.mott[l.id] === 'ja').sort((a, b) => (g.mer?.[b.id] || 0) - (g.mer?.[a.id] || 0) || (g.fas[b.id] || 0) - (g.fas[a.id] || 0)); };
const minns = () => { const l = S.g && starkast()[0]; if (l) S.sist = { id: l.id, steg: S.g.fas[l.id] || 0 }; };
const fortsatt = () => S.g.slut ? final() : tur();
// Nästa steg i ett ämne. Från Hett hoppar vi över uppvärmningen.
// Kläderna följs person för person, så att inget kort kräver plagg som redan ligger på golvet.
const har = () => { const g = S.g; return g.klad ??= g.naken || g.niva > 4 ? [0, 0] : g.niva === 4 ? [1, 1] : [3, 3]; };
const gar = (x, a = S.g.tur) => passar(x, a, har()) && textOk(x, S.kinks); // kläder och bortval
// Dessutom: inget mun, samlag eller någon som kommer innan kvällen har nått dit. Testa något nytt och finalen har sin egen ordning.
const mogen = x => !!(S.g.nytt || S.g.slut) || tidigast(x) <= S.g.niva;
const ok = (x, a = S.g.tur) => gar(x, a) && mogen(x);
const RESERV = { x: 'Kyss varandra tills tiden är ute.', t: 45 };
const goren = (niva, a = S.g.tur) => { for (let n = niva; n > 0; n--) { const k = dra(GOR[n].filter(k => !(k.max < niva) && !(k.min > niva) && ok(k.x, a)), k => k.x); if (k) return k; } return RESERV; };
const plagg = (x, a) => { efter(x, a, har()); spara(); };
// Hett börjar på steg 2, Kokande på steg 3 och Utan broms på det hetaste steget.
const golv = l => l.stegvis || l.scener ? 0 : Math.round((l.kort.length - 1) * [0, 0, 0, 0, l.h < 4 ? .3 : 0, .6, .85][S.g.niva]); // andel av ämnets längd
// Slumpar en scen om ämnet har scener (t.ex. Roller), och låter er byta till en annan när som helst.
function scenFor(l) {
  if (!l?.scener?.length) return l;
  if (!S.g) return l;
  S.g.scen ??= {};
  if (S.g.scen[l.id] === undefined || !l.scener[S.g.scen[l.id]]) {
    const s = dra(l.scener, x => 'sc' + l.id + x.namn);
    S.g.scen[l.id] = l.scener.indexOf(s);
    spara();
  }
  const s = l.scener[S.g.scen[l.id]];
  return { ...l, namn: s.namn, slut: s.slut, mf: s.mf, fm: s.fm, kort: s.kort, roller: s.roller, basNamn: l.namn, scen: true };
}
function bytScen(l) {
  const bas = amne(l.id);
  if (!bas?.scener?.length) return l;
  S.g.scen ??= {};
  const nu = S.g.scen[bas.id];
  const valbara = bas.scener.filter((_, i) => i !== nu);
  const ny = dra(valbara, x => 'sc' + bas.id + x.namn) || bas.scener[0];
  S.g.scen[bas.id] = bas.scener.indexOf(ny);
  S.g.fas[bas.id] = 0;
  spara();
  return scenFor(bas);
}
function stegFor(l, a = S.g.tur) {
  const g = S.g, s = scenFor(l);
  let f = Math.max(g.fas[s.id] || 0, golv(s));
  while (s.kort[f] && s.kort[f].max < g.niva) f++;
  if (s.kort[f] && s.kort[f].min > g.niva) return f;
  while (s.kort[f] && !gar(s.kort[f].x, a)) f++;
  return f;
}
const kan = (l, extra = 0, a = S.g.tur) => {
  const g = S.g, s = scenFor(l), f = stegFor(s, a), k = s.kort[f];
  if (l.scener && !g.fas[l.id] && g.niva > 4) return false; // en historia börjar inte mitt i
  if (!k || k.min > g.niva + extra || k.max < g.niva || ![k.x, k.mf, k.fm].every(x => !x || mogen(x))) return false;
  return kinkOk(s) && g.mott[s.id] !== 'sen' && ((f > 0 && f <= golv(s)) || Math.min(6, s.h + f) <= Math.min(6, g.niva + extra)) && !(s.stegvis && g.niva > 5 && !g.fas[s.id]);
};
// Allt ni gillat får komma igen, men tidigast fyra kort efter förra gången. Resten lottas fritt, så att nya saker får plats.
const gilla = id => { const g = S.g; g.trad = id; g.gillar = [...new Set([...(g.gillar || []), id])]; };
function lockKort(extra = 0) {
  const g = S.g, t = g.antal - (g.igen ?? -9) >= 4 && Math.random() < .35 && slump((g.gillar || [g.trad]).map(amne).filter(l => l && !l.baraNytt && l.id !== g.senast && kinkOk(l) && kan(l, 1))); if (t) { const s = scenFor(t); if (!extra) g.igen = g.antal; return { ...lockSteg(s, g.tur), rubrik: `${s.namn}, igen` }; }
  const k = dra(LOCKELSE.filter(l => !l.baraNytt && kan(l, extra) && kinkOk(l) && l.id !== g.senast).flatMap(l => l.tung ? [l, l, l] : [l]), l => 'l' + l.id + stegFor(l)); return k && lockSteg(k, g.tur);
}
const kinkOk = l => amneOk(l.id, S.kinks);
function lockSteg(l, a) { const s = scenFor(l), f = stegFor(s, a); return { ...s.kort[f], a, lock: s, rubrik: s.namn, not: s.not }; }
function tagit(k) { const g = S.g; plagg(k.x, k.a); g.nyss = k.paus ? null : { vem: g.niva > 2 ? utforare(k) : null, id: k.lock?.id }; if (!k.lock) return; const id = k.lock.id, s = scenFor(amne(id)), f = s.kort.findIndex(x => x.x === k.x); g.mott[id] = 'ja'; g.senast = id; if (f >= 0) g.fas[id] = Math.max(g.fas[id] || 0, f + 1); S.minne[id] = k.lock.basNamn || k.lock.namn; }
// Mer = nästa steg i samma ämne, eller mer tid när det inte finns något steg för nivån. Sedan släpper spelet ämnet och går vidare.
const MER = 180000;
function villMer(k) { const g = S.g; g.mer ??= {}; g.mer[k.lock.id] = (g.mer[k.lock.id] || 0) + 1; }
function eget(typ) { const k = dra(S.egna.filter(e => e.typ === typ && e.niva <= S.g.niva && e.niva >= S.g.niva - 1), e => e.id); return k && { x: k.x, a: S.g.tur, t: k.t || 0, rubrik: 'Ert eget kort' }; }
function tur() {
  const g = S.g; spara();
  if (g.nytt) return nyttSteg();
  if (g.spar) return startaSpar();
  if (g.lage === 'en styr' && g.styr !== null) g.tur = g.styr;
  if (g.rakt && g.tandning > 0) return tandningKort();
  if (g.lage === 'fragor forst' && g.fragorKvar > 0) {
    g.fragorKvar--;
    const f = dra(FRAGOR.filter(q => q.h <= g.niva), q => q.x);
    if (f) return kort({ x: f.x, a: g.tur, rubrik: 'Fråga' }, { klar: () => { if (g.fragorKvar <= 0) visa(fyll(), h('h1', {}, 'Nu handling.'), fyll(), knapp('Kom', tur)); else tur(); } });
  }
  const slapp = g.forbud.filter(f => f.till <= g.niva); if (slapp.length) { g.forbud = g.forbud.filter(f => f.till > g.niva); return visa(fyll(), h('p.svag', {}, 'Förbudet är hävt'), h('h1', {}, slapp.map(f => fmt(f.x, f.a)).join('. ') + '.'), h('p', {}, 'Ta igen allt ni inte fick.'), fyll(), knapp('Äntligen', tur)); }
  if (g.uppdrag?.pagar && g.antal > (g.uppdrag.antal ?? -1)) return H.uppdragKlart(tur);
  if (g.hetta >= 100) return troskel();
  if (g.niva > 1 && (g.andrum || 0) >= 4 && !g.tandning) return andrum(tur);
  if (sjalv()) return rulla();
  g.lugnt ??= 0; if (g.lugnt >= 2 && (g.lugnt > 2 || Math.random() < .6)) { g.lugnt = 0; g.nyss = null; return H.hand(tur); }
  const val = (t, s, f) => h('button.val', { onclick: f }, h('b', {}, t), h('span', {}, s));
  visa(fyll(), h('h1', {}, `${S.namn[g.tur]}, din tur.`), fyll(),
    h('div', {}, val('Gör', 'Låt kroppen svara', () => gor()), val('Chansa', g.niva < g.max ? 'En duell, en sekvens, eller något från nivån över' : 'En duell, en sekvens, eller något ni inte såg komma', () => chansa()), !g.rakt && g.niva < 5 && !g.tyst && val('Sanning', 'Tryck på svaret, resten sköter spelet', () => sanning())), brickor());
}
function brickor() {
  const g = S.g, b = g.forbud.map(f => h('button.bricka', { onclick: () => brutet(f) }, h('em', {}, 'Förbjudet: '), fmt(f.x, f.a)));
  b.push(h('button.bricka', { onclick: pasig }, `${S.namn[0]}: ${PLAGG[3 - har()[0]].toLowerCase()}. ${S.namn[1]}: ${PLAGG[3 - har()[1]].toLowerCase()}.`));
  return h('div.brickor', {}, b);
}
function pasig() {
  const k = har(), uppd = () => { spara(); stang(); if (!S.g.slut && !sjalv()) tur(); };
  oppna(h('h1', {}, 'Vad har ni på er?'), h('p.svag', {}, 'Jag håller räkningen själv. Rätta mig om det har gått fortare, eller långsammare.'), ...[0, 1].map(i => { const b = PLAGG.map((t, n) => h('button', { role: 'radio', 'aria-checked': String(k[i] === 3 - n), onclick: () => { k[i] = 3 - n; b.forEach((x, m) => x.setAttribute('aria-checked', m === n)); spara(); } }, t)); return h('div', {}, h('h2', { style: 'margin-bottom:10px' }, S.namn[i]), h('div.tre.fyra', { role: 'radiogroup', 'aria-label': S.namn[i] }, b)); }), fyll(), knapp('Stämmer', uppd));
}
function brutet(f) {
  visa(fyll(), h('p.svag', {}, fmt(f.x, f.a)), h('h1', {}, 'Vem kunde inte hålla sig?'), fyll(), ...[0, 1].map(i => knapp(S.namn[i], () => forlorar(i, `${S.namn[i]} föll för frestelsen.`, tur))), lank('Ingen, tillbaka', tur));
}
/* Den som förlorar får veta exakt vad som händer, och det händer nu. */
function forlorar(i, rad, klar) {
  const g = S.g; if (!sjalv() && g.niva > 1 && !g.brev && S.brev.length < 8 && Math.random() < .4) return brev(i, rad, klar);
  // Straffet ska gälla den som förlorade: hoppa över kort där texten för paret låter den andra göra det.
  const ratt = x => ok(x.x, i) && (!variant(x, i) || utforare({ ...x, a: i }) !== 1 - i);
  const k = dra(FORLUST.filter(x => x.h <= g.niva && x.h >= g.niva - 1 && ratt(x)), x => x.x) || dra(FORLUST.filter(x => x.h <= g.niva && ratt(x)), x => x.x) || RESERV, text = textAv(k, i), gjort = () => { plagg(k.x, i); klar(); }; st.klang(); spara();
  if (sjalv()) return rull({ ...k, a: i, rubrik: rad }, { klar, passa: klar });
  visa(fyll(), h('p', {}, rad), h('h1', {}, text), fyll(), k.t ? knapp('Nu', () => timer(k, text, gjort)) : knapp('Klart', gjort), h('div.rad', {}, tomknapp('Nej', klar), tomknapp('Något annat', () => forlorar(i, rad, klar))));
}
/* Skuldebrev: något konkret som ska hända inom en månad. */
const datum = t => new Date(t).toLocaleDateString('sv-SE', { day: 'numeric', month: 'long' });
function brev(i, rad, klar) {
  const g = S.g; g.brev = 1; g.brevVem = [...new Set([...(g.brevVem || []), i])]; const k = dra(BREV.filter(b => b.h <= g.niva && textOk(b.x, S.kinks) && !S.brev.some(x => x.k === b.x)), b => b.x); if (!k) return klar(); const till = Date.now() + 30 * 864e5, text = fmt(k.x, i); let t = 0; st.klang(); spara();
  const skriv = () => { clearTimeout(t); S.brev.push({ k: k.x, text, vem: S.namn[i], till }); st.klang(); spara(); visa(fyll(), h('h1', {}, 'Underskrivet.'), h('p', {}, `Ni hittar skulden på första sidan. ${S.namn[1 - i]} kan driva in den när som helst före ${datum(till)}.`), fyll(), knapp('Fortsätt', klar)); };
  const slapp = () => { clearTimeout(t); b.classList.remove('nere'); }, b = h('button.knapp.sigill', { onpointerdown: e => { b.setPointerCapture(e.pointerId); b.classList.add('nere'); st.slag(); t = setTimeout(skriv, 1200); }, onpointerup: slapp, onpointercancel: slapp, oncontextmenu: e => e.preventDefault(), onclick: e => { if (e.detail === 0) skriv(); } }, `${S.namn[i]}, håll in för att skriva under`);
  visa(rad && h('p.svag', {}, rad), h('h2', {}, `Skuldebrev. Betalas senast ${datum(till)}.`), fyll(), h('p.stor', { style: 'font-size:clamp(28px,8.2vw,38px);line-height:1.14' }, text), fyll(), b, h('div.rad', {}, tomknapp('Nej', klar), tomknapp('Något annat', () => brev(i, rad, klar)))); stopp = () => clearTimeout(t);
}
const dagar = b => Math.ceil((b.till - Date.now()) / 864e5);
const kvarText = b => { const d = dagar(b); return d < 0 ? 'Tiden har gått ut' : d === 0 ? 'Sista dagen är i dag' : d === 1 ? '1 dag kvar' : `${d} dagar kvar`; };
function skulder() {
  oppna(h('h1', {}, S.brev.length ? 'Obetalt' : 'Allt är betalt'), S.brev.length ? null : h('p.svag', {}, 'Än så länge.'), ...S.brev.map(b => h('section.skuld', {}, h('p.svag', {}, `${b.vem} är skyldig. ${kvarText(b)}.`), h('p.stor', { style: 'font-size:27px;line-height:1.16' }, b.text), h('div.rad', {}, ...['Betald', 'Stryk den'].map(t => tomknapp(t, () => { S.brev.splice(S.brev.indexOf(b), 1); spara(); st.klang(); skulder(); }))))), fyll(), knapp('Stäng', () => { stang(); if (!S.g) start(); }));
}
const skuldrad = () => S.brev.length ? h('button.bricka', { onclick: skulder }, S.brev.length === 1 ? 'En obetald skuld. ' : `${S.brev.length} obetalda skulder. `, h('em', {}, kvarText([...S.brev].sort((a, b) => a.till - b.till)[0]))) : null;
/* Berätta hur du vill ha det. Inget behöver hända nu, men ett delat ja kan dyka upp senare. */
function samtal() {
  const g = S.g, a = g.tur, b = 1 - a, k = dra(SAMTAL.map(x => ({ ...x, o: x.o.filter(o => textOk(o[1], S.kinks) && (!o[2] || amneOk(o[2], S.kinks))) })).filter(x => x.o.length > 1 && x.h <= g.niva && x.h >= g.niva - 1), x => x.q);
  visa(h('p.svag', {}, `${S.namn[a]}, tryck på ditt svar.`), fyll(), h('h1', {}, k.q), fyll(), h('div', {}, k.o.map(([svar, rad, id]) => h('button.val', { onclick: () => {
    const l = amne(id), med = () => { if (l && g.mott[id] !== 'sen') gilla(id); klarMedKort(); };
    visa(fyll(), h('p.svag', {}, `${k.q} ${svar}.`), h('h1', {}, fmt(rad, a)), h('p', {}, k.f), fyll(), h('p.svag', {}, `${S.namn[b]}, hur låter det?`), knapp('Det vill jag med', med), h('div.rad', {}, tomknapp('Bra att veta', () => klarMedKort()), tomknapp('Inte min grej', () => klarMedKort())));
  } }, h('b', {}, svar)))), lank('Nej, inte den här', () => { g.tur = b; tur(); }));
}
/* Är du öppen för det här? Säger den första nej slipper den andra svara. */
function oppen() {
  const g = S.g, a = g.tur, b = 1 - a, pool = OPPEN.filter(([n, , id]) => n <= g.niva && amneOk(id, S.kinks) && g.mott[id] !== 'sen' && !(id === 'klader' && Math.min(...har()) < 2)); if (!pool.length) return samtal();
  const [, vad, id] = dra(pool, x => 'o' + x[2]), fraga = `Är du öppen för ${vad}?`, SVAR = [['Ja', 2], ['Nyfiken', 1], ['Nej', 0]];
  const stall = (vem, forst) => visa(h('p.svag', {}, forst === undefined ? `${S.namn[vem]}, vad säger du?` : `${S.namn[1 - vem]} sa ${forst === 2 ? 'ja' : 'nyfiken'}. ${S.namn[vem]}, och du?`), fyll(), h('h1', {}, fraga), fyll(), h('div', {}, SVAR.map(([t, v]) => h('button.val', { onclick: () => forst === undefined && v ? stall(b, v) : klar(forst ?? 0, v) }, h('b', {}, t)))), lank('Hoppa över', () => { g.tur = b; tur(); }));
  const klar = (x, y) => { const ja = x && y; if (ja) { if (!amne(id)?.baraNytt) { gilla(id); if (g.mott[id] !== 'sen') g.mott[id] = 'ja'; } } else g.mott[id] = 'sen'; spara(); if (ja) st.klang();
    visa(fyll(), h('p.svag', {}, vad[0].toUpperCase() + vad.slice(1)), h('h1', {}, ja ? x + y === 4 ? 'Ni vill båda.' : 'Ni är nyfikna.' : 'Inte ikväll.'), h('p', {}, ja ? amne(id)?.baraNytt ? 'Det finns i Testa något nytt, en kväll när ni vill ge det tid.' : 'Det kan dyka upp när ni är varma nog.' : 'Då vet ni det. Det kommer inte upp mer ikväll.'), fyll(), knapp('Fortsätt', () => klarMedKort())); };
  stall(a);
}
function sanning() {
  const e = Math.random() < .35 && eget('t'); if (e) return kort(e);
  { const t = Math.random(); if (t < .4) return oppen(); if (t < .7) return samtal(); }
  const g = S.g, a = g.tur, k = dra(SANNING[g.niva].filter(q => q.o.filter(o => ok(o[1])).length > 1), x => x.q);
  visa(h('p.svag', {}, `${S.namn[a]}, tryck på ditt svar. Du behöver inte säga något.`), fyll(), h('h1', {}, k.q), fyll(), h('div', {}, k.o.filter(o => ok(o[1])).map(([svar, x, t]) => h('button.val', { onclick: () => kort({ x, t, a, rubrik: svar }, { oppet: true }) }, h('b', {}, svar)))), lank('Nej, inte den här', () => { g.tur = 1 - a; tur(); }));
}
const gor = () => {
  if (Math.random() < .25 && S.g.niva <= 3) {
    const f = dra(FRAGOR.filter(q => q.h <= S.g.niva), q => q.x);
    if (f) return kort({ x: f.x, a: S.g.tur, rubrik: 'Fråga' });
  }
  kort((Math.random() < .7 && lockKort()) || (Math.random() < .35 && eget('d')) || { ...goren(S.g.niva), a: S.g.tur });
};
function chansa() {
  const g = S.g, v = [['duell', 2], ['hand', 3]];
  if (!g.rakt && g.forbud.length < 2 && FORBUD.some(f => f.h <= g.niva && f.till > g.niva && f.till <= g.max + 1 && !g.forbud.some(x => x.x === f.x))) v.push(['forbud', 3]);
  const order = g.niva >= 4 && S.kinks?.dominance !== false && [0, 1].every(a => MAKT[g.niva].some(x => ok(x, a))); if (order) v.push(['makt', 4]); const over = lockKort(1); if (over) v.push(['over', 5]);
  const p = v.filter(x => x[0] !== g.forra), vad = slump(p.flatMap(([n, k]) => Array(k).fill(n))); g.forra = vad;
  if (vad === 'hand') H.hand(() => klarMedKort()); else if (vad === 'forbud') forbud(); else if (vad === 'makt') makt(); else if (vad === 'over') kort(over); else duell();
}
/* Vem gjorde nyss något mot den andra? Bara kort som en av er utförde räknas. */
function utforare(k) {
  const v = variant(k, k.a); if (v) { const m = v.match(/^@(han|hon)\b/); return m ? S.kon.indexOf(m[1] === 'han' ? 'man' : 'kvinna') : null; }
  return k.sagt ? 1 - k.a : /^@a\b/.test(k.x) ? k.a : /^@b\b/.test(k.x) ? 1 - k.a : null;
}
const FAST = ['bunden', 'utstrackt', 'bindel', 'blind'];
/* Paus ungefär vart fjärde kort. Går vidare av sig själv när korten rullar. */
function andrum(sen, sjalvt = sjalv()) {
  const g = S.g, n = g.nyss, pool = PAUSER.filter(x => x.h <= g.niva && (!FAST.includes(n?.id) || x.typ === 'kann' || x.typ === 'frack')), frack = n?.vem != null && Math.random() < .6 ? pool.filter(x => x.typ === 'frack') : [];
  const val = frack.length ? frack : pool.filter(x => x.typ !== 'frack'); g.andrum = 0; g.nyss = null; if (!val.length) return sen();
  const k = { ...dra(val, x => x.x), a: frack.length ? 1 - n.vem : g.tur, rubrik: 'Paus', paus: 1 }, o = { klar: sen, passa: sen };
  if (sjalvt) return rull(k, o); if (!/säger till/.test(k.x)) delete k.t; kort(k, { ...o, oppet: true });
}
function klarMedKort(poang = 1) {
  const g = S.g; g.andrum = (g.andrum || 0) + 1; g.antal++; g.tyst = 0; g.lugnt = (g.lugnt || 0) + 1;
  const intFaktor = g.intensitet === 'mjukt' ? .7 : g.intensitet === 'utan broms' ? 1.4 : 1;
  const lageFaktor = g.lage === 'snabb' ? 1.5 : 1;
  g.hetta = Math.min(100, g.hetta + (sjalv() ? [0, 0, 0, 0, 20, 17, 15] : [0, 34, 25, 17, 17, 17, 15])[g.niva] * poang * intFaktor * lageFaktor);
  g.tur = 1 - g.tur; tur();
}

/* Ett kort: blottas på olika sätt, sedan text, eventuell timer, klart eller passa. */
function kort(k, o = {}) {
  const g = S.g, text = textAv(k, k.a);
  const klar = () => {
    tagit(k); if (o.klar) return o.klar(); if (S.g.spar) return klarMedKort();
    if (!k.lock) return klarMedKort();
    const vand = !k.lock.scen && ok(k.x, 1 - k.a) && textAv(k, k.a) !== textAv(k, 1 - k.a);
    const mer = a => { villMer(k); if (kan(k.lock, 1, a)) { g.hetta = Math.min(100, g.hetta + 12); g.antal++; spara(); return kort(lockSteg(k.lock, a)); }
      const till = { ...k, a, t: MER / 1000, dold: 0 }, slut = () => { plagg(k.x, a); klarMedKort(); }; timer(till, textAv(till, a), slut); };
    const fullt = sparbar(k, o);
    visa(fyll(), h('p.svag', {}, k.lock.namn), h('h1', {}, 'Vill ni ha mer?'), h('p', {}, fullt ? 'Mer ger lite till. Fullt ut tar er genom hela. Sedan är allt öppet igen.' : 'Mer ger lite till. Sedan är allt öppet igen.'), fyll(),
      knapp('Mer', () => mer(k.a)), fullt && tomknapp('Lek den här fullt ut', () => { g.spar = { id: k.lock.id, a: k.a }; klarMedKort(); }), tomknapp('Vidare', () => klarMedKort()),
      vand && lank('Mer, men byt roller', () => mer(1 - k.a)));
  };
  const passa = () => { g.nyss = null; g.spar = null; if (k.lock) g.mott[k.lock.id] = 'sen'; if (o.passa) return o.passa(); g.tur = 1 - g.tur; tur(); };
  const ruta = h('div.kort.dolt' + (text.length > 125 ? '.lang' : '') + (o.glod ? '.het' : ''), {}, k.rubrik && h('p.svag', {}, k.rubrik), h('p.text', { tabIndex: -1 }, text), k.not && h('p.svag.liten', {}, fmt(k.not, k.a)));
  const under = h('div.in', { style: 'animation:none;display:flex;flex-direction:column;gap:10px' });
  const favKnapp = () => {
    if (!k.lock) return null;
    S.favoriter = S.favoriter || {};
    const id = k.lock.id;
    const b = lank(S.favoriter[id] ? 'Sparad som favorit' : 'Spara favorit', () => {
      if (S.favoriter[id]) delete S.favoriter[id]; else { S.favoriter[id] = true; S.minne[id] = k.lock.basNamn || k.lock.namn; }
      b.textContent = S.favoriter[id] ? 'Sparad som favorit' : 'Spara favorit';
      spara();
    });
    return b;
  };
  const bytScenKnapp = () => k.lock?.scen ? lank('Byt scenario', () => { const s = bytScen(k.lock); if (g.nytt?.id === s.id) { const forspel = g.nytt.plan.filter(x => x.niva); g.nytt.plan = [...forspel, ...s.kort.map((_, f) => ({ f }))]; g.nytt.i = forspel.length; spara(); return nyttSteg(); } kort(lockSteg(s, k.a), { ...o, oppet: true }); }) : null;
  const fram = () => {
    ruta.classList.remove('dolt'); if (st.val.rost) st.las(text);
    under.replaceChildren(...(k.t ? [knapp(slump(['Börja', 'Nu', 'Gör det']), () => timer(k, text, klar)), h('div.rad', {}, tomknapp('Nej', passa), tomknapp('Redan gjort', klar))] : [knapp('Klart', klar), tomknapp('Nej', passa)]), ...(st.rost() ? [lank('Läs upp', () => st.las(text))] : []), ...(k.lock ? [sparbar(k, o) ? sparKnapp(k) : utKnapp(), favKnapp(), bytScenKnapp()].filter(Boolean) : [])); rymma();
  };
  visa(ruta, under);
  if (o.oppet) return fram();
  const bort = blotta(ruta, fram);
  under.append(lank('Visa kortet', bort));
}
let pausad = false;
// Speltid i ms. Hemlig tid tar aldrig mer än tre minuter.
const speltid = k => { const max = k.dold ? 180 : (S.g?.niva >= 5 ? 360 : 270), bas = Math.min(k.t || 75, max); return (k.dold ? bas * (.75 + Math.random() * .25) : bas) * 1000; };
const HEMLIG = 'Hemlig tid. Släpp inte taget.', SNART = 25000;
function timer(k, text, klar, knappText = 'Vidare') {
  let kvar = speltid(k); const hel = kvar; let sist = performance.now(), slag = 0, las;
  const siffra = h('span', {}, ''), hj = h('div.hjarta', { role: 'timer' }, siffra), rad = k.dold ? h('p.svag', {}, HEMLIG) : null;
  visa(fyll(), hj, h('p.stor', { style: text.length > 90 ? 'font-size:27px;line-height:1.2' : 'font-size:33px;line-height:1.15' }, text), rad, fyll(), tomknapp(knappText, () => klar()));
  const vaken = () => navigator.wakeLock?.request('screen').then(l => { if (id) las = l; else l.release(); }).catch(() => {});
  const id = { v: setInterval(() => {
    const nu = performance.now(); if (pausad) { sist = nu; return; } kvar -= nu - sist; sist = nu;
    if (!k.dold) { const s = Math.max(0, Math.ceil(kvar / 1000)); siffra.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
    if (rad && kvar < SNART) rad.textContent = 'Snart.';
    if (nu > slag) { slag = nu + 1150 - 600 * (1 - kvar / hel); st.slag(); hj.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'ease-out' }); }
    if (kvar <= 0) { st.klang(); stopp?.(); stopp = null; siffra.textContent = 'Nu'; if (rad) rad.textContent = 'Tiden är slut.'; scen.querySelector('.knapp').replaceWith(knapp('Vidare', () => klar())); if (S.g && sjalv()) { const t = setTimeout(() => klar(), 4000); stopp = () => clearTimeout(t); } }
  }, 100) };
  vaken(); stopp = () => { clearInterval(id.v); las?.release().catch(() => {}); };
}

/* ---------- Händerna fria: från Hett rullar kvällen av sig själv ---------- */
const sjalv = () => S.g?.rakt || (S.val.auto && S.g.niva >= 4);
function valjKort() { return (Math.random() < .75 && lockKort()) || (Math.random() < .5 && (eget('d') || eget('t'))) || { ...goren(S.g.niva), a: S.g.tur }; }
function rulla() {
  const g = S.g;
  if (g.oppnad !== g.niva) { g.oppnad = g.niva; const forst = !g.rullat; g.rullat = 1; const kor = () => kort(valjKort(), { klar: () => klarMedKort() }); // första kortet på varje nivå blottas för hand
    return forst ? visa(fyll(), h('h1', {}, 'Nu behöver ni händerna till annat.'), h('p', {}, 'Lägg mig där ni ser mig. Jag byter kort själv.'), h('p.svag', {}, 'Vill ni ha mer, tryck var som helst.'), fyll(), knapp('Kom', kor)) : kor(); }
  if ((g.lugnt || 0) >= 2) { g.lugnt = 0; const v = slump(['extra', 'extra', ...(H.banaKvar() ? ['bana', 'bana'] : []), 'avbrott', ...(S.kinks?.dominance !== false && MAKT[g.niva].some(x => ok(x)) ? ['makt'] : [])].filter(x => x !== g.forra)); g.forra = v;
    if (v === 'bana') { g.nyss = null; return H.bana(tur, true); }
    return rull(v === 'extra' ? H.dragExtra() : v === 'avbrott' ? H.dragAvbrott() : { x: slump(MAKT[g.niva].filter(x => ok(x))), a: g.tur, t: 120, rubrik: `${S.namn[g.tur]} bestämmer`, sagt: 1 }); }
  g.forra = ''; rull(valjKort());
}
const NEDRAKNING = ['vanta', 'be', 'nekad', 'tease']; // tio sista sekunderna räknas ner på skärmen
function rull(k, o = {}) {
  const g = S.g, text = k.sagt ? `”${k.x.replace(/”/g, '’')}”` : textAv(k, k.a); let kvar = k.kvar || speltid(k), sist = performance.now(), slag = 0, tryck = sist, las, lever = true;
  const slut = () => { tagit(k); o.klar ? o.klar() : klarMedKort(); }, nej = () => { g.nyss = null; g.spar = null; if (k.lock) g.mott[k.lock.id] = 'sen'; if (o.passa) return o.passa(); g.tur = 1 - g.tur; tur(); };
  const mer = () => { const nu = performance.now(); if (nu - tryck < 1200) return; tryck = nu; st.slag();
    if (k.lock) villMer(k);
    if (k.lock && !o.klar) { tagit(k); if (kan(k.lock, 1, k.a)) { g.hetta = Math.min(100, g.hetta + 8); g.antal++; spara(); return rull({ ...lockSteg(k.lock, k.a), rubrik: `${k.lock.namn}. Mer` }); } }
    kvar += MER; mer0 += MER; svar.textContent = 'Mer då. Tre minuter till.'; svar.animate([{ opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 0 }], 2600); spara(); };
  const svar = h('span.svar', { 'aria-live': 'polite' }), hj = h('span.puls', { 'aria-hidden': 'true' }), hel = kvar, matare = h('b'), rad = k.dold ? h('span.svag.liten', {}, HEMLIG) : null; let mer0 = 0;
  const rakna = NEDRAKNING.includes(k.lock?.id), tips = k.tips || rakna ? h('span.tips', { 'aria-live': 'polite' }) : null, full = kvar; let nrTips = 0;
  const yta = h('button.yta' + (k.het ? '.het' : '') + (text.length > 108 ? '.lang' : ''), { onclick: mer }, hj, k.rubrik && h('span.svag', {}, k.rubrik), h('span.text', {}, text), k.not && h('span.svag.liten', {}, fmt(k.not, k.a)), tips, rad, svar);
  const vand = k.lock?.scen || !ok(k.x, 1 - k.a) || textAv(k, k.a) === textAv(k, 1 - k.a) ? null : k.lock || (/@a/.test(k.x) && /@b/.test(k.x)) ? tomknapp('Tvärtom', () => rull({ ...k, a: 1 - k.a }, o)) : null;
  const bytSc = k.lock?.scen ? tomknapp('Byt scenario', () => { const s = bytScen(k.lock); if (g.nytt?.id === s.id) { const forspel = g.nytt.plan.filter(x => x.niva); g.nytt.plan = [...forspel, ...s.kort.map((_, f) => ({ f }))]; g.nytt.i = forspel.length; spara(); return nyttSteg(); } rull(lockSteg(s, k.a), o); }) : null;
  visa(k.dold ? null : h('div.prickar', { 'aria-hidden': 'true' }, h('i', {}, matare)), yta, g.forbud.length ? h('p.svag.liten', {}, g.forbud.map(f => fmt(f.x, f.a)).join('. ') + '.') : null, h('div.fot', {}, h('div.rad', {}, tomknapp('Nej', nej), vand, bytSc, tomknapp('Vidare', slut)), sparbar(k, o) ? sparKnapp(k, innerHeight < 700 && (text.length > 90 || k.not) ? lank : tomknapp) : k.lock ? utKnapp() : null));
  st.vibrera([40, 60, 40]); if (st.val.rost) st.las(text); spara();
  const id = setInterval(() => { const nu = performance.now(); if (pausad) { sist = nu; return; } kvar -= nu - sist; sist = nu; matare.style.transform = `scaleX(${1 - Math.max(0, kvar) / (hel + mer0)})`; if (rad) rad.textContent = kvar < SNART ? 'Snart.' : HEMLIG;
    if (nu > slag) { slag = nu + 1150 - g.niva * 60; st.slag(); hj.animate([{ transform: 'scale(1)', opacity: .5 }, { transform: 'scale(1.16)', opacity: .95 }, { transform: 'scale(1)', opacity: .5 }], { duration: 520, easing: 'ease-out' }); }
    if (k.byt && kvar < full * .5) { st.klang(); return rull({ ...k, a: 1 - k.a, byt: 0, tips: null, kvar: Math.max(kvar, 45000), rubrik: 'Byt roller' }, o); }
    if (rakna && !k.byt && kvar > 0 && kvar <= 10000) { const n = String(Math.ceil(kvar / 1000)); if (tips.textContent !== n) { tips.className = 'tips tio'; tips.textContent = n; if (st.val.rost) st.las(n); } } else if (tips?.classList.contains('tio')) { tips.className = 'tips'; tips.textContent = ''; }
    if (k.tips && kvar > 12000 && nrTips < k.tips.length && kvar < full * (k.byt ? .8 : [.7, .35][nrTips])) { tips.textContent = k.tips[nrTips++]; tips.animate([{ opacity: 0, filter: 'blur(10px)' }, { opacity: 1, filter: 'none' }], 700); st.klang(); if (st.val.rost) st.las(tips.textContent); }
    if (kvar <= 0) { st.klang(); slut(); } }, 100);
  navigator.wakeLock?.request('screen').then(l => { if (lever) las = l; else l.release(); }).catch(() => {});
  stopp = () => { lever = false; clearInterval(id); las?.release().catch(() => {}); };
}

/* ---------- Händelser ---------- */
function duell() {
  const g = S.g, k = dra(DUELL.filter(x => x.h <= g.niva && x.h >= g.niva - 2 && ok(x.x)), x => x.x) || dra(DUELL.filter(x => x.h <= g.niva && ok(x.x)), x => x.x) || DUELL[0];
  kort({ x: k.x, a: g.tur, rubrik: 'Duell' }, { klar: () => visa(fyll(), h('h1', {}, 'Vem föll först?'), fyll(), ...[0, 1].map(i => knapp(S.namn[i], () => forlorar(i, `${S.namn[i]} förlorade duellen.`, () => klarMedKort()))), lank('Oavgjort', () => klarMedKort())) });
}
function forbud() {
  const g = S.g; if (g.rakt) return tur();
  const k = dra(FORBUD.filter(f => f.h <= g.niva && f.till > g.niva && f.till <= g.max + 1 && !g.forbud.some(x => x.x === f.x)), x => x.x), a = g.tur;
  kort({ x: k.x + '.', a, rubrik: 'Nytt förbud', not: `Gäller ${k.till <= g.max ? `tills ni når ”${NIVA[k.till].namn}”` : 'ända till finalen'}. Bryter någon det trycker ni på förbudet, och spelet säger vad det kostar.` }, { klar: () => { g.forbud.push({ x: k.x, till: k.till, a }); klarMedKort(); } });
}
function makt(varv = 0) {
  const g = S.g, a = varv ? 1 - g.tur : g.tur;
  let pool = MAKT[g.niva].filter(x => ok(x, a));
  // För raka par: om kvinnan bestämmer och pegging inte är valt, hoppa över order där hon går in i honom
  if (raktPar() && S.kon[a] === 'kvinna' && S.kinks?.peg === false) {
    pool = pool.filter(x => !/går in i dig|är inne i dig|jag är inne|jag går in/i.test(x));
  }
  const tre = blanda(pool).slice(0, 3), vidare = () => varv ? klarMedKort(1.4) : makt(1);
  visa(h('p.svag', {}, varv ? 'Rollerna är ombytta' : 'Maktkort'), h('h1', {}, `${S.namn[a]} bestämmer i två minuter.`), h('p.svag', {}, `Välj en order och säg den högt. ${S.namn[1 - a]} lyder, eller säger stopp.`), fyll(),
    h('div', {}, tre.map(x => h('button.val', { onclick: () => timer({ t: 120 }, x, () => { plagg(x, a); vidare(); }, 'Avsluta ordern') }, h('b', { style: 'font-size:27px' }, x)))), lank('Nej, inte det här', vidare));
}
/* Båda håller ett finger på skärmen samtidigt. */
function troskel() {
  const g = S.g, sista = g.niva >= g.max, nere = [false, false]; let t = 0;
  const vidare = () => { st.klang(); if (sista) return byggFinal(); g.niva++; g.hetta = 0; const k = har(), tak = g.niva >= 5 ? 0 : g.niva === 4 ? 1 : 3, av = Math.max(...k) > tak; g.klad = k.map(x => Math.min(x, tak)); spara(); visa(fyll(), h('h1', { style: 'font-size:clamp(56px,17vw,84px)' }, NIVA[g.niva].namn), h('p', {}, NIVA[g.niva].rad), S.ord && g.niva >= 4 && h('p.svag', {}, `Ordet är ”${S.ord}”.`), av && h('p.stor', { style: 'font-size:28px' }, tak ? 'Av med allt utom underkläderna.' : 'Av med det sista.'), fyll(), knapp('Kom', tur)); };
  const satt = (i, v) => { if (nere[i] === v) return; nere[i] = v; b[i].classList.toggle('nere', v); b[i].setAttribute('aria-pressed', v); clearInterval(t); if (nere[0] && nere[1]) { let n = 0; st.slag(); t = setInterval(() => { st.slag(); if (++n >= 3) { clearInterval(t); vidare(); } }, 700); } };
  const b = [0, 1].map(i => h('button', { 'aria-pressed': 'false', onpointerdown: e => { if (e.pointerType === 'mouse') return satt(i, !nere[i]); e.currentTarget.setPointerCapture(e.pointerId); satt(i, true); }, onpointerup: e => e.pointerType !== 'mouse' && satt(i, false), onpointercancel: () => satt(i, false), oncontextmenu: e => e.preventDefault(), onclick: e => { if (e.detail === 0) satt(i, !nere[i]); } }, S.namn[i]));
  visa(h('h1', {}, sista ? 'Redo för finalen?' : `Vill ni vidare till ”${NIVA[g.niva + 1].namn}”?`), h('p.svag', {}, 'Lägg varsitt finger här och håll kvar. Den som vill vänta släpper.'), h('div.tum', {}, b), tomknapp('Vi dröjer oss kvar', () => { g.hetta = 45; tur(); }), !sista && g.niva > 1 && lank('Ta finalen redan här', () => { g.max = g.niva; troskel(); }));
  stopp = () => clearInterval(t);
}

const H = handelser({ forlorar, ok, plagg, S, h, visa, knapp, tomknapp, lank, fyll, fmt, slump, dra, st, kort, timer, spara, satt: f => { stopp = f; }, pausad: () => pausad });

/* ---------- Final och efteråt ---------- */
function byggFinal() {
  const g = S.g, val = starkast().filter(l => textOk(l.slut, S.kinks) && (!l.stegvis || (g.fas[l.id] || 0) >= l.kort.length - 1)), sex = g.max >= 5 && raktPar();
  const extra = sex ? (g.max >= 6 ? 3 : 2) : 0;
  if (val.length + extra < 2) return startaFinal(val[0] || (sex ? 'fram' : null));
  const valKnapp = (t, v) => h('button.val', { onclick: () => startaFinal(v) }, h('b', {}, t));
  // Överraska oss: allt ni gillat, och sådant som inte hunnit komma. Aldrig bortvalt eller nekat.
  const nytt = LOCKELSE.filter(l => !l.scener && g.mott[l.id] !== 'sen' && !val.includes(l) && kinkOk(l) && textOk(l.slut, S.kinks) && gar(l.slut));
  const alla = [...val, ...nytt, ...(sex ? ['fram', 'bak', ...(g.max >= 6 ? ['rider'] : [])] : [])];
  visa(h('p.svag', {}, 'Finalen'), fyll(), h('h1', {}, 'Hur vill ni avsluta?'), h('p.svag', {}, 'Ett val. Det är det som händer nu.'), fyll(),
    h('div', {}, ...val.slice(0, 3).map(l => valKnapp(l.namn, l)), sex && valKnapp('Han går in framifrån', 'fram'), sex && valKnapp('Han tar henne bakifrån', 'bak'), sex && g.max >= 6 && valKnapp('Hon rider', 'rider')),
    lank('Överraska oss', () => startaFinal(alla[Math.random() * alla.length | 0])));
}
function startaFinal(val) {
  const g = S.g, s = [], a = g.tur, sex = {
    fram: { x: '@a mellan @bs ben, med munnen och händerna, tills @b kommer.', mf: '@hon ligger på rygg och särar på benen. @han går in i henne framifrån och stöter tills hon kommer.', rubrik: 'Framifrån' },
    bak: { x: '@b på knä. @a bakom, munnen i nacken och handen mellan @bs ben, tills @b kommer.', mf: '@hon på knä, händerna i madrassen. @han står bakom henne, är inne och stöter tills hon kommer. En hand i nacken.', rubrik: 'Bakifrån' },
    rider: { x: '@a sitter över @b och rör @bs @genitalB tills @b kommer.', mf: '@hon sätter sig på @han och rider tills han kommer. Hon bestämmer takten och hur djupt.', rubrik: 'Hon rider' },
  };
  if (g.forbud.length) s.push({ x: 'Alla förbud är hävda. Gör genast det ni inte fick.', a, t: 90 });
  if (val && sex[val]) s.push({ ...sex[val], a });
  else if (val && val.id) {
    // Kräver ämnet förberedelse följer stegen ni inte har gjort med in i finalen.
    if (val.stegvis) for (const k of val.kort.slice(g.fas[val.id] || 0)) if (gar(k.x)) s.push({ ...k, a, rubrik: val.namn, not: val.not, lock: val });
    if (g.max >= 5) s.push({ x: val.slut, mf: val.mf, fm: val.fm, a, t: 300, dold: 1, rubrik: g.mer?.[val.id] ? `${val.namn}. Det ni inte kunde låta bli.` : val.namn, not: val.not, lock: val });
    else { const f = Math.min(val.kort.length - 1, Math.max(0, g.max - val.h)), k = val.kort[f]; s.push(k && gar(k.x) ? { ...k, a, rubrik: val.namn, not: val.not, lock: val } : { x: val.slut, mf: val.mf, fm: val.fm, a, rubrik: val.namn, not: val.not, lock: val }); }
  } else s.push({ ...goren(g.max, 1 - a), a: 1 - a });
  if (s.length < 2) s.push({ ...FINAL[g.max], a, rubrik: 'Sista kortet' });
  g.forbud = []; g.slut = { steg: s, i: 0 }; g.hetta = 100; spara(); final();
}
function final() {
  const g = S.g, k = g.slut.steg[g.slut.i], vidare = () => { g.slut.i++; spara(); final(); };
  if (!k) return efterat();
  if (k === 'skuld') return vidare(); // från en äldre version
  if (k.lock) k.lock = amne(k.lock.id); sjalv() && k.t && (g.slut.i || g.nytt) ? rull(k, { klar: vidare, passa: vidare }) : kort(k, { klar: vidare, passa: vidare });
}
// Tre kort räcker: ligg kvar, något för kroppen, och en sak att ta med sig.
function efterat(i = 0, lista = [EFTERAT[0], slump([EFTERAT[1], EFTERAT[2], EFTERVARD[4].x]), slump([EFTERAT[3], EFTERVARD[2].x])]) {
  topp(); st.niva(1); st.varme(.15);
  if (i < lista.length) { visa(fyll(), h('h1', {}, lista[i]), fyll(), knapp(i < lista.length - 1 ? 'Nästa' : 'Klart', () => efterat(i + 1, lista))); st.niva(1); st.varme(.15); return; }
  // Varsin skuld innan ni somnar, för den som inte redan skrivit under en i kväll.
  const utan = blanda([0, 1]).find(v => !(S.g.brevVem || []).includes(v)); if (utan !== undefined && S.brev.length < 8 && S.g.antal > 5) return brev(utan, S.g.brevVem?.length ? `Och nu ${S.namn[utan]}` : 'Innan ni somnar', () => efterat(i, lista));
  const g = S.g, ids = Object.keys(g.mott).filter(id => g.mott[id] === 'ja' && typeof S.minne[id] === 'string'), min = Math.max(1, Math.round((Date.now() - g.start) / 60000));
  visa(h('h1', {}, ids.length ? 'Det här vågade ni ikväll' : 'Det var er kväll'), h('p.svag', {}, `${g.antal} kort${min < 600 ? ` på ${min} ${min === 1 ? 'minut' : 'minuter'}` : ''}.`), ids.length ? h('ul.lista', {}, ids.map(id => h('li', {}, h('h2', {}, S.minne[id])))) : null, fyll(), knapp('God natt', () => { minns(); S.g = null; spara(); start(); })); st.niva(1); st.varme(.15);
}

/* ---------- Meny, egna kort, paus ---------- */
const stang = () => { ark.hidden = true; ark.replaceChildren(); };
const oppna = (...b) => { ark.replaceChildren(h('div', {}, ...b)); ark.hidden = false; ark.scrollTop = 0; ark.querySelector('button')?.focus({ preventScroll: true }); };
function regler() {
  oppna(h('h1', {}, 'Reglerna'), h('ul.lista', {}, ['Skärmen är öppen för er båda. Bara hemliga uppdrag läser ni en i taget.', 'Gör, Chansa eller Sanning. Ni turas om. Sanning kan leda till något direkt, eller bara berätta hur du vill ha det.', 'Varje kort gör er varmare. När det inte går att hålla emot längre väljer ni tillsammans om ni går vidare.', 'Ibland händer det något mellan korten. Häng med.', 'Från ”Hett” byter korten av sig själva. Tryck var som helst för mer.', 'Bryter någon ett förbud trycker ni på det. Spelet säger direkt vad den som föll ska göra.', 'Säg nej när du vill. Ingen frågar varför, och det kommer inte tillbaka ikväll.', 'Ibland kommer en paus. Drick något, eller låt det vara plågsamt.', 'Ett skuldebrev ska betalas inom en månad. Det går alltid att säga nej, både när det skrivs och när det drivs in.', `Säger någon ${S.ord ? `”${S.ord}”` : '”stopp”'} så stannar ni direkt. Två klapp betyder samma sak.`, 'Pausknappen uppe till höger släcker skärmen.'].map(x => h('li', {}, x))), fyll(), knapp('Stäng', stang));
}
function meny() {
  const g = S.g, vx = (n, t) => { const b = h('button.kryss', { role: 'switch', 'aria-checked': String(S.val[n]), onclick: () => { S.val[n] = st.val[n] = !S.val[n]; b.setAttribute('aria-checked', S.val[n]); st.vackLjud(); spara(); } }, h('i'), h('span', {}, t)); return b; };
  const kvall = g && !g.slut, fri = kvall && !g.nytt; // i Testa något nytt är ordningen fast
  let sakert = false; const radera = h('button.lank', { onclick: () => { if (!sakert) { sakert = true; radera.textContent = 'Säker? Tryck igen för att radera allt'; return; } localStorage.removeItem(KEY); location.reload(); } }, 'Radera allt från mobilen');
  oppna(h('h1', {}, 'Meny'), h('div', {}, vx('ljud', 'Hjärtslag och ljud'), 'vibrate' in navigator ? vx('vib', 'Vibration') : null, vx('auto', 'Händerna fria från ”Hett”'), st.rost() ? vx('rost', 'Läs upp korten') : null),
    fri && tomknapp(g.niva < g.max ? 'Vi vill vidare nu' : 'Vi vill till finalen nu', () => { g.hetta = 100; stang(); tur(); }), fri && g.niva > 1 && tomknapp('Ta det lugnare', () => { g.niva--; g.hetta = 30; stang(); tur(); }),
    kvall && tomknapp('Vad har ni på er?', pasig), tomknapp('Egna kort', egna), S.brev.length ? tomknapp('Obetalda skulder', skulder) : null, lank('Reglerna', regler), kvall && tomknapp('Avsluta kvällen mjukt', () => { g.slut = { steg: [], i: 0 }; g.forbud = []; spara(); stang(); final(); }), fyll(), radera, knapp('Stäng', stang));
}
function egna() {
  let typ = 'd', niva = 4;
  const f = h('textarea', { maxLength: 260, 'aria-label': 'Kortets text', placeholder: 'Skriv precis så rakt som ni vill' });
  const infoga = (t, v) => tomknapp(t, () => { f.setRangeText(v, f.selectionStart, f.selectionEnd, 'end'); f.focus(); });
  const grupp = (etikett, val, nu, satt) => { const b = val.map(([v, t]) => h('button', { role: 'radio', 'aria-checked': v === nu, onclick: () => { satt(v); b.forEach((x, i) => x.setAttribute('aria-checked', val[i][0] === v)); } }, t)); return h('div.tre', { role: 'radiogroup', 'aria-label': etikett }, b); };
  const nv = h('select.falt', { 'aria-label': 'Nivå', onchange: () => { niva = +nv.value; } }, [1, 2, 3, 4, 5, 6].map(n => h('option', { value: n, selected: n === niva }, NIVA[n].namn)));
  oppna(h('h1', {}, 'Egna kort'), h('p.svag', {}, 'Korten blandas in i leken och sparas bara i den här mobilen. Texten göms direkt, så att den blir en överraskning.'), f,
    h('div.rad', {}, infoga('Den som drar', '@a'), infoga('Partnern', '@b')), h('p.svag.liten', {}, '@a och @b byts ut mot era namn när kortet dras.'), grupp('Typ', [['d', 'Gör'], ['t', 'Sanning']], typ, v => { typ = v; }), h('label', {}, h('span', {}, 'Dyker upp från och med'), nv),
    knapp('Lägg i leken', () => { const x = f.value.trim(); if (!x) return f.focus(); S.egna.push({ id: 'e' + Date.now(), x, typ, niva }); spara(); egna(); }),
    S.egna.length ? h('ul.lista', {}, S.egna.map((e, i) => h('li.rad', { style: 'align-items:center' }, h('span', {}, `Hemligt kort ${i + 1}, ${NIVA[e.niva].namn}`), h('button.lank', { style: 'flex:none', onclick: () => { S.egna.splice(i, 1); spara(); egna(); } }, 'Ta bort')))) : null, fyll(), knapp('Stäng', stang, '.tom'));
}
let klocka;
function paus() {
  if (!svart.hidden) return; pausad = true; st.frys(true); const tid = h('time'), visaTid = () => { tid.textContent = new Date().toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' }); };
  let t; const slapp = () => clearTimeout(t), upp = () => { clearInterval(klocka); svart.hidden = true; pausad = false; st.frys(false); };
  const k = h('button', { onpointerdown: () => { t = setTimeout(upp, 700); }, onpointerup: slapp, onpointerleave: slapp, onpointercancel: slapp, oncontextmenu: e => e.preventDefault(), onclick: e => { if (e.detail === 0) upp(); } }, 'Håll in för att fortsätta');
  visaTid(); klocka = setInterval(visaTid, 5000); svart.replaceChildren(tid, k); svart.hidden = false; k.focus({ preventScroll: true });
}
$('paus').onclick = paus; $('meny').onclick = meny;
document.addEventListener('visibilitychange', () => { if (document.hidden && S.g) paus(); });
addEventListener('keydown', e => { if (e.key === 'Escape') { if (!ark.hidden) stang(); else if (S.g) paus(); } });
addEventListener('pointerdown', st.vackLjud, { once: true });
start();

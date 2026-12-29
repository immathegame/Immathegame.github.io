// Det som plötsligt händer mellan korten. @a är den vars tur det är.
const HJUL = {
  gor: { 1: ['Viska mot', 'Blås på'], 2: ['Kyss', 'Smek', 'Andas mot', 'Bit i'], 4: ['Slicka', 'Sug på', 'Håll fast', 'Pressa läpparna mot'], 5: ['Använd munnen på', 'Släpp inte taget om', 'Krama och kyss', 'Fingra', 'Knulla'] },
  var: { 1: ['örat', 'nacken', 'handleden'], 2: ['halsen', 'nyckelbenet', 'underläppen'], 3: ['magen', 'ryggslutet', 'insidan av låret'], 4: ['bröstet', 'rumpan', 'höften'], 5: ['mellangården', 'innerlåren ända upp', 'hela framsidan', 'fitta', 'kuk', 'röv'] },
  hur: { 1: ['alldeles för långsamt', 'med slutna ögon', 'som om det är förbjudet'], 2: ['utan händer', 'från fel håll först', 'tills det hörs'], 4: ['tills det inte går att ligga still', 'och stanna precis innan', 'medan du säger vad som kommer sen'], 5: ['tills rösten bryts', 'utan att be om lov', 'så hårt ni båda vill', 'tills du kommer', 'djupare'] } };
const STUBIN = [null,
  'Håll den andras blick i fem sekunder. Skicka vidare.',
  'Lägg handen mellan den andras ben, utanpå kläderna, och tryck till. Skicka vidare.',
  'Kyss den andras hals. Skicka vidare.',
  'Stick in handen under kläderna och lägg den på könet. Rör långsamt. Skicka vidare.',
  'Ge den andre oralsex så länge du har mobilen. Skicka vidare.',
  'Den som har mobilen är inne i den andra och stöter långsamt. Skicka vidare.'];
const PLOTSLIGT = [
  { h: 1, x: 'Släck alla lampor utom en.' }, { h: 1, x: 'Flytta er så nära att ni delar luft.' }, { h: 1, x: 'Sätt på en låt ni borde ha haft sex till.' },
  { h: 2, x: 'Frys. Stanna exakt där ni är.', t: 20 }, { h: 2, x: '@b väljer ett plagg. @a tar av sig det.' }, { h: 2, x: 'Inga ord förrän nästa kort är klart. Bara andning och stön.', tyst: 1 },
  { h: 3, x: 'Av med ett plagg. Båda. Nu.' }, { h: 3, x: 'Byt rum. Lämna kvar något av det ni har på er.' }, { h: 3, x: '@b blundar tills nästa kort är klart.' },
  { h: 4, min: 4, max: 4, x: 'Underkläderna är kvar. Dra ner dem en bit, men gå inte in.' }, { h: 4, x: '@as händer lämnar inte @bs kropp förrän nästa kort är klart.' },
  { h: 5, x: 'Byt plats. Den som var underst tar över och styr.' }, { h: 5, x: 'Sluta. Rör er inte. Titta bara. Sära på benen.' }, { h: 6, x: 'Stanna exakt där ni är. Är ni inne i varandra, stanna kvar inne. Tjugo sekunder. Sedan stöt djupare och hårdare.' }];
const EXTRA = [
  { h: 1, x: '@a, viska i @bs öra: ”Om en timme har du inget på dig, och då tar jag god tid på mig. Jag ska slicka dig tills du skakar.”' },
  { h: 2, x: '@b mot väggen, händerna över huvudet. @a, låt händerna gå över hela framsidan, utanpå kläderna. Tryck till mot könet, utanpå kläderna.', t: 90 },
  { h: 2, x: '@a, ställ dig bakom @b och låt händerna gå från magen och nedåt. Stanna en centimeter ovanför byxkanten. Viska vad du vill göra sen.', t: 75 },
  { h: 3, x: 'Gå till fönstret, bakom fördragna gardiner. @b lutar händerna mot fönsterbrädan. @a står tätt bakom, kysser nacken och lägger handen på @bs @genitalB och rör långsamt.', t: 150 },
  { h: 3, x: '@b får inte använda händerna. @a ger @b oralsex och rör @bs @genitalB med fingrarna. @b får bara säga ”mer”.', t: 150 },
  { h: 4, min: 4, max: 4, x: 'Dra ner @bs underkläder. @b lutar sig över bordskanten och särar på benen. @a på knä bakom, tungan på @bs @genitalB. Gå inte in.', t: 180 },
  { h: 4, x: '@a rör @bs @genitalB med handen och stannar var tionde sekund. @b säger ”snälla, mer”. Då fortsätter @a.', t: 180 },
  { h: 5, x: '@b på sängkanten, benen isär. @a drar @b ut mot sig, går in och stöter. Håll i höfterna.', t: 240 },
  { h: 5, x: '@b, armarna på ryggen. @a ger @b oralsex tills @b kommer. Ta inte bort munnen förrän det är över.', t: 270 },
  { h: 6, x: 'Tre ställningar på fem minuter: @a överst, @b överst, sedan bakifrån. Ingen paus mellan bytena. Stön högt.', t: 300 },
  { h: 6, x: '@a är inne i @b, håller i höfterna och stöter hårdare än ni brukar. ”Mjukare” gäller direkt. Säg ”min” när du stöter till.', t: 300 },
  { h: 5, x: '@a håller i @bs hår, drar @b närmare och viskar: ”Jag vill känna när du kommer.”', t: 120 },
  { h: 6, x: '@a är inne i @b. Kom där, och säg högt: ”Jag kommer.”', t: 180 },
  { h: 4, x: 'Byt vem som styr. Den som inte styrde tar över helt nästa kort.' },
  { h: 3, x: 'En av er får inte använda händerna nästa kort. Bara munnen och kroppen.' },
  { h: 5, x: 'Stanna helt. Titta på varandra i 30 sekunder. Ingen rör någon.' },
  { h: 4, x: 'Ni får bara använda munnen i två minuter. Sedan fortsätter ni som vanligt.' },
  { h: 2, x: '@a viskar: ”Jag har varit kåt på dig hela dagen.” Bara en gång.' },
  { h: 3, x: 'Gör om exakt det ni just gjorde, samma ställe på kroppen, men hälften så fort.' },
  { h: 4, x: 'Den som styr får bestämma ställning nästa kort.' }];
const UPPDRAG = ['Dra handen från @bs knä upp mellan benen. Låt handflatan ligga mot könet, utanpå kläderna.', 'Kyss @bs nacke. En enda gång.', 'Håll kvar @bs blick tre sekunder för länge.', 'Dra fingrarna genom @bs hår.', 'Flytta dig så nära att era ben rör vid varandra.', 'Bit @b i örat.', 'Stryk med tummen över @bs läppar.', 'Viska ”jag vill känna när du kommer” i @bs öra.', 'Lägg handen på @bs kön, utanpå kläderna, och låt den ligga kvar utan att säga något.'];
// Banor: stegen byts av sig själva så att händerna är fria.
const BANA = [null,
  { namn: 'Utan att röra', steg: [['Titta på varandras läppar.', 15], ['Luta er närmare.', 15], ['Närmare. Nudda inte.', 20], ['En enda kyss. Kort.', 15]] },
  { namn: 'Smygvägen', steg: [['@a, kyss halsen.', 20], ['Tillbaka upp till örat.', 20], ['@b, din tur. Lägre.', 25], ['Munnar. Nu.', 30]] },
  { namn: 'Nedför', steg: [['@a börjar vid nyckelbenet.', 25], ['Ner till magen.', 25], ['Ner till låren. Bara runt om.', 30], ['Byt. @b tar samma väg.', 45]] },
  { namn: 'Händerna fulla', steg: [['@a, bara fingertopparna på @bs @genitalB. Långsamma cirklar.', 30], ['Hela handen på @bs @genitalB. Samma ställe.', 30], ['Snabbare, hela handen, fortfarande på @bs @genitalB.', 30], ['Helt stilla. Handen ligger kvar på @bs @genitalB.', 12], ['Börja om, och lägg till munnen: @oralB. Handen stannar kvar.', 60]] },
  { namn: 'Upp och ner', steg: [['@a, @oralB. Långsamt, hela tiden.', 45], ['Snabbare. Munnen stannar på @bs @genitalB.', 35], ['Stanna. Titta upp. Munnen en centimeter ifrån @bs @genitalB.', 12], ['@b, lägg handen bakom @as huvud och styr hur djupt och fort.', 50], ['Byt plats. @b, @oralA. @a styr takten med handen i håret.', 60]] },
  { namn: 'Utan nåd', steg: [['@a är inne i @b. Långsamma stötar, så djupt det går, sedan nästan ut.', 45], ['@a, sakta ner tills ni nästan ligger stilla. Stanna kvar inne.', 20], ['@a, hårdare och snabbare stötar. @b håller i @a.', 45], ['Helt stilla. @a är kvar djupt inne i @b. Ingen rör sig.', 15], ['Samma djupa stötar igen. Ännu hårdare.', 45], ['@a slutar inte stöta förrän en av er kommer.', 75]] }];

export function handelser({ S, h, visa, knapp, tomknapp, lank, fyll, fmt, slump, dra, st, kort, timer, spara, satt, pausad, forlorar, ok, plagg }) {
  const nivaer = o => { const min = Math.max(1, S.g.niva - 2); const vald = Object.keys(o).filter(n => n <= S.g.niva && n >= min); return (vald.length ? vald : Object.keys(o).filter(n => n <= S.g.niva)).flatMap(n => o[n]).filter(x => ok(x)); };
  const plotsligt = (t, sen, ms = 1500) => { visa(fyll(), h('h1.small', {}, t), fyll()); st.klang(); let id; const vakt = () => { if (pausad()) id = setTimeout(vakt, 400); else sen(); }; id = setTimeout(vakt, ms); satt(() => clearTimeout(id)); };

  const RESERV = { x: 'Kyss varandra tills tiden är ute.', t: 45 };
  const stubinrad = n => { while (n > 1 && !ok(STUBIN[n])) n--; return STUBIN[n]; };

  function hjul(klar) {
    const g = S.g, listor = [nivaer(HJUL.gor), nivaer(HJUL.var), nivaer(HJUL.hur)], rutor = listor.map(l => h('b.rulle', {}, slump(l))); let i = 0, varv = 0;
    const id = setInterval(() => { if (pausad()) return; varv++; for (let k = i; k < 3; k++) rutor[k].textContent = listor[k][(varv + k * 2) % listor[k].length]; }, 75);
    const under = h('div', { style: 'display:flex;flex-direction:column;gap:10px' });
    const nu = knapp('Nu', () => { rutor[i].textContent = slump(listor[i]); rutor[i].classList.add('satt'); st.slag(); if (++i === 3) { clearInterval(id); st.klang(); under.replaceChildren(knapp('Klart', klar), h('div.rad', {}, tomknapp('Snurra om', () => hjul(klar)), tomknapp('Nej', klar))); } });
    under.append(nu); visa(h('p.svag', {}, `${S.namn[g.tur]} stannar hjulen och gör det som står där.`), fyll(), h('div.rullar', {}, rutor), fyll(), under); satt(() => clearInterval(id));
  }
  function stubin(klar) {
    const g = S.g; let hos = g.tur, kvar = 18000 + Math.random() * 27000, sist = performance.now(), slag = 0;
    const namn = h('h1.small', {}, S.namn[hos]), vidare = knapp(`Till ${S.namn[1 - hos]}`, () => { hos = 1 - hos; namn.textContent = S.namn[hos]; vidare.textContent = `Till ${S.namn[1 - hos]}`; st.vibrera(15); });
    visa(h('p.svag', {}, 'Stubinen brinner. Gör det som står och lämna över. Den som håller mobilen när den tar slut förlorar.'), fyll(), namn, h('p.stor', { style: 'font-size:30px' }, stubinrad(g.niva === 3 && Math.min(...g.klad) < 1 ? 4 : g.niva)), fyll(), vidare, lank('Nej, inte nu', klar));
    const id = setInterval(() => { const nu = performance.now(); if (pausad()) { sist = nu; return; } kvar -= nu - sist; sist = nu; if (nu > slag) { slag = nu + Math.max(260, Math.min(1100, kvar / 22)); st.slag(); } if (kvar <= 0) { clearInterval(id); forlorar(hos, `Där tog den slut. ${S.namn[hos]} förlorade.`, klar); } }, 60); satt(() => clearInterval(id));
  }
  function reflex(klar) {
    let lage = 'vanta', id; const vinn = i => { if (lage === 'slut') return; const tjuv = lage === 'vanta', v = tjuv ? 1 - i : i; lage = 'slut'; clearTimeout(id); forlorar(1 - v, tjuv ? `${S.namn[i]} kunde inte hålla sig och förlorade.` : `${S.namn[v]} var snabbast.`, klar); };
    const b = [0, 1].map(i => h('button', { onpointerdown: () => vinn(i), onclick: e => { if (e.detail === 0) vinn(i); }, oncontextmenu: e => e.preventDefault() }, S.namn[i])), rad = h('h1', {}, 'Vänta på hjärtat.');
    visa(rad, h('p.svag', {}, 'Först att trycka när skärmen slår vinner. För tidigt förlorar.'), h('div.tum.snabb', {}, b), lank('Nej, inte nu', klar));
    const sla = () => { if (pausad()) { id = setTimeout(sla, 900); return; } lage = 'nu'; rad.textContent = 'Nu!'; b.forEach(x => x.classList.add('nere')); st.slag(); }; id = setTimeout(sla, 2500 + Math.random() * 5000); satt(() => clearTimeout(id));
  }
  function uppdrag(klar) {
    const g = S.g, a = g.uppdrag ? 1 - g.uppdrag.a : Math.random() * 2 | 0, k = dra(UPPDRAG.filter(x => ok(x)).map(x => ({ x })), x => x.x);
    visa(fyll(), h('h1', {}, `Hemligt uppdrag till ${S.namn[a]}.`), h('p.svag', {}, `${S.namn[1 - a]}, blunda.`), fyll(), knapp(`Jag är ${S.namn[a]}`, () => { g.uppdrag = { a, x: k.x, pagar: true, antal: g.antal }; spara();
      visa(h('p.svag', {}, 'Gör det här under nästa kort. Säg inget om det.'), fyll(), h('p.stor', {}, fmt(k.x, a)), fyll(), h('p.svag.liten', {}, `När kortet är klart får ${S.namn[1 - a]} veta.`), knapp('Göm det', klar)); }), lank('Nej, inte nu', klar));
  }
  function uppdragKlart(klar) {
    const u = S.g.uppdrag; u.pagar = false; spara(); visa(fyll(), h('p.svag', {}, `${S.namn[u.a]} hade ett hemligt uppdrag`), h('h1', {}, fmt(u.x, u.a)), h('p', {}, `Märkte ${S.namn[1 - u.a]} vad som pågick?`), fyll(), knapp('Nej', () => forlorar(1 - u.a, `${S.namn[u.a]} kom undan med det.`, klar)), tomknapp('Ja', () => forlorar(u.a, `${S.namn[u.a]} blev påkommen.`, klar)), lank('Det blev aldrig av', klar));
  }
  function stilla(klar) {
    const g = S.g, a = g.tur, b = 1 - a, slut = rorde => rorde ? forlorar(b, 'Den rörde sig.', klar) : forlorar(a, `${S.namn[b]} låg helt still.`, klar);
    const kor = () => {
      let kvar = 45000, sist = performance.now(), slag = 0, fas = 'lagg', medel = null, matt = 0; const start = performance.now() + 5000, rad = h('h1', {}, 'Lägg ner den nu.'), under = h('div', { style: 'display:flex;flex-direction:column;gap:10px' }, tomknapp('Avbryt', klar));
      visa(fyll(), rad, h('p.stor', { style: 'font-size:28px' }, `${S.namn[b]} ligger still. ${S.namn[a]}, kyss, blås och stryk.`), fyll(), under);
      const ror = e => { const q = e.accelerationIncludingGravity; if (!q || q.x === null || pausad()) return; matt++; const v = [q.x, q.y, q.z]; if (!medel) { medel = v; return; } const d = Math.hypot(...v.map((x, i) => x - medel[i])); medel = medel.map((x, i) => x + (v[i] - x) * .12); if (fas === 'nu' && d > 2.1) { stad(); slut(true); } };
      const id = setInterval(() => { const nu = performance.now(); if (pausad()) { sist = nu; return; }
        if (fas === 'lagg') { if (nu < start) { sist = nu; return; } fas = 'nu'; rad.textContent = 'Ligg still.'; st.klang(); if (matt < 3) under.replaceChildren(knapp('Den rörde sig', () => slut(true)), tomknapp('Avbryt', klar)); }
        kvar -= nu - sist; sist = nu; if (nu > slag) { slag = nu + 1000; st.slag(); } if (kvar <= 0) { stad(); slut(false); } }, 80);
      const stad = () => { clearInterval(id); removeEventListener('devicemotion', ror); }; addEventListener('devicemotion', ror); satt(stad);
    };
    visa(fyll(), h('h1', {}, fmt('Lägg mobilen på @bs mage.', a)), h('p', {}, `${S.namn[b]} får inte röra sig på 45 sekunder. ${S.namn[a]}, kyss halsen, blås på magen och stryk längs låren. Rör inte mobilen.`), h('p.svag', {}, 'Rör den sig förlorar den som ligger ner.'), fyll(), knapp('Vi är redo', async () => { try { await globalThis.DeviceMotionEvent?.requestPermission?.(); } catch { /* spelas utan sensor */ } kor(); }), lank('Nej, inte nu', klar));
  }
  const banaKvar = () => !S.g.banor?.includes(S.g.niva); // varje sekvens högst en gång per kväll
  function bana(klar, sjalv) {
    const g = S.g; (g.banor ??= []).push(g.niva); const b = { ...BANA[g.niva], steg: BANA[g.niva].steg.filter(x => ok(x[0])) }, a = g.tur; let i = -1, kvar = 0, sist = performance.now(), slag = 0;
    const text = h('h1', { 'aria-live': 'assertive' }, ''), prickar = b.steg.map(() => h('i', {}, h('b'))), puls = h('span.puls', { 'aria-hidden': 'true' }), snart = h('p.svag', {}, ''), start = () => {
      visa(h('div.prickar', { 'aria-hidden': 'true' }, prickar), h('div.bana', {}, puls, text, snart), h('div.rad', {}, tomknapp('Avsluta', klar), tomknapp('Nästa steg', () => nasta())));
      const nasta = () => { if (++i >= b.steg.length) { clearInterval(id); g.hetta = Math.min(100, g.hetta + 20); st.klang(); visa(fyll(), h('h1', {}, 'Hela vägen igenom.'), h('p', {}, 'Det märks.'), fyll(), knapp('Fortsätt', klar)); if (sjalv) { const t = setTimeout(klar, 3500); satt(() => clearTimeout(t)); } return; } if (i) prickar[i - 1].firstChild.style.transform = 'none'; const t = fmt(b.steg[i][0], a); text.textContent = t; text.animate([{ opacity: 0, filter: 'blur(12px)' }, { opacity: 1, filter: 'none' }], 500); kvar = b.steg[i][1] * 1000; snart.textContent = ''; if (i) st.klang(); if (st.val.rost) st.las(t); };
      const id = setInterval(() => { const nu = performance.now(); if (pausad()) { sist = nu; return; } kvar -= nu - sist; sist = nu; if (nu > slag) { slag = nu + 950 - i * 90; st.slag(); puls.animate([{ transform: 'scale(1)', opacity: .5 }, { transform: 'scale(1.16)', opacity: .95 }, { transform: 'scale(1)', opacity: .5 }], { duration: 480, easing: 'ease-out' }); } if (i >= 0 && i < b.steg.length) { prickar[i].firstChild.style.transform = `scaleX(${1 - Math.max(0, kvar) / (b.steg[i][1] * 1000)})`; const s = Math.ceil(kvar / 1000); snart.textContent = i === b.steg.length - 1 ? `${s} sekunder kvar` : `Byter om ${s}`; } if (kvar <= 0) nasta(); }, 80); satt(() => clearInterval(id)); sist = performance.now(); nasta(); };
    if (sjalv) return plotsligt(b.namn, start, 2200);
    visa(fyll(), h('p.svag', {}, 'Sekvens'), h('h1.small', {}, b.namn), h('p', {}, 'Lägg mobilen där ni ser den. Den byter av sig själv, så ni har händerna fria.'), fyll(), knapp('Starta', start), lank('Nej, inte nu', klar));
  }
  const valj = (lista, over) => dra(lista.filter(x => x.h <= S.g.niva + over && x.h >= S.g.niva - 1 && !(x.min > S.g.niva) && !(x.max < S.g.niva) && ok(x.x)), x => x.x) || dra(lista.filter(x => x.h <= S.g.niva + over && !(x.min > S.g.niva) && !(x.max < S.g.niva) && ok(x.x)), x => x.x) || RESERV;
  function extra(klar) { const g = S.g, k = valj(EXTRA, 1); plotsligt('Extra hett', () => kort({ ...k, a: g.tur, rubrik: 'Extra hett' }, { oppet: true, glod: true, klar: () => { g.hetta = Math.min(100, g.hetta + 20); klar(); }, passa: klar })); }
  function avbrott(klar) { const g = S.g, k = valj(PLOTSLIGT, 0), t = fmt(k.x, g.tur); if (k.tyst) g.tyst = 1; const gjort = () => { plagg(k.x, g.tur); klar(); }; plotsligt('Plötsligt', () => k.t ? timer({ t: k.t }, t, gjort) : (visa(fyll(), h('h1', {}, t), fyll(), knapp('Klart', gjort), tomknapp('Nej', klar)))); }

  // Till det självgående läget: kort som inte kräver att någon trycker.
  const dragExtra = () => { const g = S.g; return { ...valj(EXTRA, 0), a: g.tur, rubrik: 'Extra hett', het: 1 }; };
  const dragAvbrott = () => { const g = S.g, k = valj(PLOTSLIGT, 0); return { t: 25, ...k, a: g.tur, rubrik: 'Plötsligt' }; };
  const ALLA = { extra: [1, 4, extra], bana: [1, 4, bana], hjul: [2, 3, hjul], stubin: [1, 3, stubin], reflex: [1, 2, reflex], avbrott: [1, 2, avbrott], uppdrag: [2, 2, uppdrag] };
  function hand(klar, vilken) {
    const g = S.g; g.forut ??= []; const kan = Object.keys(ALLA).filter(k => ALLA[k][0] <= g.niva && !g.forut.includes(k) && (k !== 'bana' || banaKvar()) && (k !== 'uppdrag' || !g.uppdrag?.pagar));
    const k = vilken || slump(kan.flatMap(x => Array(ALLA[x][1]).fill(x))); g.forut = [k, ...g.forut].slice(0, 4); spara(); ALLA[k][2](klar);
  }
  return { hand, uppdragKlart, dragExtra, dragAvbrott, bana, banaKvar, stilla };
}

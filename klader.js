// Håller reda på vad var och en har på sig: 3 påklädd, 2 lättklädd, 1 underkläder, 0 naken.
// [början av kortets text, vad som krävs, vad som gäller efteråt]. a och b är samma som @a och @b på kortet.
// Krav: a2 = @a har minst 2. Efteråt: b-1 = ett plagg mindre, b=0 = naken.
export const PLAGG = ['Påklädd', 'Lättklädd', 'Underkläder', 'Naken'];
export const REGLER = [
  ['@a, ta tag i @bs kläder', 'b2', ''], ['Tryck er mot varandra med alla kläder', 'a3 b3', ''], ['En snabbis med kläderna på', 'a2 b2', ''],
  ['@a, klä långsamt av @b', 'b1', 'b=0'], ['@a är vakten. @b är tjuven', 'b2', ''], ['@b, låt händerna gå över din egen kropp', 'b2', ''],
  ['@a, låt handen gå under @bs kläder', 'b1', ''], ['@b får tio sekunders försprång', 'b2', 'b-1'], ['@a, sätt dig gränsle över @b med kläderna på', 'a2 b2', ''],
  ['Bara underkläderna kvar.', 'a1 b1', 'a=1 b=1'], ['Inget emellan längre.', '', 'a=0 b=0'],
  ['@b, ta tag i @as krage', 'a3', ''], ['@b, dra upp tröjan bak', 'b3', ''], ['@b, dra upp @as tröja', 'a3', ''], ['@b, kyss insidan av @as lår, utanpå', 'a3', ''],
  ['@b, ta av @a tröjan', 'a3', 'a-1'], ['@b, knäpp upp @as byxor', 'a2', ''], ['@b, stick in händerna under @as kläder', 'a2', ''], ['@b, lägg handen mellan @as ben, utanpå', 'a1', ''],
  ['@b, ta av @a ett plagg', 'a1', 'a-1'], ['@b, för handen innanför @as underkläder', 'a1', ''], ['@b, kyss från @as hals hela vägen ner till underkläderna', 'a1', ''], ['@b, lägg dig ovanpå @a, hud mot hud', '', 'a=0 b=0'],
  ['@a, skicka ”Ta av dig något', 'b3', ''], ['@a, knäpp upp allt på @b', 'b3', ''], ['@a, ta av @b ett plagg', 'b1', 'b-1'], ['@a, låt händerna gå under kläderna', 'b1', ''],
  ['Klä av varandra till underkläderna', 'a2 b2', 'a=1 b=1'], ['@a, ta av det sista @b har', 'b1', 'b=0'], ['Hud mot hud, inget emellan', '', 'a=0 b=0'], ['En minut var att reta den andra under', 'a1 b1', ''],
  ['Stå framför mig. Klä av dig', 'b1', 'b=0'], ['@a, ta av dig tröjan', 'a3', 'a-1'], ['@a, ta av dig ett plagg', 'a1', 'a-1'],
  ['@b väljer ett plagg. @a tar av sig det', 'a1', 'a-1'], ['Av med ett plagg. Båda', 'a1 b1', 'a-1 b-1'], ['Byt rum. Lämna kvar', 'a1 b1', 'a-1 b-1'], ['Allt som är kvar av kläder', '', 'a=0 b=0'],
  ['@b mot väggen, händerna över huvudet. @a, låt', 'b2', ''], ['@a, ställ dig bakom @b och låt händerna gå från magen', 'b2', ''],
];
const cache = new Map(), regel = x => { if (!cache.has(x)) cache.set(x, REGLER.find(r => x.startsWith(r[0]))); return cache.get(x); };
const delar = s => s ? s.split(' ') : [];
export const passar = (x, a, har) => { const r = regel(x); return !r || delar(r[1]).every(d => har[d[0] === 'a' ? a : 1 - a] >= +d.slice(1)); };
export function efter(x, a, har) { const r = regel(x); if (r) for (const d of delar(r[2])) { const i = d[0] === 'a' ? a : 1 - a, n = +d.slice(2); har[i] = d[1] === '=' ? Math.min(har[i], n) : Math.max(0, har[i] - n); } }

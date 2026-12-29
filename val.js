// Det ni har valt bort på startskärmen. Alla kort i spelet kontrolleras här, inte bara ämnena.
const AMNE = {
  freeuse: 'freeuse', creampie: 'breeding', breeding: 'breeding', public: 'public', hair: 'hair', peg: 'peg',
  degrade: 'bdsm', kontrast: 'bdsm', grepp: 'bdsm', anvand: 'bdsm', bunden: 'bondage', utstrackt: 'bondage', smisk: 'smisk', straff: 'smisk',
  mun: 'oral', uppassad: 'oral', dyrka: 'oral', bakvag: 'anal', kyssen: 'anal', smycke: 'anal', anal: 'anal', leksak: 'leksaker', tron: 'femdom', facesit: 'femdom', halsband: 'dominance', overstim: 'edging', mycket: 'edging',
  order: 'dominance', titel: 'dominance', agd: 'dominance', dom: 'dominance', switch: 'dominance', sub: 'submission', service: 'submission',
  vanta: 'edging', be: 'edging', nekad: 'edging', tease: 'edging', nastan: 'penetration' };
// Känns igen i texten, för kort som inte hör till ett ämne.
const TEXT = {
  smisk: /smäll|smisk/i, bondage: /\bbind(er)? (?!för)|bunden|bundna|sidenband/i, anal: /där bak|bakvägen|smycke|plugg|svanskotan/i, leksaker: /(?<!eller )leksak/i,
  oral: /@oral|oralsex|använd(er)? munnen|bara munnen|med munnen|munnen\. (långsamt|lägre)|lägg till munnen|ner på knä|på knä framför/i,
  hair: /@[ab]s hår\b|i håret|i ditt hår/i, public: /fönst/i, freeuse: /utan att fråga/i, breeding: /inuti|spruta in/i,
  edging: /(på|till|mot) gränsen|nästan ända fram/i };
export const amneOk = (id, kinks) => !AMNE[id] || kinks?.[AMNE[id]] !== false;
export const textOk = (x, kinks) => !Object.entries(TEXT).some(([k, r]) => kinks?.[k] === false && r.test(x));

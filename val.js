// Det ni har valt bort på startskärmen. Alla kort i spelet kontrolleras här, inte bara ämnena.
const AMNE = {
  freeuse: 'freeuse', creampie: 'breeding', breeding: 'breeding', public: 'public', hair: 'hair', peg: 'peg',
  degrade: 'bdsm', kontrast: 'bdsm', grepp: 'bdsm', anvand: 'freeuse', bunden: 'bondage', utstrackt: 'bondage', smisk: 'smisk', straff: 'smisk',
  mun: 'oral', uppassad: 'oral', dyrka: 'oral', bakvag: 'anal', kyssen: 'anal', smycke: 'anal', leksak: 'leksaker', tron: 'femdom', halsband: 'dominance', mycket: 'edging',
  order: 'dominance', agd: 'dominance', service: 'submission',
  vanta: 'edging', be: 'edging', nekad: 'edging', tease: 'edging', utanpa: 'penetration' };
// Känns igen i texten, för kort som inte hör till ett ämne.
const TEXT = {
  smisk: /smäll|smisk/i, bondage: /\bbind(er)? (?!för)|bunden|bundna|sidenband/i, anal: /där bak|bakvägen|smycke|plugg|svanskotan/i, leksaker: /(?<!eller )leksak/i,
  oral: /@oral|oralsex|använd(er)? munnen|bara munnen|med munnen|munnen\. (långsamt|lägre)|lägg till munnen|slicka m(ig|in)|vill ha din mun|ner på knä|på knä framför/i,
  hair: /@[ab]s hår\b|i håret|i ditt hår/i, public: /fönst/i, freeuse: /utan att fråga/i, breeding: /inuti|spruta in/i,
  edging: /(på|till|mot) gränsen|nästan ända fram/i };
export const amneOk = (id, kinks) => !AMNE[id] || kinks?.[AMNE[id]] !== false;
export const textOk = (x, kinks) => !Object.entries(TEXT).some(([k, r]) => kinks?.[k] === false && r.test(x));

// Hur tidigt en text får komma, oavsett var i listan kortet ligger: 3 händer på könet, 4 mun, 5 samlag, 6 någon kommer.
// Repliker räknas inte, bara det som görs. "Nästan" och "gå inte in" räknas inte heller.
const KOM = /\b(tills|när|att|låt|innan|förrän|får|har)\b[^.]*\b(kommer|komma|kommit)\b(?! (hem|in|fram|närmare|tillbaka|på)\b)|\bkom (där|för mig|nu)\b|\bkommer för\b|(hon|han|@[ab]) kommer\.|spruta|orgasm|tills (@[ab]|@?h[ao]n|du) (är helt färdig|skakar)/i;
const IN = /\b(gå|går) in( i (@|h[eo]n|dig|mig|varandra)|\.(?! Dörren)| bakifrån| framifrån| långsamt| mot| tills| när| och)|\binne (i|bakifrån)\b|\bär inne\b|kvar inne|stanna inne|\bstöt(er|a|ar)?\b|\brider\b|knulla/i;
const MUN = /@oral|oralsex|slick(a|ar)\b|\bsug(a|er)\b(?! på (varandras )?(hals|läpp))|tungan på @[ab]s @genital|munnen (på|mot|kring|runt) (@[ab]s|h[ao]ns|hennes) (@genital|kuk|fitta)|(använd(er)?|bara|med) munnen\b(?! (på|längs|mot) (?!@[ab]s @genital))|hand eller mun|handen eller munnen|fingrar eller mun/i;
const HAND = /@genital|könet|\bkön\b|\bkuk|fitta|mellan (@[ab]s |hans |hennes )?ben/i;
export const tidigast = x => {
  const t = x.replace(/”[^”]*”/g, '').replace(/[^.,]*(på väg att komma|nästan komm|(får|låt)( bara)? inte (@[ab] )?komma)[^.]*/gi, '').replace(/(gå|går) inte in|utan att (@[ab] )?(gå|går) in|inte in\b/gi, '');
  const kle = /utanpå/i.test(t);
  return KOM.test(t) ? 6 : IN.test(t) ? 5 : MUN.test(t) ? 4 : HAND.test(t) ? (kle ? 2 : 3) : 1;
};

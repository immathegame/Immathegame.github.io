// Innehållet i Imma. @a är den som agerar, @b är partnern, @as och @bs är genitiv.
// t = tid i sekunder. dold = tiden visas inte.
export const NIVA = [null,
  { namn: 'Laddat', rad: 'Bara ord. Ingen rör någon. Ännu. Bygg upp spänningen.' },
  { namn: 'Retas', rad: 'Nära. Men inte ända fram. Precis på gränsen.' },
  { namn: 'Beröra', rad: 'Händerna får börja leta. Överallt. Långsamt.' },
  { namn: 'Hett', rad: 'Nu släpper vi på reglerna. Allt är tillåtet.' },
  { namn: 'Kokande', rad: 'En styr. En ger sig helt. Inga bromsar.' },
  { namn: 'Utan broms', rad: 'Allt ni har hållit inne med. Inget är för mycket.' }];

// Utmaningar som trappas upp i tre eller fyra steg. Vad kortet kräver för kläder står i klader.js. slut = i finalen.
// stegvis = hoppar aldrig över ett steg. tung = kommer oftare.
// h = nivån där det första steget kan komma.
// baraNytt = kommer inte som lösa kort i grundspelet, bara i Testa något nytt och som överraskning i finalen.
export const LOCKELSE = [
  { id: 'berom', h: 2, slut: '@a rör @bs @genitalB, eller är inne i @b och stöter, tills @b kommer. Säg: ”Så jävla vacker när du kommer.”', mf: '@han rör @hennes fitta, eller är inne i henne och stöter, tills hon kommer. Säg: ”Så jävla vacker när du kommer.”', namn: 'Beröm', kort: [
    { x: '@a, lägg handen på @bs kind, hals och höft. Säg ”fin”, ”finare”, ”min”. Ett ord för varje ställe.' },
    { x: '@a, stryk från @bs axlar till höfterna, om och om igen. Viska ”så skön” varje gång du når höften.', t: 120 },
    { x: '@a, låt handen gå in mellan @bs ben och stanna där. Säg ”precis så” varje gång @b drar efter andan.', t: 240, dold: 1 },
    { x: '@a, viska beröm direkt mot @bs @genitalB medan du rör långsamt. Säg vad du ser och hur det känns.', t: 180 },
    { x: '@a, beröm @b högt medan du ger @b oralsex. ”Så jävla skön när du rör dig så.”', t: 240 }] },
  { id: 'ord', h: 2, slut: '@a rör @bs @genitalB och viskar ”kom för mig”. @b kommer. Ni stannar inte förrän det är över.', mf: '@han rör @hennes fitta och viskar ”kom för mig”. Hon kommer. Ni stannar inte förrän det är över.', fm: '@hon rör @hans kuk och viskar ”kom för mig”. Han kommer. Ni stannar inte förrän det är över.', namn: 'Dirty talk', kort: [
    { x: '@a, viska i @bs öra: ”Jag har tänkt på hur du smakar hela dagen.” @b viskar tillbaka: ”Visa mig. Slicka mig.”', mf: '@han viskar i @hennes öra: ”Jag har tänkt på hur du smakar hela dagen.” Hon viskar tillbaka: ”Visa mig. Sen.”', fm: '@hon viskar i @hans öra: ”Jag har tänkt på hur du smakar hela dagen.” Han viskar tillbaka: ”Visa mig. Sen.”', t: 20 },
    { x: '@a, viska: ”Först halsen.” Kyss halsen. ”Sedan magen.” Kyss magen. ”Sedan stannar jag inte.”', mf: '@han viskar: ”Först halsen.” Han kysser hennes hals. ”Sedan magen.” Han kysser magen. ”Sedan stannar jag inte.”', fm: '@hon viskar: ”Först halsen.” Hon kysser hans hals. ”Sedan magen.” Hon kysser magen. ”Sedan stannar jag inte.”', t: 90 },
    { x: '@a rör @bs @genitalB med hand, mun eller är inne. @b säger ”mer” när det ska gå snabbare. Tyst betyder långsammare. @a styr.', mf: '@han rör @hennes fitta med hand, mun eller är inne. Hon säger ”mer” när det ska gå snabbare. Tyst betyder långsammare. Han styr.', fm: '@hon rör @hans kuk med hand, mun eller sitter på honom. Han säger ”mer” när det ska gå snabbare. Tyst betyder långsammare. Hon styr.', t: 180 },
    { x: '@a, välj en: ”Jag vill ha din mun på mig.” ”Jag vill ha din hand.” ”Jag vill ha dig i mig.” @b gör det med hand eller mun.', mf: '@han väljer en: ”Jag vill ha din mun på min kuk.” ”Jag vill ha din hand.” ”Jag vill ha dig på mig.” Hon gör det.', fm: '@hon väljer en: ”Jag vill ha din mun på min fitta.” ”Jag vill ha din hand.” ”Jag vill ha dig i mig.” Han gör det.', t: 120 },
    { x: '@a, säg: ”Jag är så nära.” @b upprepar det och rör @as @genitalA. Sedan gör ni det.', mf: '@han säger: ”Jag är så nära.” Hon upprepar det och rör hans kuk. Sedan gör ni det.', fm: '@hon säger: ”Jag är så nära.” Han upprepar det och rör hennes fitta. Sedan gör ni det.', t: 150 },
    { x: '@a, be om det med exakta ord. ”Slicka mig här.” ”Hårdare.” ”Stanna inte.” @b gör det med hand, mun eller kropp.', mf: '@han ber: ”Slicka min kuk.” ”Hårdare.” ”Stanna inte.” Hon gör det med hand, mun eller kropp.', fm: '@hon ber: ”Slicka min fitta.” ”Hårdare.” ”Stanna inte.” Han gör det med hand, mun eller kropp.', t: 180 },
    { x: '@a, orden bestämmer takten. Säg ”snabbare” och @b ökar. Säg ”långsammare” och @b saktar ner. Hand, mun eller sex.', mf: '@han säger ”snabbare” och hon ökar takten. Han säger ”långsammare” och hon saktar ner. Hand, mun eller sex.', fm: '@hon säger ”snabbare” och han ökar takten. Hon säger ”långsammare” och han saktar ner. Hand, mun eller sex.', t: 200 },
    { x: 'Den som tystnar får vänta. @a, fortsätt med hand, mun eller sex tills @b inte kan prata. Sedan stanna och vänta.', mf: '@han fortsätter med hand, mun eller sex tills hon inte kan prata. Sedan stannar han och väntar.', fm: '@hon fortsätter med hand, mun eller sex tills han inte kan prata. Sedan stannar hon och väntar.', t: 240 },
    { x: '@a rör @bs @genitalB med hand, mun eller är inne, och viskar: ”Du är min.” @b svarar: ”Jag är din.” @a fortsätter.', mf: '@han rör @hennes fitta med hand, mun eller är inne, och viskar: ”Du är min.” Hon svarar: ”Jag är din.” Han fortsätter.', fm: '@hon rör @hans kuk med hand, mun eller sitter på honom, och viskar: ”Du är min.” Han svarar: ”Jag är din.” Hon fortsätter.', t: 120 }] },
  { id: 'framling', h: 2, slut: 'Främlingarna får fem minuter till innan taxin går. Ta varandra som om ni aldrig ses igen.', namn: 'Främlingar', kort: [
    { x: 'Ni har aldrig träffats. @a, gå fram till @b, lägg handen på ryggslutet och säg: ”Är den här platsen ledig? För jag tänker inte kunna hålla händerna borta.”' },
    { x: 'Ni är främlingar i en hiss som har stannat. @a, ta ett steg närmare. Prata bara som främlingar. Låt handen glida ner.', t: 120 },
    { max: 4, x: 'Dörren stängs. @a trycker @b mot den. Dra undan det som sitter i vägen och gå in. Stöt mot dörren. Inga namn.', mf: 'Dörren stängs. @han trycker @hon mot den. Dra undan det som sitter i vägen och gå in i henne. Han stöter mot dörren. Inga namn.', t: 360, dold: 1 },
    { x: 'Ni är fortfarande främlingar. @a, viska i @bs öra vad du vill göra med en okänd. @b svarar med något ännu snuskigare.', t: 90 },
    { x: '@a trycker @b mot väggen. Dra undan kläderna. Gå in långsamt. Inga namn, ingen historia.', mf: '@han trycker @hon mot väggen. Dra undan kläderna. Gå in i henne långsamt. Inga namn.', t: 240 }] },
  { id: 'klader', h: 2, slut: 'Dra på er något igen. Gör det en gång till, som om ni redan var sena.', namn: 'Kläderna på', kort: [
    { x: '@a, ta tag i @bs kläder och dra @b nära. Knäpp upp en enda sak. Knäpp igen den.' },
    { x: 'Tryck er mot varandra med alla kläder på. Inget får knäppas upp, hur gärna ni än vill.', t: 120 },
    { max: 4, x: 'En snabbis med kläderna på. Dra undan det som sitter i vägen och gå in. Ni ska vara ute genom dörren om fem minuter.', t: 300 },
    { x: 'Kläderna på. @a, gnid mot @b tills ni båda är andfådda. Inget får knäppas upp.', t: 120 },
    { x: 'En snabbis till med kläderna på. @a drar undan det som sitter i vägen och går in. Fem minuter.', mf: '@han drar undan det som sitter i vägen och går in i @hon. Fem minuter.', t: 240 }] },
  { id: 'olja', h: 2, slut: 'Allt är halt, varmt och ert. @a, olja på @bs @genitalB och rör med handen tills @b kommer.', mf: '@han låter oljan rinna ner mellan @hennes ben och följer efter med fingrarna tills hon kommer.', fm: '@hon låter oljan rinna ner över @hans kuk och följer efter med handen tills han kommer.', namn: 'Varma händer', kort: [
    { x: '@a, häll olja på @bs rygg. Massera långsamt ner mot rumpan.', mf: '@han häller olja på @hennes rygg. Masserar långsamt ner mot rumpan.', fm: '@hon häller olja på @hans rygg. Masserar långsamt ner mot rumpan.' },
    { x: '@a, olja på @bs bröst och mage. Låt handen glida ner mellan benen.', mf: '@han häller olja på @hennes bröst och mage. Handen glider ner mellan benen.', fm: '@hon häller olja på @hans bröst och mage. Handen glider ner mellan benen.', t: 120 },
    { max: 4, x: '@a, dra ner @bs underkläder. Olja på @bs @genitalB och rör med handen, långsamt. Gå inte in. Stanna när @b är på väg att komma.', mf: '@han drar ner @hennes underkläder. Han låter oljan rinna ner mellan hennes ben och följer efter med fingrarna. Långsamt. När hon är nära tar han bort handen.', fm: '@hon drar ner @hans underkläder. Hon låter oljan rinna ner över hans kuk och följer efter med handen. Långsamt. När han är nära tar hon bort handen.', t: 180 },
    { x: '@a, dra den oljade handen över @bs @genitalB. Långsamt, och släpp inte.', mf: '@han drar den oljade handen över @hennes fitta. Långsamt. Släpper inte.', fm: '@hon drar den oljade handen över @hans kuk. Långsamt. Släpper inte.', t: 360, dold: 1 },
    { x: '@a, häll mer olja. Massera in den överallt, inklusive mellan benen. Inget får vara torrt.', mf: '@han häller mer olja. Masserar in den överallt, inklusive mellan benen.', fm: '@hon häller mer olja. Masserar in den överallt, inklusive mellan benen.', t: 150 },
    { x: '@a, använd den oljade handen på @bs @genitalB i en stadig rytm. Säg ”så halt, så skön”.', mf: '@han använder den oljade handen på @hennes fitta i stadig rytm. Säger ”så halt, så skön”.', fm: '@hon använder den oljade handen på @hans kuk i stadig rytm. Säger ”så halt, så skön”.', t: 240 }] },
  { id: 'uppassad', h: 2, slut: '@b ligger tillbakalutad. @a ger @b oralsex och slutar inte förrän @b skakar.', namn: 'Uppassning', kort: [
    { min: 4, x: '@b, luta dig tillbaka. @a, ge @b oralsex långsamt.', mf: '@hon lutar sig tillbaka. @han ger henne oralsex långsamt.', fm: '@han lutar sig tillbaka. @hon ger honom oralsex långsamt.' },
    { min: 4, x: '@b ligger still. @a ger @b oralsex och stannar varje gång @b rör höfterna. @b måste ligga kvar.', t: 180 },
    { min: 4, x: '@a, @oralB tills @b kommer. Stanna kvar med munnen tills @b skakar.', t: 240 }] },
  { id: 'order', h: 2, slut: '@a säger: ”Kom nu.” @b lyder.', namn: 'Order', kort: [
    { x: '@a, säg lugnt: ”Res dig. Kom hit. Händerna på ryggen.” När det är gjort: ”Bra.”' },
    { x: '@a säger: ”Knä.” Sedan: ”Närmare.” Sedan: ”Öppna munnen.” @b gör en sak i taget.' },
    { x: '@a säger: ”Händerna bakom nacken. Stå still.” Gå ett varv. Rör @bs @genitalB bara när du vill.', t: 120 },
    { x: '@a säger: ”Lägg dig. Sära på benen. Titta på mig.” Gå in. @b får bara säga ”ja”.', mf: '@han säger: ”Lägg dig. Sära på benen. Titta på mig.” Han går in i henne. Hon får bara säga ”ja”.', t: 240 },
    { x: '@a tittar @b i ögonen och bestämmer takten. @b får komma bara när @a säger ”nu”.', mf: '@han är inne i @hon och bestämmer takten. Hon får komma bara när han säger ”nu”.', t: 300 },
    { min: 5, x: '@a säger: ”Kom nu.” @b lyder. @a rör @bs @genitalB tills @b kommer.', t: 180 }] },
  { id: 'bindel', h: 2, slut: 'Bind för ögonen en gång till. @b får inte veta att det här är slutet.', namn: 'Ögonbindel', kort: [
    { x: '@b, blunda. @a, håll munnen en centimeter från @bs hals, axel och mage. Nudda inte.', t: 60 },
    { x: '@a, bind för @bs ögon. Rör vid @b på fem ställen: läppar, hals, mage, höft och insidan av låret. Pausa tio sekunder mellan varje.', t: 150 },
    { x: '@bs ögon är förbundna. @a växlar mellan varm andedräkt mot halsen, händer över höfterna och läppar mellan låren. Säg aldrig vad som kommer härnäst.', t: 420, dold: 1 },
    { x: 'Ögonbindeln på. @a, få @b att gissa om nästa beröring är hand, läppar eller tänder. Gissar @b fel blir det en smäll på rumpan.', t: 480, dold: 1 },
    { x: 'Ögonbindeln på. @a, @b vet inte om nästa sak mot @bs @genitalB är leksaken, din hand, din mun eller ditt kön. Säg inget. Låt @b vänta.', t: 180 },
    { x: 'Ögonbindeln på. @a sätter sig gränsle över @bs ansikte. Håll @as @genitalA precis ovanför @bs läppar, utan att nudda. Låt @b känna värmen. Sänk dig när @b ber.', t: 180 },
    { x: '@a, bind för ögonen igen. Leksaken mot @bs @genitalB. Ta bort den precis när @b är nära. Vänta. Sätt tillbaka den.', t: 240 },
    { x: 'Ögonbindeln på. @a, viska i @bs öra vad du ska göra härnäst. Gör det inte. Vänta. Gör något annat.', t: 120 },
    { x: 'Ögonbindeln på. @a, isbit mot @bs hals, bröstvårtor och @genitalB. @b vet inte var den hamnar.', t: 180 }] },
  { id: 'spegel', h: 2, slut: 'Tillbaka till spegeln. Se er själva tills ni kommer.', namn: 'Spegeln', kort: [
    { x: 'Ställ er framför en spegel. @a, stå bakom @b, håll om höfterna och möt blicken i glaset.' },
    { x: '@a, klä långsamt av @b till underkläderna, framför spegeln. Ingen av er får titta bort.', t: 180 },
    { min: 5, x: '@b lutar händerna mot spegeln. @a står bakom, går in i @b och stöter så båda ser det. Ingen får blunda.', mf: '@hon lutar händerna mot spegeln. @han står bakom, inne i henne, och stöter så båda ser det. Ingen blundar.', t: 360, dold: 1 },
    { x: 'Framför spegeln. @a, klä av @b långsamt. Båda tittar. Säg vad du ser.', t: 150 },
    { x: '@b lutar sig mot spegeln. @a bakom, inne, och stöter så ni ser det. Ingen blundar.', mf: '@hon lutar sig mot spegeln. @han bakom, inne i henne, och stöter så ni ser det. Ingen blundar.', t: 300 }] },
  { id: 'roller', baraNytt: 1, h: 2, namn: 'Roller', slut: 'Ni lämnar rollerna. Den som hade övertaget förlorar det nu.', kort: [
    { x: '@a är vakten. @b är tjuven. @a: ”Händerna mot väggen.” @b: ”Jag har inget på mig.”' },
    { x: '@a letar igenom @bs fickor. Stannar med handen i fickan. @b rör sig inte.', t: 120 },
    { x: '@a, handen glider från fickan till @bs lår. @b andas ut. @a: ”Du gömmer något.”', t: 180 },
    { x: '@a trycker @b mot väggen och går in. @b tar emot. @a: ”Nu erkänner du.”', mf: '@han trycker @hon mot väggen och går in. Hon tar emot. Han: ”Nu erkänner du.”', t: 240 },
    { x: '@b vänder sig om och tar @as handleder. @b: ”Jag lät dig fånga mig.” @a står still.', t: 180 }],
  scener: [
    { namn: 'Hotellbaren', roller: ['Främlingen', 'Den andra'], slut: 'Båda visste hela tiden.', kort: [
      { x: 'Baren är tom. @a: ”Du ser inte ut som någon som bor här.” @b: ”Inte du heller.”' },
      { x: '@a lägger handen på bardisken bredvid @bs. Ingen rör. @b tar en klunk och tittar bort.', t: 90 },
      { x: '@a, fingertoppen mot @bs handled. @b drar inte undan. @a: ”Du ljuger om ditt namn.”', t: 120 },
      { x: '@a drar @b in i hissen. Dörren stängs. @a går in mot spegeln. @b tittar på er båda.', mf: '@han drar @hon in i hissen. Han går in. Hon tittar på er i spegeln.', t: 240 },
      { x: '@b tar @as nyckelkort ur fickan. @b: ”Jag visste vilken våning du bor på.” @a skrattar.', t: 120 }] },
    { namn: 'Massören', roller: ['Massören', 'Kunden'], slut: 'Kunden tar över.', kort: [
      { x: '@b ligger på mage. @a: ”Säg till om det är för hårt.” @b: ”Det är det aldrig.”' },
      { x: '@a masserar @bs rygg. Händerna stannar vid svankryggen. @b andas långsammare.', t: 120 },
      { x: '@a, handen glider ner under lakanet. Stannar. @b: ”Fortsätt.”', t: 180 },
      { x: '@a rör @bs @genitalB under lakanet. @b vänder sig om. @b: ”Nu är det min tur.”', t: 240 },
      { x: '@b sätter sig över @a. @b styr händerna. @b: ”Du är inte längre massören.”', t: 180 }] },
    { namn: 'Förhöret', roller: ['Förhöraren', 'Den förhörde'], slut: 'Den förhörde ställer frågorna.', kort: [
      { x: '@b sitter på stolen. @a: ”Vi har hela natten.” @b: ”Fråga då.”' },
      { x: '@a går runt stolen. Handen på @bs axel. @b tittar rakt fram.', t: 90 },
      { x: '@a, handen under @bs haka. Lyft blicken. @a: ”Du döljer något.”', t: 120 },
      { x: '@a sätter sig gränsle över @b på stolen. Rör @bs @genitalB. @b stönar men svarar inte.', t: 240 },
      { x: '@b tar @as handled. @b: ”Nu frågar jag dig. Vad vill du egentligen?” @a tystnar.', t: 180 }] },
    { namn: 'Konstnären', roller: ['Konstnären', 'Modellen'], slut: 'Konstnären får klä av sig.', kort: [
      { x: '@b står still. @a: ”Rör dig inte.” @b: ”Hur länge?”' },
      { x: '@a tittar. Går ett varv. @b står kvar med armarna längs sidorna.', t: 120 },
      { x: '@a, fingertoppen längs @bs axel. @b andas in. @a: ”Så.”', t: 180 },
      { x: '@a kysser @bs hals. Handen på @bs @genitalB. @b rör sig inte.', t: 240 },
      { x: '@b tar penseln ur @as hand. @b: ”Nu står du still.” @a klär av sig.', t: 180 }] },
    { namn: 'Chefen', roller: ['Chefen', 'Konsulten'], slut: 'Konsulten sätter villkoren.', kort: [
      { x: 'Avtalet ligger på bordet. @a: ”Det här går ut vid midnatt.” @b: ”Då har vi tid.”' },
      { x: '@a lutar sig över bordet. @b tittar på avtalet, inte på @a.', t: 90 },
      { x: '@a, handen på @bs lår under bordet. @b rör sig inte. @a: ”Skriv på.”', t: 120 },
      { x: '@a drar @b upp från stolen. Går in mot väggen. @b tar emot.', mf: '@han drar @hon upp. Han går in mot väggen. Hon tar emot.', t: 240 },
      { x: '@b tar avtalet och river det. @b: ”Nu förhandlar vi om.” @a nickar.', t: 120 }] },
    { namn: 'Exet', roller: ['Exet', 'Den andra'], slut: 'Ingen har glömt.', kort: [
      { x: 'Festen pågår utanför. @a: ”Vi borde inte.” @b: ”Dörren går att låsa.”' },
      { x: '@a låser. @b står kvar vid dörren. Ingen rör den andra.', t: 90 },
      { x: '@a, handen på @bs midja. @b lutar sig in. @a: ”Det här är dumt.”', t: 120 },
      { x: '@a trycker @b mot dörren och går in. @b drar @a närmare.', mf: '@han trycker @hon mot dörren och går in. Hon drar honom närmare.', t: 240 },
      { x: '@b viskar @as namn. @b: ”Jag har inte glömt hur du låter.” @a stannar.', t: 180 }] },
    { namn: 'Livvakten', roller: ['Livvakten', 'Den skyddade'], slut: 'Den skyddade ger order.', kort: [
      { x: '@a står vid dörren. @b: ”Ingen kommer in.” @a: ”Inte ens jag.”' },
      { x: '@b sitter. @a står. Avståndet är en meter. Ingen rör.', t: 90 },
      { x: '@b reser sig och lägger handen på @as bröst. @a rör sig inte. @b: ”Du får.”', t: 120 },
      { x: '@b leder @a till sängen. @b sätter sig över och rider. @a tar emot.', mf: '@hon leder @han till sängen. Hon rider honom. Han tar emot.', t: 240 },
      { x: '@b tar @as öra. @b: ”Du skyddar mig. Jag bestämmer resten.” @a nickar.', t: 120 }] },
    { namn: 'Rumsservice', roller: ['Den som serverar', 'Gästen'], slut: 'Den som serverar stannar.', kort: [
      { x: '@a knackar. Brickan i handen. @b: ”Ställ den där.” @a: ”Något mer?”' },
      { x: '@a ställer brickan. Står kvar. @b tittar på glaset, inte på @a.', t: 90 },
      { x: '@b tar @as handled. @b: ”Stanna.” @a sätter ner brickan.', t: 120 },
      { x: '@b drar @a ner på sängen. @b ger @a oralsex. @a håller i lakanet.', t: 240 },
      { x: '@a reser sig. @a: ”Jag borde gå.” @b: ”Jag har inte bett om notan.”', t: 120 }] },
    { namn: 'Spionerna', roller: ['Spionen', 'Den andra'], slut: 'Ni byter sida.', kort: [
      { x: '@a: ”Koden.” @b: ”Du först.” Båda ler.' },
      { x: '@a går närmare. Handen i fickan. @b tittar på handen, inte på ansiktet.', t: 90 },
      { x: '@a, handen på @bs midja. @b drar inte undan. @a: ”Du ljuger.”', t: 120 },
      { x: '@a trycker @b mot väggen och går in. @b viskar en siffra.', mf: '@han trycker @hon mot väggen och går in. Hon viskar en siffra.', t: 240 },
      { x: '@b tar @as öra. @b: ”Jag jobbar för dig nu.” @a: ”Då jobbar jag för dig.”', t: 180 }] },
    { namn: 'Grannen', roller: ['Grannen', 'Den andra'], slut: 'Det var aldrig sockret.', kort: [
      { x: '@b står i dörren. @b: ”Har du socker?” @a: ”Kom in.”' },
      { x: '@b går in. Dörren stängs. @a hämtar sockret. @b tittar på köket.', t: 90 },
      { x: '@a räcker sockret. Fingrarna rörs. @b drar inte undan. @a: ”Du behövde inte sockret.”', t: 120 },
      { x: '@a lyfter @b upp på köksbänken. Går in. @b håller i skåpet.', mf: '@han lyfter @hon upp på bänken. Han går in. Hon håller i skåpet.', t: 240 },
      { x: '@b tar sockret och ställer tillbaka det. @b: ”Jag kommer tillbaka i morgon.” @a nickar.', t: 120 }] },
    { namn: 'Kungligheten', roller: ['Kungligheten', 'Tjänaren'], slut: 'Tjänaren har nyckeln.', kort: [
      { x: '@a sitter. @a: ”Kom närmare.” @b: ”Ja.”' },
      { x: '@b står framför. @a tittar. @b rör sig inte förrän @a säger till.', t: 90 },
      { x: '@a, handen på @bs lår. @b andas ut. @a: ”Stanna.”', t: 120 },
      { x: '@a drar @b ner. @b ger @a oralsex. @a håller i @bs hår.', t: 240 },
      { x: '@b tar fram en nyckel. @b: ”Rummet är låst. Jag har den enda.” @a tystnar.', t: 120 }] },
    { namn: 'Vakten', roller: ['Vakten', 'Tjuven'], slut: 'Tjuven blev fast med flit.', kort: [
      { x: '@a: ”Händerna mot väggen.” @b: ”Jag har inget.”' },
      { x: '@a letar igenom fickorna. Stannar. @b rör sig inte.', t: 90 },
      { x: '@a, handen glider till @bs lår. @b andas ut. @a: ”Du gömmer något.”', t: 120 },
      { x: '@a trycker @b mot väggen och går in. @b tar emot.', mf: '@han trycker @hon mot väggen och går in. Hon tar emot.', t: 240 },
      { x: '@b vänder sig om. @b: ”Jag lät dig fånga mig.” @a står still.', t: 180 }] }
  ] },
  { id: 'is', h: 3, slut: 'En sista isbit. Sedan bara hetta.', namn: 'Is och hetta', kort: [
    { x: '@a, låt en isbit smälta längs @bs hals. Följ med tungan.' },
    { x: '@a, isbiten mot @bs bröstvårtor. Sedan mot @bs @genitalB.', t: 120 },
    { x: '@a, @oralB medan isbiten smälter. Stanna inte.', t: 180 },
    { min: 5, x: '@a lägger undan isbiten och rör @bs @genitalB med fingrarna tills @b kommer.', t: 360, dold: 1 },
    { x: '@a, isbiten mot @bs @genitalB. Låt den smälta där. Följ med tungan.', t: 150 },
    { min: 5, x: 'Isbiten är borta. @a rör @bs @genitalB med kalla fingrar tills @b kommer.', t: 240 }] },
  { id: 'marken', h: 3, slut: '@a, lämna kvällens sista märke i precis det ögonblick @b släpper taget.', namn: 'Märken', kort: [
    { x: '@a, kyss insidan av @bs lår så lätt du kan. Här kommer märket att hamna.' },
    { x: '@a, använd tänderna försiktigt längs @bs axel. @b, säg ”mer” tills det är precis lagom.', t: 90 },
    { x: '@a, sug fast ett märke högt upp på insidan av @bs lår. Fortsätt upp och ge @b oralsex.', t: 300 },
    { x: '@a, sug ett till märke lägre ner på låret. Sedan högre. Låt dem synas.', t: 120 },
    { x: '@a, ge @b oralsex med munnen precis där märket sitter. Säg ”det här är mitt”.', t: 180 }] },
  { id: 'tyst', h: 2, slut: 'Ni har varit tysta länge nog. Låt hela huset veta.', namn: 'Tysta', kort: [
    { x: '@a, kyss @bs hals. @b får inte ge ifrån sig ett ljud.', t: 45 },
    { x: 'Någon kan höra er. @a rör @bs @genitalB eller ger @b oralsex, och försöker få @b att låta. @b håller tyst.', t: 150 },
    { min: 5, x: 'Rör varandras kön, ge oralsex eller gå in i varandra. Inget ljud. Den som låter först ligger still medan den andra fortsätter.', t: 300 },
    { x: '@a rör @bs @genitalB under täcket eller bakom en dörr. @b får inte låta. Om @b låter börjar ni om.', t: 150 },
    { x: 'Nästan påkomna. @a ger @b oralsex tyst. Den som låter först får vänta.', t: 180 }] },
  { id: 'dusch', h: 3, slut: 'Under vattnet, mot kaklet. Tills varmvattnet tar slut.', namn: 'Under vattnet', kort: [
    { x: 'Gå till duschen. @a, tvätta @b långsamt. Stanna med handen på @bs @genitalB och rör mjukt.' },
    { x: '@a, pressa @b mot kaklet. @oralB under vattnet.', t: 180 },
    { x: '@a håller @b mot kaklet, går in i @b och stöter långsamt. Vattnet rinner över er.', mf: '@han håller @hon mot kaklet, är inne i henne och stöter långsamt. Vattnet rinner över er.', t: 360, dold: 1 },
    { x: 'Under vattnet. @a, tvåla in @b helt. Stanna länge mellan benen. Skölj av och börja om.', t: 180 },
    { x: '@a, tryck @b mot kaklet. En hand på @bs @genitalB, den andra i nacken. Stöt mot handen.', t: 200 }] },
  { id: 'vanta', h: 3, slut: '@b har fått vänta. @a, säg ”nu får du” och rör @bs @genitalB tills @b kommer. Stanna inte.', mf: '@hon har fått vänta. @han säger ”nu får du” och rör hennes fitta tills hon kommer. Han stannar inte.', fm: '@han har fått vänta. @hon säger ”nu får du” och rör hans kuk tills han kommer. Hon stannar inte.', namn: 'På gränsen', kort: [
    { x: '@a, rör @bs @genitalB med fingrarna tills andningen ändras. Ta bort handen. Vänta. Titta.', mf: '@han rör @hennes fitta med fingrarna tills andningen ändras. Sedan tar han bort handen, väntar och tittar.', fm: '@hon rör @hans kuk med handen tills andningen ändras. Sedan tar hon bort handen, väntar och tittar.' },
    { x: '@a, rör @bs @genitalB med fingrar eller mun tills @b är på väg att komma. Stanna. Vänta tills andningen lugnat sig. Gör om.', mf: '@han rör @hennes fitta med fingrar eller mun tills hon är nära. Sedan stannar han och väntar tills andningen lugnat sig. Han gör om.', fm: '@hon rör @hans kuk med hand eller mun tills han är nära. Sedan stannar hon och väntar tills andningen lugnat sig. Hon gör om.', t: 240 },
    { x: '@a rör @bs @genitalB så @b nästan kommer, och håller kvar där. @b får säga ”snälla”. Först då fortsätter @a tills @b kommer.', mf: '@han rör @hennes fitta så hon nästan kommer, och håller kvar där. Hon får säga ”snälla”. Först då fortsätter han tills hon kommer.', fm: '@hon rör @hans kuk så han nästan kommer, och håller kvar där. Han får säga ”snälla”. Först då fortsätter hon tills han kommer.', t: 360, dold: 1 },
    { x: '@a rör @bs @genitalB tills @b är på väg att komma, och stannar. Tre gånger. Den fjärde slutar @a inte förrän @b har kommit.', t: 480, dold: 1 },
    { x: '@a, för @b till gränsen med munnen. Stanna. Låt @b be. Fortsätt inte förrän @b säger ”snälla, nu”.', t: 240 },
    { x: 'Tre gånger till. Varje gång närmare. Den sista gången får @b komma, men @a bestämmer exakt när.', t: 300 },
    { x: '@a tar @b till gränsen, stannar, säger ”det var en”. Gör om och säg ”det var två”. @a bestämmer om den tredje blir tillåtelse eller en till gång utan orgasm.', t: 240 },
    { x: '@a räknar ner från fem medan @a rör eller ger oralsex. På ett stannar allt. Vänta. Börja om från fem. Avbryt minst en gång mitt i. @b får inte räkna med att det slutar i orgasm.', t: 200 },
    { x: 'Falsk nedräkning. @a börjar räkna ner från tio, stannar på tre eller fyra, säger ”inte än”. Gör om. @b får komma bara om @a vill.', t: 180 }] },
  { id: 'be', h: 3, slut: '@b säger: ”Snälla, låt mig komma.” @a går in i @b, eller ger @b oralsex, och slutar inte förrän @b har kommit.', mf: '@hon säger: ”Snälla, låt mig komma.” @han går in i henne, eller ger henne oralsex, och slutar inte förrän hon har kommit.', fm: '@han säger: ”Snälla, låt mig komma.” @hon sätter sig på honom, eller ger honom oralsex, och slutar inte förrän han har kommit.', namn: 'Säg det', kort: [
    { x: '@a rör @bs @genitalB. @b får bara säga ”snälla”. @a stannar varje gång @b säger något annat. Gör om tills @b bara säger snälla.', t: 180 },
    { x: '@a, @oralB. @b säger ”snälla, låt mig komma”. @a fortsätter inte förrän @b har sagt det tre gånger. Sedan sluta inte förrän @b kommer.', t: 240 },
    { x: '@a rör @bs @genitalB. @b får bara komma när @a räknar ner från tio och når ett. Avbryt minst en gång. Börja om. Det är okej att inte låta @b komma.', t: 180 },
    { x: '@b säger: ”Snälla, låt mig komma.” @a rör @bs @genitalB med hand eller mun och slutar inte förrän @b har kommit.', t: 300 }] },
  { id: 'bunden', h: 3, slut: 'Lossa knuten. @b har händerna fria nu, och en hel kväll att ge igen för. Eller behåll dem bundna om ni båda vill.', namn: 'Bundna händer', not: 'Bind mjukt, med en knut som går att öppna direkt. Aldrig runt halsen, och lämna aldrig den som är bunden ensam.', kort: [
    { x: '@a, håll @bs handleder i ett lätt grepp. Kyss @b så länge du håller kvar. Dra dem ovanför huvudet.' },
    { x: '@a, bind @bs händer med något mjukt. Kyss från halsen ner till @bs @genitalB. @b kan inte skynda på dig.', t: 180 },
    { x: '@bs händer är bundna. @a ger @b oralsex och rör @bs @genitalB med fingrarna. @b kan inte styra takten.', t: 420, dold: 1 },
    { x: '@b är bunden. @a ger @b oralsex, långsamt och med pauser, tills @b säger: ”Snälla, låt mig komma.” Fortsätt tills @b kommer, eller vänta en stund till.', t: 480, dold: 1 },
    { x: '@bs händer är bundna. @a ger @b oralsex långsamt. @b kan inte skynda på dig.', t: 180 },
    { x: '@b är bunden. @a går in i @b och bestämmer takten. @b får bara stöna.', mf: '@hon är bunden. @han går in i henne och bestämmer takten. Hon får bara stöna.', t: 300 }] },
  { id: 'smisk', h: 3, slut: 'Tio smällar på rumpan. Räkna ner högt. På noll går @a in i @b och stöter tills en av er kommer.', mf: 'Tio smällar på rumpan. Räkna ner högt. På noll går @han in i @hon och stöter tills hon kommer.', fm: 'Tio smällar på rumpan. Räkna ner högt. På noll sätter @hon sig på @han och rider tills han kommer.', namn: 'Smisk', not: 'På rumpan. ”Mjukare” gäller direkt om det behövs.', kort: [
    { x: '@a, lägg handen på @bs rumpa och låt den ligga kvar. Ge en lätt smäll. Låt handen ligga kvar och känn hur det känns.' },
    { x: '@a, fem smällar. Stryk med handen efter varje. @b räknar högt och säger ”hårdare” eller ”mjukare”. Sista smällen får sitta kvar.' },
    { x: '@b över @as knä. Blanda smällar och smekningar tills @b inte vet vilket som är vilket. Låt handen glida in mellan benen mellan smällarna.', t: 240 },
    { x: '@b på alla fyra. @a varvar en smäll på rumpan med fingrar på @bs @genitalB. ”Hårdare” gäller smällen. ”Mer” gäller fingrarna.', t: 480, dold: 1 },
    { x: '@a, lägg @b över knät igen. Varva fem smällar med att dra fingrarna över @bs @genitalB. Fråga ”vill du ha mer smäll eller mer finger?”', t: 200 },
    { x: '@b på alla fyra. @a ger smällar i takt med att @b stönar. Mjukare om @b säger till.', mf: '@hon på alla fyra. @han ger smällar i takt med att hon stönar. Mjukare om hon säger till.', fm: '@han på alla fyra. @hon ger smällar i takt med att han stönar. Mjukare om han säger till.', t: 180 }] },
  { id: 'titta', h: 3, slut: 'Slut på att titta. Ta det ni har suttit och stirrat på.', namn: 'Betraktad', kort: [
    { x: '@b, låt händerna gå över din egen kropp, utanpå kläderna. @a får bara titta.' },
    { x: '@b, rör vid dig själv så som du gör när du är ensam. @a sitter en bit bort och får bara titta.', t: 150 },
    { x: '@b ligger ner och rör vid sig själv. @a sitter vid sängkanten, tittar och får inte röra förrän tiden är ute.', t: 300, dold: 1 },
    { x: 'Mittemot varandra, isär benen, ingen brådska. Den som först reser sig och går över golvet har förlorat.', t: 480, dold: 1 },
    { x: '@b rör vid sig själv. @a sitter nära men får inte röra. Säg vad du ser.', t: 150 },
    { x: 'Mittemot varandra. Isär benen. Den som först går över och tar den andra har förlorat. Fortsätt tills någon ger sig.', t: 240 },
    { min: 5, x: '@b rör vid sitt eget kön tills @b kommer. @a sitter nära och får bara titta. Säg vad du ser.', t: 240 },
    { min: 5, x: '@a rör vid sitt eget kön. @b tittar. @a får komma när @a vill. @b får inte hjälpa till.', t: 180 }] },
  { id: 'grepp', h: 3, slut: 'Håll fast. Runka, pulla eller stöt hårt. Släpp inte förrän båda skakar.', namn: 'Fast grepp', kort: [
    { x: '@a, dra @b intill dig med ett ryck. En hand i nacken, en om handleden. Håll kvar. Säg ingenting.', t: 45 },
    { x: '@a, pressa @b mot väggen. Handen om handlederna ovanför huvudet. Kyss hårt. Den andra handen ner mellan benen, utanpå.', t: 120 },
    { x: '@a, en hand om @bs handleder, en om nacken. Håll fast. Den fria handen runkar eller pullar @bs @genitalB, hårt.', t: 240 },
    { x: '@a håller @b nere med en hand i nacken eller om handlederna. Går in och stöter hårt. Släpp inte taget.', mf: '@han håller @hon nere, handen i nacken eller om handlederna. Han är inne i henne och stöter hårt. Han släpper inte taget.', t: 360, dold: 1 },
    { x: '@a, en hand i nacken, en mellan benen. Håll fast. Runka eller pulla @bs @genitalB hårt. Släpp inte.', t: 180 },
    { x: '@a håller @b nere och går in. Stöt hårt tills båda skakar. Släpp inte taget.', mf: '@han håller @hon nere och går in. Han stöter hårt tills båda skakar. Han släpper inte taget.', t: 300 }] },
  { id: 'leksak', h: 3, slut: 'Leksaken på högsta. @b bestämmer inget, @a bestämmer allt, ända till slutet. Låt den sitta kvar tills @b skakar.', mf: 'Leksaken på högsta. @hon bestämmer inget, @han bestämmer allt. Den sitter kvar tills hon skakar.', fm: 'Leksaken på högsta. @han bestämmer inget, @hon bestämmer allt. Den sitter kvar tills han skakar.', namn: 'Leksaker', kort: [
    { x: '@a, hämta en leksak. Låt @b känna den mot halsen och magen. Sedan mot @bs @genitalB.', mf: '@han hämtar en leksak. Låter @hon känna den mot halsen och magen. Sedan mot hennes fitta.', fm: '@hon hämtar en leksak. Låter @han känna den mot halsen och magen. Sedan mot hans kuk.' },
    { x: '@a, håll leksaken mot @bs @genitalB. Ta bort den varje gång @b spänner sig. Sätt tillbaka den direkt.', mf: '@han håller leksaken mot @hennes fitta. Tar bort den varje gång hon spänner sig. Sätter tillbaka den direkt.', fm: '@hon håller leksaken mot @hans kuk. Tar bort den varje gång han spänner sig. Sätter tillbaka den direkt.', t: 150 },
    { x: '@a håller leksaken mot @bs @genitalB. Ta bort den när @b är på väg att komma. Sätt tillbaka den. Gör om tills @b ber.', t: 420, dold: 1 },
    { x: '@a, håll leksaken mot @bs @genitalB på låg intensitet. Höj bara när @b ber om det.', t: 180 },
    { x: '@a, ta bort leksaken precis när @b är nära. Sätt tillbaka den och låt @b rida mot den tills @b kommer.', t: 240 }] },
  { id: 'fantasi', h: 3, slut: 'Blunda båda två. Någon står i dörren och tittar. Låt dem se hur det slutar. Säg högt vad de ser.', namn: 'Någon mer', kort: [
    { x: 'Låtsas att någon ser er just nu. @a, kyss @b så att det är värt att titta på. Viska ”titta på oss”.' },
    { x: '@a viskar: ”Någon står i dörren och tittar. De ser när jag rör ditt kön.” Handen på @bs @genitalB, och rör, medan du säger det.', t: 180 },
    { x: '@b blundar. @a har munnen på @bs @genitalB, en hand på bröstet och en på låret. Säg: ”Fler händer på dig.”' },
    { x: 'Fortsätt med mun eller hand på @bs @genitalB tills @b kommer. @a säger högt: ”De ser när du kommer.”', t: 420, dold: 1 },
    { x: '@a viskar: ”Någon mer står i dörren. De ser när jag rör ditt kön.” Handen på @bs @genitalB.', t: 150 },
    { x: 'Fortsätt. Säg högt vad de ser när @b kommer. ”De ser dig.”', t: 240 }] },
  { id: 'agd', h: 2, slut: '@b är @as tills ni kommer. Säg ”din” eller ”tack, chefen”.', namn: 'Ägd', kort: [
    { x: '@a, knyt något runt @bs handled. Säg: ”Så länge den sitter där är du min.”' },
    { x: '@b, säg ”ja, chefen” till @a. En gång till, närmare örat.' },
    { x: '@b står still med händerna bakom nacken. @a går runt och drar handen över ryggen, magen och låren. Säg ”min” när handen är på @bs @genitalB.' },
    { x: '@b på knä och ger @a oralsex. @a håller i håret. @b säger ”ja, chefen” varje gång munnen är ledig.', t: 180 },
    { x: '@a är inne i @b bakifrån, håller i bandet om handleden och stöter. @b säger ”din” varje gång @a drar i bandet.', mf: '@han är inne i @hon bakifrån, håller i bandet och stöter. Hon säger ”din” varje gång han drar i bandet.', t: 300 },
    { x: '@a, håll i bandet och dra @b närmare. Säg ”min” medan du rör @bs @genitalB. @b svarar ”din”.', t: 120 }] },
  { id: 'jakt', h: 2, slut: 'Bytet vänder sig om. @b, nu är det du som tar @a.', namn: 'Jakten', not: 'Plocka undan det man kan snubbla på.', kort: [
    { x: '@b får tio sekunders försprång. @a får behålla det första plagget @a får tag i.' },
    { x: '@a har fångat @b. Håll fast @b mot närmaste vägg. Kyss hals, nacke och mun, och släpp först när tiden är ute.', t: 120 },
    { min: 5, x: '@a fäller ner @b på golvet eller sängen, går in i @b och stöter där ni landar.', mf: '@han fäller ner @hon på golvet eller sängen, går in i henne och stöter där ni landar.', t: 360, dold: 1 },
    { x: 'Fångad för sista gången. @b spjärnar emot bara så mycket att det är värt det. @a släpper bara vid ett ”stopp”.', t: 480, dold: 1 },
    { x: '@b får nytt försprång. Den här gången får @a bara ta @b om @a fångar @b inom trettio sekunder.', t: 45 },
    { x: 'Fångad. @a håller @b nere och rör @bs @genitalB. @b får bara komma loss om @b ber om det.', t: 150 }] },
  { id: 'straff', h: 3, slut: 'Straffet är över. @a ger @b oralsex tills @b kommer. Eller går in i @b och stöter hårt tills @b kommer.', mf: 'Straffet är över. @han ger @hon oralsex tills hon kommer. Eller går in i henne och stöter hårt tills hon kommer.', namn: 'Straff', not: 'På rumpan. ”Mjukare” om det behövs.', kort: [
    { x: '@b, säg: ”Jag har tänkt på dig när jag borde ha jobbat.” @a, svara: ”Då vet du vad som händer.” Dra @b över knät.' },
    { x: '@b över @as knä. Tio smällar. @b säger ”tack” efter varje, och @a smeker emellan. Låt det sitta.' },
    { x: 'Fem smällar till, hårdare om @b vill. Sedan lägger @a handen på @bs @genitalB och rör långsamt.' },
    { x: '@a är inne i @b bakifrån och stöter. En smäll på rumpan för varje stön. Tystnad: @a stannar. Eller stöter hårdare.', mf: '@han är inne i @hon bakifrån och stöter. En smäll på rumpan för varje stön. Blir hon tyst stannar han, eller stöter hårdare.', t: 480, dold: 1 },
    { x: 'Fem smällar till. Sedan handen på @bs @genitalB. Rör långsamt. Fråga om @b vill ha mer smäll.', t: 150 },
    { x: '@a är inne bakifrån. En smäll för varje stön. Tystnad betyder att @a stannar eller stöter hårdare.', mf: '@han är inne i @hon bakifrån. En smäll för varje stön. Blir hon tyst stannar han eller stöter hårdare.', t: 300 }] },
  { id: 'dyrka', h: 3, slut: '@b, ner på knä en sista gång. Res dig inte förrän @a inte kan stå. Slicka eller suga tills det är över.', mf: '@hon ner på knä. Reser sig inte förrän @han inte kan stå. Slickar eller suger tills det är över.', fm: '@han ner på knä. Reser sig inte förrän @hon inte kan stå. Slickar tills det är över.', namn: 'Dyrkan', kort: [
    { x: '@b, ner på knä framför @a. Kyss händerna. Titta upp först när du får lov. Säg ”jag vill ha dig”.', mf: '@hon ner på knä framför @han. Kysser händerna. Tittar upp först när hon får lov. Säger ”jag vill ha dig”.', fm: '@han ner på knä framför @hon. Kysser händerna. Tittar upp först när han får lov. Säger ”jag vill ha dig”.' },
    { x: '@b, börja vid @as fötter och arbeta dig uppåt med munnen. @a bestämmer hur länge du stannar på varje ställe. Stanna länge mellan benen.' },
    { x: '@a sitter. @b på knä och ger @a oralsex. @b reser sig först när @a har kommit.', mf: '@han sitter. @hon på knä och ger honom oralsex. Hon reser sig först när han har kommit.', fm: '@hon sitter. @han på knä och ger henne oralsex. Han reser sig först när hon har kommit.' },
    { x: '@b stannar på knä och ger @a oralsex tills @a kommer. Slicka upp det som hamnar på huden.', t: 480, dold: 1 },
    { x: '@b kysser @as mage och höfter. Stannar kvar på knä. @a bestämmer när munnen får gå längre.', t: 180 },
    { x: '@b ger @a oralsex långsamt. Stannar kvar med munnen efteråt en stund. Säg inget.', t: 240 }] },
  { id: 'blind', h: 3, slut: 'Ögonbindel och tystnad igen. @a får @b att komma med munnen på @bs @genitalB, utan att säga något först.', namn: 'Utan sinnen', not: 'Två klapp med handen betyder stopp.', kort: [
    { x: '@b, blunda och håll för öronen. @a, andas varmt mot halsen. Vänta. Kyss sedan insidan av låret i stället, och stanna där.', t: 60 },
    { x: 'Ögonbindel på @b och musik i hörlurar. @a, räkna tyst till trettio. Kyss sedan halsen, magen och insidan av låren, med en lång paus mellan varje.', t: 240 },
    { x: '@b ser inget och hör inget. @a kysser halsen, sedan magen, sedan @bs @genitalB. @b vet inte vad som kommer härnäst.', t: 420, dold: 1 },
    { x: 'Inget ljus, inget ljud, ingen varning. @a går in i @b och stöter. @b vet inte hur långt det är kvar.', mf: 'Inget ljus, inget ljud, ingen varning. @han går in i @hon och stöter. Hon vet inte hur långt det är kvar.', t: 480, dold: 1 },
    { x: 'Ögonbindeln på. @a, använd bara händer och mun. @b får inte veta vad som kommer.', t: 150 },
    { x: '@a, få @b att komma med munnen på @bs @genitalB. Säg inget förrän det är över.', t: 240 }] },
  { id: 'uppvisad', h: 3, slut: 'Lampan tänd. @b sitter överst och rider eller gnider kön mot kön. @a säger ”titta på mig” när @b kommer.', mf: 'Lampan tänd. @hon sitter överst på @han och rider eller gnider. Han säger ”titta på mig” när hon kommer.', namn: 'Uppvisad', kort: [
    { x: '@a sitter ner. @b, vänd dig om, långsamt. En gång till. @a säger ”mm” när det är som bäst.' },
    { x: '@b ligger på rygg med armarna över huvudet. @a sitter på sängkanten och tittar, hela tiden ut.', t: 150 },
    { x: '@a lägger @b på sängkanten och särar på knäna. Titta på @bs @genitalB. Sedan @oralB.', t: 360, dold: 1 },
    { x: 'Lampan tänd. @b sitter överst och rider @a, eller gnider kön mot kön. Händerna bakom nacken. @a tittar tills @b kommer.', mf: 'Lampan tänd. @hon sätter sig på @han och rider, eller de gnider kön mot kön. Händerna bakom nacken. Han tittar tills hon kommer.', t: 480, dold: 1 },
    { x: '@b sitter överst. Rider eller gnider. @a säger ”titta på mig” när @b är nära.', mf: '@hon sitter överst på @han. Rider eller gnider. Han säger ”titta på mig” när hon är nära.', t: 180 },
    { x: 'Lampan på. @b överst. @a håller i höfterna och styr. Båda tittar på varandra.', mf: 'Lampan på. @hon överst på @han. Han håller i hennes höfter och styr. Båda tittar på varandra.', t: 240 }] },
  { id: 'avund', h: 3, slut: '@a, stanna inte förrän @b har sagt ditt namn högt. Tre gånger. Ta @b så det syns.', namn: 'Svartsjuka', kort: [
    { x: 'Någon flirtade med @b ikväll, i fantasin. @a, visa med en enda kyss och en hand mellan benen vem @b går hem med.' },
    { x: '”Främlingen ville kyssa mig här.” @b, peka på halsen, magen och låret. @a, kyss varje ställe längre och hårdare än främlingen hade vågat.', t: 180 },
    { x: '@a trycker @b mot väggen, går in i @b och säger ”min” i örat. Håll hårt i höfterna.', mf: '@han trycker @hon mot väggen, är inne i henne och säger ”min” i örat. Han håller hårt i höfterna.' },
    { x: '@a går in i @b och stöter hårt. Sug ett märke på halsen om ni vill, så det syns i morgon.', mf: '@han går in i @hon och stöter hårt. Sug ett märke på halsen om ni vill, så det syns i morgon.', t: 480, dold: 1 },
    { x: '@a, ta @b så det syns. Sug ett märke. Säg @bs namn högt.', t: 150 },
    { x: '@a stannar inte förrän @b har sagt @as namn tre gånger. Ta @b hårt.', mf: '@han stannar inte förrän @hon har sagt hans namn tre gånger. Han tar henne hårt.', t: 300 }] },
  { id: 'ombytt', h: 3, slut: 'Ombytta till sista sekunden. Den som brukar styra kommer när den får lov.', namn: 'Ombytta roller', kort: [
    { x: 'Den som oftast tar initiativet får inte göra det mer. Den andra tar ett steg fram och tar över. Nu.' },
    { x: 'Fortsätt ombytta. Den som brukar styra ligger på rygg, benen isär, och rör sig inte. Den andra kysser och rör.', t: 180 },
    { x: 'Den som brukar ligga under sätter sig överst och håller den andras handleder mot madrassen. Gnid eller rid. Den under styr inte.', t: 240 },
    { x: 'Den som brukar ge oralsex får det i stället. Den andra har munnen på könet tills den första har kommit.', t: 240 },
    { x: 'Byt en gång till. Den som just styrde ligger still. Den andra tar över helt.', t: 180 },
    { x: 'Ombytta till slutet. Den som brukar styra kommer bara när den får lov.', t: 240 }] },
  { id: 'nekad', h: 4, slut: 'Inget mer nej. @a, ge @b allt som har hållits inne sedan början.', namn: 'Nekad', kort: [
    { x: '@a, för handen in mellan @bs ben i tio sekunder. Res dig och gå. Räkna till trettio innan du kommer tillbaka.' },
    { x: '@b får se @a njuta, på armlängds avstånd, med händerna bakom ryggen.', t: 180 },
    { x: '@b ger @a oralsex tills tiden är ute. @b får inte röra @egenB under tiden.', t: 420 },
    { x: '@a rör @bs @genitalB tills @b är på väg att komma. Stanna. En gång till. Tredje gången får @b komma.', t: 480, dold: 1 },
    { x: '@a har sagt nej hela kvällen. Nu får @b allt. Oralsex, fingrar, allt.', t: 180 },
    { x: 'Inget mer nej. @a ger @b oralsex eller går in tills @b kommer.', mf: 'Inget mer nej. @han ger @hon oralsex eller går in i henne tills hon kommer.', t: 300 }] },
  { id: 'mycket', baraNytt: 1, h: 4, slut: '@a får @b att komma med fingrarna på @bs @genitalB och låter handen ligga kvar. Rör igen först när skalven nästan lagt sig.', namn: 'Efterskalv', not: 'Allt är känsligare efteråt. ”Stopp” gäller direkt.', kort: [
    { x: '@a, kyss @bs hals precis under örat. Stanna kvar på samma punkt hela tiden.', t: 60 },
    { x: '@a lägger en fingertopp på @bs @genitalB och rör lätt, även när @b vrider sig.', mf: '@han lägger en fingertopp på @hennes fitta och rör lätt, även när hon vrider sig.', fm: '@hon lägger en fingertopp på @hans kuk och rör lätt, även när han vrider sig.', t: 150 },
    { x: '@a rör @bs @genitalB med fingrarna tills @b kommer. Ta inte bort handen när @b har kommit. Rör knappt, och räkna tyst till tjugo.', mf: '@han rör @hennes fitta med fingrarna tills hon kommer. Tar inte bort handen när hon har kommit. Rör knappt, och räknar tyst till tjugo.', fm: '@hon rör @hans kuk med handen tills han kommer. Tar inte bort handen när han har kommit. Rör knappt, och räknar tyst till tjugo.', t: 420, dold: 1 },
    { x: '@a rör @bs @genitalB med fingrarna tills @b kommer. Vänta tio andetag. Börja om, mjukt, medan det fortfarande skälver.', t: 540, dold: 1 },
    { min: 5, x: '@a rör @bs @genitalB genom orgasmen och fortsätter. Hårdare när @b ber om det, stanna direkt om @b säger stopp.', t: 240 },
    { min: 5, x: '@a får @b att komma en gång till medan @b fortfarande skälver. Eller stanna om det blir för mycket.', t: 300 }] },
  { id: 'anvand', h: 4, slut: '@b är tillgänglig. @a tar när @a vill.', mf: '@hon är tillgänglig. @han går in i henne när han vill.', fm: '@han är tillgänglig. @hon sätter sig på honom när hon vill.', namn: 'Tillgänglig', kort: [
    { x: '@a, säg: ”Ikväll tar jag dig när jag vill. Du säger inte nej.”' },
    { x: '@a går in i @b när @a vill, utan att fråga, och stöter. @b håller stilla.', mf: '@han går in i @hon när han vill, utan att fråga, och stöter. Hon håller stilla.', t: 180 },
    { x: '@b ligger stilla. @a väljer ställning, går in och stöter. @b får stöna men inte flytta på @a.', mf: '@hon ligger stilla. @han väljer ställning, går in och stöter. Hon får stöna men inte flytta på honom.', t: 240 },
    { x: '@a tar @b när @a vill, kort och utan förvarning. Stanna inne en stund. Sedan dra ut. Gör om.', mf: '@han tar @hon när han vill, kort och utan förvarning. Stannar inne en stund. Drar ut. Gör om.', t: 180 },
    { x: '@a stöter för sin egen skull. Att @b kommer spelar ingen roll.', mf: '@han är inne i @hon och stöter för sin egen skull. Att hon kommer spelar ingen roll.', t: 240 },
    { x: '@b är tillgänglig hela tiden. @a bestämmer tempo och djup. @b får bara säga ”mer” eller tystna.', mf: '@hon är tillgänglig hela tiden. @han bestämmer tempo och djup. Hon får bara säga ”mer” eller tystna.', t: 240 }] },
  { id: 'mun', h: 3, tung: 1, slut: '@a, @oralB tills @b är helt färdig och skakar. Stanna kvar tills andningen har lugnat sig.', mf: '@han, munnen på @hennes fitta tills hon skakar. Stannar kvar tills andningen lugnat sig.', fm: '@hon, munnen på @hans kuk tills han skakar. Stannar kvar tills andningen lugnat sig.', namn: 'Med munnen', kort: [
    { x: '@a, @oralB långsamt. @b får stöna.' },
    { x: '@a, @oralB snabbare. Ta bort munnen när @b är på väg att komma. Vänta. Börja om.', t: 180 },
    { x: '@a, @oralB tills @b kommer. Stanna kvar en stund efter.', t: 360, dold: 1 },
    { x: '@a, @oralB långsamt. Stanna när @b är nära. Vänta. Börja om.', t: 180 },
    { x: '@a, @oralB tills @b skakar. Stanna kvar med munnen tills andningen lugnat sig.', t: 240 }] },
  { id: 'utanpa', h: 2, tung: 1, slut: 'Glid mot varandra, hud mot hud, utan att gå in. Låt det räcka tills ni kommer.', namn: 'Nästan', kort: [
    { x: '@a, sätt dig gränsle över @b med kläderna på. Rulla höfterna, en gång för varje andetag.', t: 75 },
    { min: 3, max: 4, x: '@a, pressa @dinA mot @bs @genitalB. Kläderna är kvar. Gnid långsamt. Gå inte in.' },
    { x: 'Bara underkläderna kvar. Tryck er mot varandra och hitta vinkeln där det känns rakt genom tyget.', t: 150 },
    { min: 4, x: '@a, dra ner @bs underkläder precis så att ni nuddar. Gnid fram och tillbaka, men gå inte in.', t: 180 },
    { min: 5, x: 'Precis utanför. @a, glid fram och tillbaka. Gå inte in. @b säger ”in” eller ”stanna”.', t: 180 },
    { x: 'Nästan in. Rör er tills någon kommer. Inget mer.', t: 240 }] },
  { id: 'utstrackt', baraNytt: 1, h: 3, tung: 1, slut: 'Lossa allt utom ena handleden. @a är överst och inne i @b, och stöter tills @b kommer.', mf: '@hon är överst och rider @han tills det är över. En handled kan vara kvar bunden.', namn: 'Utsträckt', not: 'Bind mjukt, med en knut som går att öppna direkt. Aldrig runt halsen, och lämna aldrig den som är bunden ensam.', kort: [
    { x: '@b, lägg dig på rygg som ett X. @a, håll fast en handled i taget och kyss insidan av den. Dra dem uppåt.' },
    { x: '@a, bind @bs handleder vid sänggaveln. Dra sedan en fingertopp från handen ner till höften, på båda sidor. Stanna mellan benen.' },
    { x: 'Händer och fötter bundna. @a, rör @b överallt i två varv. Hoppa över @bs @genitalB i det första. I det andra ger du @b oralsex.' },
    { x: 'Bunden och med ögonbindel. @a ger @b oralsex och rör @bs @genitalB, utan att prata. Lossa @b först när @b har kommit, eller lämna en hand bunden.', t: 480, dold: 1 },
    { x: 'En handled bunden. @a överst. Gå in långsamt. @b kan inte flytta händerna.', mf: 'En handled bunden. @hon överst och rider @han. Han kan inte flytta händerna.', t: 240 },
    { x: 'Lossa allt utom ena handleden. @a är inne och stöter tills @b kommer.', mf: 'Lossa allt utom ena handleden. @han är inne i @hon och stöter tills hon kommer.', t: 300 }] },
  { id: 'kontrast', h: 3, tung: 1, slut: '@a, en hand som håller hårt och en som smeker mjukt. Släpp ingen av dem förrän det är över.', namn: 'Len och hård', kort: [
    { x: '@a, dra naglarna lätt nerför @bs rygg. Följ efter med läpparna i samma spår.', t: 60 },
    { x: '@a, nyp lätt om @bs bröstvårtor. Släpp och kyss. Lite hårdare för varje ”mer”.', t: 120 },
    { x: '@b på mage. @a, varva en smäll, en smekning och en kyss. Aldrig två gånger i samma ordning.', t: 210 },
    { x: '@a tar tag i @bs hår, är inne i @b bakifrån och stöter. Den andra handen smeker @bs @genitalB mjukt.', mf: '@han tar tag i @hennes hår, är inne i henne bakifrån och stöter. Den andra handen smeker hennes fitta mjukt.', t: 420, dold: 1 },
    { x: 'En hand hårt i nacken. Den andra mjuk på @bs @genitalB. Byt inte.', t: 180 },
    { x: 'Håll kvar båda. Den hårda och den mjuka. Tills det är över.', t: 240 }] },
  { id: 'tron', h: 4, tung: 1, stegvis: 1, slut: '@a, ta plats på tronen en sista gång och låt @b få dig tills du kommer. Sitt kvar tills du kommer.', mf: '@han tar plats på tronen. @hon får honom tills han kommer. Han sitter kvar.', fm: '@hon tar plats på tronen. @han får henne tills hon kommer. Hon sitter kvar.', namn: 'Tronen', not: 'Sitt så att @b kan andas. Två klapp på låret betyder upp direkt.', kort: [
    { x: '@b ligger på rygg. @a, sätt dig gränsle över bröstet och håll kvar blicken uppifrån. Låt @b se allt.' },
    { x: '@a, flytta dig uppåt tills knäna är på var sida om @bs ansikte. Håll i sänggaveln och sänk dig långsamt mot munnen.', mf: '@han flyttar sig uppåt tills knäna är på var sida om @hennes ansikte. Håller i sänggaveln och sänker sig långsamt mot munnen.', fm: '@hon flyttar sig uppåt tills knäna är på var sida om @hans ansikte. Håller i sänggaveln och sänker sig långsamt mot munnen.', t: 180 },
    { x: '@a sitter med könet mot @bs mun. @b använder bara munnen. @a rör höfterna och trycker ner när det känns bra.', mf: '@han sitter med kuken mot @hennes mun. Hon använder bara munnen. Han rör höfterna och trycker ner när det känns bra.', fm: '@hon sitter med fittan mot @hans mun. Han använder bara munnen. Hon rör höfterna och trycker ner när det känns bra.', t: 300, dold: 1 },
    { x: '@a vänder sig om, lutar sig fram och ger @b oralsex, fortfarande över @bs ansikte. Eller stannar med könet mot @bs mun tills @a kommer.', t: 420, dold: 1 },
    { x: '@b på knä framför tronen. @a sitter. @b ger @a oralsex. Res dig inte.', t: 180 },
    { x: '@a tar plats på tronen en sista gång. @b får dig tills du kommer. Sitt kvar.', t: 240 },
    { min: 5, x: 'Vill ni byta? Om ja: nu sitter @b på @as ansikte. @a använder munnen. Om nej: stanna.', t: 180 }] },
  { id: 'kyssen', baraNytt: 1, h: 4, tung: 1, stegvis: 1, slut: '@a, den förbjudna kyssen en gång till, med handen framifrån, tills @b inte kan hålla tyst.', namn: 'Den förbjudna kyssen', not: 'Duscha först. Gå inte direkt därifrån till framsidan med mun eller fingrar.', kort: [
    { x: '@b på mage. @a, kyss längs hela ryggraden, från nacken ner till svanskotan. Stanna där lite för länge.' },
    { x: '@a, fortsätt förbi svanskotan. Kyss den rundaste delen av @b och låt tungan snudda där emellan. Långsamt.', t: 150 },
    { x: '@a, sära varsamt med händerna och låt tungan cirkla, mjukt och brett. @b får gömma ansiktet i kudden och stöna.', t: 240, dold: 1 },
    { x: '@b på knä med kinden mot madrassen. @a, tungan där bak och handen där fram, i samma takt. Slicka tills @b skakar.', t: 360, dold: 1 },
    { x: 'Den förbjudna kyssen. @a, munnen där bak, handen framme på @bs @genitalB. Långsamt.', t: 180 },
    { x: 'Kyssen igen. Handen framifrån. Tills @b inte kan hålla tyst.', t: 240 }] },
  { id: 'bakvag', baraNytt: 1, h: 4, tung: 1, stegvis: 1, slut: '@a tätt bakom @b, samma väg som nyss. @b bestämmer djupet, och @a rör @bs @genitalB framifrån hela tiden. Ta det långsamt.', mf: '@han tätt bakom @hon, inne där bak. Hon bestämmer hur djupt. Han rör @hennes fitta framifrån.', namn: 'Bakvägen', not: 'Mycket glidmedel. Gör det ont stannar ni. Gå aldrig direkt därifrån till framsidan.', kort: [
    { min: 5, x: '@b på mage, benen isär. @a, varm olja på ländryggen, skinkorna och runt hålet. Massera där. Inget finger in än.' },
    { min: 5, x: '@a, glidmedel på ett finger. Cirkla runt, runt, tills @b andas ut och lutar sig mot dig. Tryck in lite.', t: 210 },
    { min: 5, x: '@a, ett finger, helt stilla. @b tar in det i sin egen takt. Den andra handen är framme och rör @bs @genitalB.', t: 300, dold: 1 },
    { min: 5, x: '@a har två fingrar eller en leksak i @b där bak. @b lutar sig mot det. Den andra handen rör @bs @genitalB.', t: 300, dold: 1 },
    { min: 5, x: 'Värm upp med fingrar eller leksak där bak. Rör runt, gå in och ut långsamt. Handen framme på @bs @genitalB. Gå inte in med kroppen än.', t: 240 },
    { min: 5, x: 'Ligg på sidan, @a tätt bakom. Om ni använder kropp: värm upp med finger eller leksak först. @b styr hur djupt. @a rör sig först vid ”nu”.', mf: 'Om @han ligger bakom: ligg på sidan, värm upp med finger eller leksak först, sedan kuken. Om @hon ligger bakom: @han på alla fyra eller på rygg med benen upp. Använd leksak. @b styr hur djupt. Rör er först vid ”nu”.', t: 540, dold: 1 },
    { min: 5, x: '@a är inne där bak och stöter långsamt. Handen rör @bs @genitalB. Säg om det känns bra.', mf: '@han är inne i @hon där bak och stöter långsamt. Handen rör hennes fitta. Säg om det känns bra.', t: 300 },
    { min: 5, x: 'Vill ni byta? Om ja: börja om med uppvärmning för den andra. Massage runt hålet, finger långsamt, sedan mer. Gå inte in med kroppen förrän den andra är redo. Om nej: stanna.', mf: 'Vill ni byta? Om ja: börja om med uppvärmning för @han. Massage, finger långsamt, sedan leksak om ni vill. Handen på hans kuk. Om nej: stanna.', t: 180 }] },
  { id: 'smycke', baraNytt: 1, h: 4, tung: 1, stegvis: 1, slut: 'Butt pluggen sitter kvar till sista stund. @a, dra ut den långsamt precis när @b kommer.', namn: 'Butt plug', not: 'Butt plug med bred bas. Mycket glidmedel. Ut direkt om det gör ont.', kort: [
    { min: 5, x: '@a, hämta butt pluggen. Värm den i handen och dra den långsamt längs insidan av @bs lår och mellan skinkorna.' },
    { min: 5, x: '@b på mage. @a, glidmedel, och låt butt pluggen vila mot hålet utan att trycka. @b lutar sig mot den när det är dags.', t: 210 },
    { min: 5, x: 'Butt pluggen är inne. @b, gå ett varv genom rummet. @a sitter kvar och tittar.', t: 90 },
    { min: 5, x: 'Låt butt pluggen sitta kvar medan ni har sex. Dra ut den när @b kommer.', t: 480, dold: 1 },
    { min: 5, x: 'Butt pluggen sitter kvar. @a rör @bs @genitalB eller ger oralsex. Dra ut den långsamt när @b är nära.', t: 300 }] },
  { id: 'creampie', h: 5, tung: 1, slut: '@a, kom medan du är kvar inuti @b, om ni båda vill.', mf: '@han är inne i @hon. Han kommer i henne om ni båda vill, och stannar kvar.', namn: 'Inuti', kort: [
    { x: '@a, viska: ”Jag vill komma in i dig.” @b drar @a närmare eller särar på benen.' },
    { x: '@a stöter och säger högt: ”Jag är på väg att komma.” @b svarar ”kom i mig” eller ”dra ut”.', mf: '@han är inne i @hon och stöter. Han säger: ”Jag är på väg att komma.” Hon svarar ”kom i mig” eller ”dra ut”.', t: 240 },
    { x: '@a, stanna inuti @b när du kommer. Håll kvar en stund.', t: 360, dold: 1 },
    { x: '@a är inne i @b. Stöt. När du är nära, säg ”jag kommer i dig”.', mf: '@han är inne i @hon. Han stöter. När han är nära säger han ”jag kommer i dig”.', t: 180 },
    { x: 'Stanna inne. Kom i @b om ni båda vill. Stanna kvar en stund efter.', mf: 'Stanna inne. @han kommer i @hon om ni båda vill. Han stannar kvar en stund efter.', t: 240 }] },
  { id: 'breeding', h: 5, tung: 1, slut: '@a är inne i @b. När du kommer, säg högt: ”Jag fyller dig.”', mf: '@han är inne i @hon. När han kommer i henne säger han högt: ”Jag fyller dig.”', namn: 'Fyll mig', kort: [
    { x: '@a, viska: ”Jag vill fylla dig.” @b drar @a intill sig eller lägger sig på rygg.' },
    { x: '@a är inne i @b och stöter. Säg ”jag fyller dig” vid varje stöt.', mf: '@han är inne i @hon och stöter. Han säger ”jag fyller dig” vid varje stöt.', t: 240 },
    { x: 'Stanna inne i @b. När du kommer, säg: ”Jag fyller dig.”', t: 360, dold: 1 },
    { x: '@a stöter långsammare. Säg ”jag vill fylla dig” mellan stötarna. @b bestämmer om det är okej.', mf: '@han stöter långsammare. Han säger ”jag vill fylla dig” mellan stötarna. Hon bestämmer om det är okej.', t: 180 },
    { x: 'När @a är nära: stanna inne eller dra ut. @b säger högt vad som gäller. Följ det.', mf: 'När @han är nära: stanna inne eller dra ut. @hon säger högt vad som gäller. Han följer det.', t: 240 }] },
  { id: 'public', h: 2, slut: 'Ni är nästan på väg att bli påkomna.', namn: 'Nästan påkomna', kort: [
    { x: 'Gå till ett fönster. Stå tätt. Kyss och låt händerna vandra.' },
    { min: 5, x: '@b lutar sig mot väggen. @a går in i @b och stöter snabbt, ungefär tio stötar, och stannar kvar inne.', mf: '@hon lutar sig mot väggen. @han går in i henne, stöter ungefär tio gånger, och stannar kvar inne.', t: 180 },
    { min: 5, x: '@a är inne i @b och stöter så att det syns vad ni gör. Stön tyst.', mf: '@han är inne i @hon och stöter så att det syns. Stön tyst.', t: 300, dold: 1 },
    { x: 'Någon kan komma när som helst. @a rör @bs @genitalB under kläderna. Stanna om ni hör något.', t: 120 },
    { x: 'Snabbt och tyst bakom något. @a är inne eller ger oralsex. Avbryt direkt om det behövs.', mf: 'Snabbt och tyst. @han är inne i @hon. Avbryt direkt om det behövs.', t: 180 }] },
  { id: 'hair', h: 2, slut: '@a, dra i @bs hår.', namn: 'Håret', kort: [
    { x: '@a, ta tag i @bs hår. Dra lätt bakåt. Kyss halsen.' },
    { min: 5, x: '@a håller i @bs hår, är inne i @b bakifrån och stöter. Dra i håret när @b stönar.', mf: '@han håller i @hennes hår, är inne i henne bakifrån och stöter. Han drar i håret när hon stönar.', t: 180 },
    { min: 5, x: '@a är inne i @b, håller i håret och stöter tills @b kommer. Dra till precis då.', mf: '@han är inne i @hon, håller i håret och stöter tills hon kommer. Han drar till precis då.', t: 300, dold: 1 },
    { x: '@a tar tag i håret och drar @b närmare. Kyss halsen. Dra igen när @b svarar.', t: 150 },
    { x: '@a håller i håret hela tiden. Styr takten med det, mjukt eller hårdare. Släpp inte förrän det är över.', t: 240 }] },
  { id: 'peg', baraNytt: 1, h: 4, tung: 1, stegvis: 1, slut: '@a för strap-onen in och ut i @b där bak, i den takt @a vill. Handen rör @bs @genitalB.', mf: '@hon har strap-on. Hon för den in och ut i @han där bak, i den takt hon vill. Handen på hans kuk.', namn: 'Leksaken in', not: 'Mycket glidmedel. Stanna om det gör ont.', kort: [
    { min: 5, x: '@a, hämta strap-onen. Låt @b känna den. Glidmedel.', mf: '@hon, hämta strap-onen. Låt @han känna den. Glidmedel.' },
    { min: 5, x: '@a trycker in strap-onen i @b där bak, långsamt. @b styr hur djupt.', mf: '@hon trycker in strap-onen i @han där bak, långsamt. Han styr hur djupt.', t: 240 },
    { min: 5, x: '@a för strap-onen in och ut i @b där bak. Den andra handen rör @bs @genitalB. Stanna kvar inne när @b kommer.', mf: '@hon för strap-onen in och ut i @han där bak. Handen på hans kuk. Stanna kvar inne när han kommer.', t: 360, dold: 1 },
    { x: '@a, strap-onen in långsamt. Handen på @bs @genitalB. @b bestämmer djupet.', mf: '@hon, strap-onen in långsamt i @han. Handen på hans kuk. Han bestämmer djupet.', t: 180 },
    { x: '@a för strap-onen in och ut i den takt @a vill. Handen rör @bs @genitalB.', mf: '@hon för strap-onen in och ut i @han i den takt hon vill. Handen på hans kuk.', t: 240 },
    { x: 'Vill ni byta? Om ja: nu är det @b som har strap-onen och för den in i @a där bak. Handen på @as @genitalA. Långsamt. Om nej: fortsätt.', t: 240 }] },
  { id: 'tease', h: 3, slut: 'Retas. Inte släppa.', mf: '@han retas. Släpper inte.', fm: '@hon retas. Släpper inte.', namn: 'Retas', kort: [
    { x: '@a lägger handen på @bs @genitalB, utanpå kläderna, och rör långsamt. Stanna när @b trycker emot.', mf: '@han lägger handen på @hennes fitta, utanpå kläderna, och rör långsamt. Stannar när hon trycker emot.', fm: '@hon lägger handen på @hans kuk, utanpå kläderna, och rör långsamt. Stannar när han trycker emot.' },
    { x: '@a, @oralB i tio sekunder. Ta bort munnen. Räkna till fem. Gör om.', mf: '@han, munnen på @hennes fitta i tio sekunder. Tar bort munnen. Räknar till fem. Gör om.', fm: '@hon, munnen på @hans kuk i tio sekunder. Tar bort munnen. Räknar till fem. Gör om.', t: 90 },
    { x: '@a, rör @bs @genitalB med fingrarna, långsamt. Stanna när @b är på väg att komma. @b får inte komma.', t: 150 },
    { x: '@a, ge @b oralsex eller rör @bs @genitalB med fingrarna tills @b ber om att få komma. Svara inte än.', t: 180, dold: 1 },
    { x: '@a, @oralB i tio sekunder. Ta bort munnen. Räkna till fem. Gör om tre gånger.', t: 120 },
    { x: 'Retas. Rör @bs @genitalB tills @b ber. Svara inte. Fortsätt retas.', t: 180 }] },
  { id: 'halsband', h: 3, slut: '@a håller i halsbandet eller handen om nacken. @b följer.', namn: 'Halsband', not: 'Använd handen, en scarf eller ett riktigt halsband. Dra inte hårt. Två klapp betyder stopp.', kort: [
    { x: '@a, lägg handen om @bs nacke. Håll kvar. Kyss @b. Säg ”du är min”.' },
    { x: '@a håller i nacken eller ett halsband. Led @b till sängen. @b följer utan att diskutera.', t: 120 },
    { x: '@a håller i nacken medan @a rör @bs @genitalB eller ger oralsex. @b tittar upp.', t: 180 },
    { min: 5, x: '@a är inne i @b. Handen om nacken eller i halsbandet. Styr takten med det. Säg ”bra” när @b gör som du vill.', mf: '@han är inne i @hon. Handen om hennes nacke eller i halsbandet. Han styr takten. Säg ”bra” när hon gör som han vill.', t: 240 }] },
  { id: 'service', h: 2, slut: '@b tjänar @a. Fokus på den andres njutning.', namn: 'Tjänande', kort: [
    { x: '@b, fråga: ”Vad vill du att jag gör för dig?”' },
    { x: '@b på knä och ger @a oralsex. Munnen stannar kvar tills @a säger att det räcker.', t: 180 },
    { min: 5, x: '@b har munnen på @as @genitalA tills @a kommer. Sedan kysser @b @a mjukt.', t: 240 },
    { x: '@b ligger still. @a är inne i @b och stöter. @b tar emot och rör sig inte.', mf: '@hon ligger still. @han är inne i henne och stöter. Hon tar emot och rör sig inte.', t: 240 },
    { x: '@b säger: ”Använd mig.” @a gör det. @b ger sig helt.', t: 180 },
    { x: '@b ger @a oralsex och rör @as @genitalA med handen. @a behöver inte ge tillbaka.', t: 180 }] },
];

// Korta frågekort som kan dyka upp lite när som helst.
export const FRAGOR = [
  { h: 1, x: '@a, fråga @b: ”Finns det något du har tänkt på men inte sagt högt?” Lyssna utan att avbryta.' },
  { h: 1, x: '@a, fråga: ”Vad får dig att känna dig mest önskad?”' },
  { h: 1, x: '@a, fråga: ”När känner du dig som mest sårbar med mig?”' },
  { h: 2, x: '@a, fråga: ”Skulle det hetsa dig om jag tog mer kontroll ikväll?”' },
  { h: 2, x: '@a, fråga: ”Vad händer i dig när du ger dig helt?”' },
  { h: 2, x: '@a, fråga: ”Finns det något du är nyfiken på men inte vågat säga för att det känns för mycket?”' },
  { h: 2, x: '@a, fråga: ”Vill du att jag ska vara hårdare eller mjukare just nu – och varför?”' },
  { h: 3, x: '@a, fråga: ”Hur känns det när jag styr?”' },
  { h: 3, x: '@a, fråga: ”Skulle det hetsa dig om jag sa att du är min just nu?”' },
  { h: 1, x: 'Båda: säg en sak ni tycker är skönt just nu, och en sak ni är lite rädda för.' },
  { h: 2, x: '@a viskar i @bs öra: ”Jag vill att du tar mig hårdare ikväll.” Titta på reaktionen.' },
  { h: 3, x: '@a, fråga: ”Vad skulle få dig att känna dig helt trygg att släppa taget?”' },
];

// Eftervård – mjuka kort efter finalen eller när man vill.
export const EFTERVARD = [
  { x: 'Lägg er tätt ihop. Andas i samma takt en stund. Säg något snällt i varandras öron.' },
  { x: 'Kyss varandra långsamt. Ingen brådska. Bara det.' },
  { x: 'Säg vad ni tyckte var skönast i kväll. En sak var.' },
  { x: 'Håll om varandra. Den som vill får säga om det är något ni vill prova mer nästa gång.' },
  { x: 'En av er masserar den andras axlar eller rygg en minut. Byt.' },
  { x: 'Titta på varandra och säg ”jag gillar dig” eller något liknande. Långsamt.' },
];

// Man trycker på ett svar och slipper säga något. @a svarar, handlingen händer direkt.
export const SANNING = [null, [
  { q: 'Vad gör mig svagast?', o: [['En blick', '@b, titta in i @as ögon utan att le. @a får inte titta bort.', 40], ['En röst', '@b, viska @as namn mot örat, långsamt, fem gånger.', 0], ['Att få vänta', '@b, håll läpparna en centimeter från @as. Nudda inte.', 40]] },
  { q: 'Var vill jag ha din andedräkt?', o: [['Nacken', '@b, ställ dig bakom @a och andas varmt mot nacken.', 40], ['Örat', '@b, andas mot @as öra och säg ingenting.', 40], ['Läpparna', '@b, andas mot @as läppar. Ingen kyss.', 40]] },
  { q: 'Hur ska kvällen kännas?', o: [['Långsam', 'Sätt er tätt ihop. Andas i samma takt.', 50], ['Farlig', '@b, ta tag i @as krage och dra @a nära. Håll kvar.', 25], ['Lekfull', '@b, blås på @as hals tills det kittlar.', 25]] },
  { q: 'Vad vill jag se?', o: [['Dina händer', '@b, stryk långsamt över dina egna lår. @a tittar.', 40], ['Din hals', '@b, luta huvudet bakåt och visa halsen. @a får inte röra.', 30], ['Din rygg', '@b, dra upp tröjan bak och visa ryggen.', 30]] }], [
  { q: 'Var vill jag bli kysst?', o: [['Halsen', '@b, kyss @as hals tills tiden är ute.', 45], ['Magen', '@b, dra upp @as tröja och kyss magen.', 45], ['Insidan av låret', '@b, kyss insidan av @as lår, utanpå kläderna.', 45]] },
  { q: 'Hur vill jag bli tagen i?', o: [['Lätt', '@b, dra fingertopparna längs @as armar och rygg.', 60], ['Stadigt', '@b, ta tag om @as höfter och dra @a intill dig.', 30], ['Nästan inte alls', '@b, låt händerna följa @as kropp en centimeter ovanför.', 60]] },
  { q: 'Vad ska bort först?', o: [['Tröjan', '@b, ta av @a tröjan. Kyss axlarna.', 0], ['Byxorna', '@b, knäpp upp @as byxor. Stanna där.', 0], ['Inget än', '@b, stick in händerna under @as kläder och håll dem stilla.', 40]] },
  { q: 'Vem ska styra nu?', o: [['Jag', '@a, tryck ner @b på rygg och sätt dig ovanpå. Kyss @b.', 60], ['Du', '@b, tryck ner @a på rygg och sätt dig ovanpå. Kyss @a.', 60], ['Ingen', 'Lägg er på sidan mot varandra och kyss tills ni glömmer tiden.', 75]] }], [
  { q: 'Var ska din hand vara?', o: [['Bröstet', '@b, lägg handen på @as bröst och rör den i cirklar.', 60], ['Rumpan', '@b, ta ett fast tag om @as rumpa och pressa @a intill dig.', 45], ['Mellan benen', '@b, lägg handen mellan @as ben, utanpå kläderna. Håll ett stadigt tryck.', 60]] },
  { q: 'Hur vågad är jag just nu?', o: [['Lite', '@b, kyss @a djupt och håll kvar nacken.', 60], ['Ganska', '@b, ta av @a ett plagg och kyss huden som dyker upp.', 0], ['Mycket', '@b, för handen innanför @as underkläder och stanna helt stilla.', 45]] },
  { q: 'Vad är jag mest nyfiken på?', o: [['Att bli hållen', '@b, lås @as handleder ovanför huvudet och kyss halsen.', 60], ['Att inte se', '@b, täck @as ögon och kyss tre ställen @a inte väntar sig.', 0], ['Att få en smäll', '@b, ge @a en tydlig smäll på rumpan. En till om @a inte viker blicken.', 0]] },
  { q: 'Mun eller händer?', o: [['Mun', '@b, kyss från @as hals hela vägen ner till underkläderna.', 60], ['Händer', '@b, dra handen längs insidan av @as lår och stanna på @as @genitalA, utanpå kläderna.', 60], ['Båda', '@b kysser @a, och låter handen gå ner till @as @genitalA, utanpå kläderna.', 60]] }], [
  { q: 'Vad vill jag ha nu?', o: [['Din mun', '@b, ge @a oralsex tills tiden är slut.', 120], ['Din hand', '@b, rör @as @genitalA med handen. @a säger ”fortare” eller ”långsammare”.', 120], ['Din tyngd', '@b, lägg dig ovanpå @a. Dra ner underkläderna precis så att ni nuddar, och gnid kön mot kön. Gå inte in.', 120]] },
  { q: 'Vilket tempo?', o: [['Långsamt', '@b, rör @as @genitalA så långsamt att det nästan gör ont att vänta.', 120], ['Snabbt', '@b, rör @as @genitalA snabbt med handen. Släpp tvärt när tiden tar slut.', 75], ['Upp och ner', '@b, rör @as @genitalA tio sekunder snabbt, sedan tio sekunder stilla. Om och om igen.', 120]] },
  { q: 'Vad ska vi testa?', o: [['Ögonbindel', '@b, bind för @as ögon. Kyss från halsen ner och ge sedan @a oralsex.', 120], ['Fasthållen', '@b, lås @as händer över huvudet. Den fria handen rör @as @genitalA.', 120], ['Bakifrån', '@b, stå tätt bakom @a. Lägg handen på @as @genitalA och rör långsamt.', 120]] },
  { q: 'Hur ligger jag?', o: [['På rygg', '@a på rygg, armarna upp. @b kysser från halsen till insidan av låren.', 120], ['På mage', '@a på mage. @b kysser och biter från nacken ner till knävecken.', 120], ['Ovanpå dig', '@a ovanpå @b. Dra ner underkläderna och gnid kön mot kön. Gå inte in.', 120]] }]];

// Sanning utan handling: hur man vill ha det. [svar, det partnern får läsa, ämne som kan väckas]. f = följdfråga att prata om.
export const SAMTAL = [
  { h: 1, q: 'Hur vill jag att det börjar?', f: 'När blev det senast precis så?', o: [['Utan förvarning', '@a vill bli överrumplad.'], ['Med en lång uppladdning', '@a vill ha en hel dag av antydningar först.'], ['Med prat och skratt', '@a vill landa hos dig först.']] },
  { h: 1, q: 'Vem ska ta första steget?', f: 'Hur märks det bäst att den andra vill?', o: [['Du', '@a vill att du tar initiativet oftare.'], ['Jag', '@a tycker om att vara den som börjar.'], ['Den som vågar', '@a vill inte veta vem det blir.']] },
  { h: 1, q: 'När på dygnet är jag bäst?', f: 'Vad skulle krävas för att ta vara på det?', o: [['Morgonen', '@a vill bli väckt.'], ['Mitt på dagen', '@a vill ha dig när det egentligen inte passar.'], ['Sent på natten', '@a är som mest sugen när resten av världen sover.']] },
  { h: 1, q: 'Vad får mig att känna mig snygg?', f: 'Vad borde sägas oftare?', o: [['Hur du tittar', '@a ser när du tittar, och vill ha mer av det.'], ['Vad du säger', '@a vill höra det högt.'], ['Hur du tar i mig', '@a vill känna det i dina händer.']] },
  { h: 2, q: 'Gillar jag att höra dig?', f: 'Vilka ord eller ljud är bäst?', o: [['Ja, högt', '@a vill höra dig, högt.', 'ord'], ['Ja, viskningar', '@a vill höra dig viska nära örat.', 'berom'], ['Helst bara andetagen', '@a lyssnar på hur du andas.', 'tyst']] },
  { h: 2, q: 'Lampan tänd eller släckt?', f: 'Vad är det som gör skillnaden?', o: [['Tänd', '@a vill se allt.', 'spegel'], ['Dämpad', '@a vill se precis lagom.'], ['Helt mörkt', '@a vill känna i stället för att se.', 'bindel']] },
  { h: 2, q: 'Hur vill jag bli kysst när det blir hett?', f: 'Visa gärna i luften.', o: [['Mjukt och länge', '@a vill ha långsamma kyssar.'], ['Hårt', '@a vill bli kysst som om det är bråttom.', 'klader'], ['Överallt utom på munnen', '@a vill att du letar.']] },
  { h: 2, q: 'Vad har jag längtat efter på sistone?', f: 'Hur länge har det legat och väntat?', o: [['Mer tid', '@a vill inte skynda.', 'olja'], ['Mer bus', '@a vill leka mer.', 'jakt'], ['Mer hetta', '@a vill att det ska kännas farligt igen.', 'framling']] },
  { h: 2, q: 'Vill jag veta vad som ska hända?', f: 'Var går gränsen för en överraskning?', o: [['Ja, berätta allt', '@a vill höra planen först.', 'ord'], ['Lite grann', '@a vill ha en ledtråd.'], ['Nej, överraska mig', '@a vill inte veta något alls.', 'bindel']] },
  { h: 3, q: 'Styra eller bli styrd?', f: 'Hur vill du att det märks vem som bestämmer?', o: [['Styra', '@a vill bestämma.', 'order'], ['Bli styrd', '@a vill slippa bestämma.', 'order'], ['Turas om', '@a vill ha båda delarna.', 'ombytt']] },
  { h: 3, q: 'Hur hårt får det bli?', f: 'Vilket ord betyder ”lite mindre”?', o: [['Bara mjukt', '@a vill ha det varsamt.'], ['Lite fast', '@a vill känna att du håller i.', 'grepp'], ['Hårdare än du tror', '@a tål och vill ha mer än du brukar ge.', 'smisk']] },
  { h: 3, q: 'Gillar jag att bli tittad på?', f: 'Vad ska den andra titta på?', o: [['Ja', '@a vill att du tittar.', 'titta'], ['Ja, om jag inte ser dig', '@a vill bli tittad på med ögonen förbundna.', 'bindel'], ['Hellre tvärtom', '@a vill vara den som tittar.', 'titta']] },
  { h: 3, q: 'Hur ställer jag mig till att bli bunden?', f: 'Vad behövs för att det ska kännas tryggt?', o: [['Gärna', '@a vill prova, eller göra det igen.', 'bunden'], ['Hellre binda dig', '@a vill hålla i knuten.', 'bunden'], ['Bara dina händer runt mina', '@a vill bli hållen, inte bunden.', 'grepp']] },
  { h: 3, q: 'Vad gör du som jag vill ha mer av?', f: 'Hur ofta är lagom?', o: [['Munnen', '@a vill ha mer av din mun.', 'mun'], ['Händerna', '@a vill ha mer av dina händer.', 'olja'], ['Tålamodet', '@a vill att du drar ut på det.', 'vanta']] },
  { h: 3, q: 'Hur ska du veta att jag vill sakta ner?', f: 'Och hur märks det att allt är precis rätt?', o: [['Jag säger det', '@a säger ”långsammare”.'], ['Jag lägger handen på din', '@a visar med handen.'], ['Fråga mig', '@a vill att du frågar ”är det bra så?”.']] },
  { h: 3, q: 'Nära, men inte än. Hur gillar jag det?', f: 'Hur många gånger är roligt?', o: [['Älskar det', '@a vill hållas kvar på gränsen.', 'vanta'], ['En gång räcker', '@a vill ha lite, inte mycket.'], ['Låt mig komma', '@a vill inte vänta.']] },
  { h: 3, q: 'Leksaker?', f: 'Vilken sort lockar mest?', o: [['Ja, på mig', '@a vill att du använder en leksak på @a.', 'leksak'], ['Ja, på dig', '@a vill använda en leksak på dig.', 'leksak'], ['Hellre utan', '@a vill bara ha dig.']] },
  { h: 3, q: 'Vad är jag nyfiken på att prova?', f: 'Vad skulle få det att kännas bra?', o: [['Något med makt', '@a är nyfiken på att ge eller ta kontroll.', 'agd'], ['Något nytt för kroppen', '@a är nyfiken på ställen ni sällan rör.', 'bakvag'], ['Något i fantasin', '@a är nyfiken på att låtsas.', 'fantasi']] },
  { h: 3, q: 'Hur vill jag ha det direkt efteråt?', f: 'Vad brukar saknas?', o: [['Håll om mig', '@a vill ligga kvar nära.'], ['Mer', '@a är inte klar efter en gång.', 'mycket'], ['En stund för mig själv', '@a behöver landa först.']] }];

// ”Är du öppen för …?” [nivå, fråga, ämne]. Ett nej tar bort ämnet för kvällen, två ja väcker det.
export const OPPEN = [
  [1, 'sex framför en spegel', 'spegel'], [1, 'sex i duschen', 'dusch'], [1, 'en snabbis med kläderna på', 'klader'], [1, 'rollspel', 'roller'], [1, 'dirty talk', 'ord'], [1, 'ögonbindel', 'bindel'],
  [2, 'is mot huden', 'is'], [2, 'att den ena bestämmer allt i en kvart', 'order'], [2, 'att få ett sugmärke', 'marken'], [2, 'att bli kallad något särskilt', 'agd'], [2, 'att gnida er mot varandra utan att gå hela vägen', 'utanpa'], [2, 'oralsex åt varandra samtidigt', 'mun'], [2, 'leksaker', 'leksak'], [2, 'lätt smisk', 'smisk'],
  [3, 'att få händerna bundna', 'bunden'], [3, 'att bli bunden vid sängen', 'utstrackt'], [3, 'att hållas kvar på gränsen länge', 'vanta'], [3, 'att fortsätta efter att du har kommit', 'mycket'], [3, 'att röra dig själv medan den andra tittar', 'titta'], [3, 'att fantisera om en tredje person', 'fantasi'], [3, 'att någon sitter på den andras ansikte', 'tron'], [3, 'ett finger där bak', 'bakvag'], [3, 'en tunga där bak', 'kyssen'], [3, 'en butt plug', 'smycke']];

export const GOR = [null, [
  { x: '@a, titta på @bs mun, sedan halsen, sedan långsamt hela vägen ner. @b får inte titta bort.', t: 45 },
  { x: '@a, säg @bs namn tre gånger, närmare örat för varje gång. Den sista ska bara vara luft mot huden.' },
  { x: '@a, viska i @bs öra: ”Så fort den här rundan är över tänker jag …” Säg inget mer.' },
  { x: '@a, dra tummen precis framför @bs läppar utan att nudda. Säg: ”Den där är min senare.”' },
  { x: 'Sätt er så nära ni kan utan att nudda. Titta rakt in i varandras ögon och andas i samma takt.', t: 75 },
  { x: '@a, skicka ”Ta av dig något under tröjan” till @bs mobil. @b läser det tyst — och lyder nu eller senare.' },
  { x: '@a, syna @b från hår till fot. Säg en enda sak du vill göra ikväll.', t: 45 }], [
  { x: 'Läpparna en millimeter från varandra. Den som ger vika först gör det nästa kort kräver.', t: 60, dold: 1 },
  { x: '@a, låt fingertopparna gå från @bs handled till nacken. Dra ut på varenda sekund.', t: 60 },
  { x: '@a, kyss @bs hals på tre ställen. Pausa så länge före det tredje att @b lutar sig efter dig.' },
  { x: '@a, knäpp upp allt på @b. Ta inte av något. Titta bara på det du inte får röra än.' },
  { x: '@a, ställ dig tätt bakom @b och andas mot nacken. Händerna håller du bakom din egen rygg.', t: 60 },
  { x: '@a, sätt dig i @bs knä. Eller dra ner @b i ditt. Tryck er intill och rör er knappt.', t: 90 },
  { x: '@a, bit i @bs underläpp och dra dig undan precis när @b svarar.' },
  { x: 'Höfterna pressade mot varandra. Rör er inte. Den som börjar först förlorar.', t: 90 }], [
  { x: '@a, ta av @b ett plagg. Kyss varenda centimeter hud som kommer fram.', t: 75 },
  { x: '@a, kyss dig från @bs öra ner till höften. Vänd precis där det bränner till.', t: 90 },
  { x: '@b tar @as hand och lägger den på sitt kön, utanpå kläderna. @a håller trycket stilla.', t: 60 },
  { x: '@a, låt händerna gå under kläderna och lägg dem på @bs @genitalB. Rör långsamt.', t: 90 },
  { x: 'Klä av varandra till underkläderna. Den som skyndar sig tar på ett plagg igen.' },
  { x: '@a drar fingertopparna längs insidan av @bs lår och stannar med handen på @bs @genitalB, utanpå underkläderna. Rör inte mer.', t: 90, dold: 1 },
  { x: 'Kyss varandra som om ni inte får röra varandra på en vecka efteråt.', t: 120 },
  { x: '@a, lägg hela din tyngd över @b och håll er helt stilla. Den som vrider sig först har förlorat.', t: 90, dold: 1 },
  { x: '@a rör bröst, hals och @bs @genitalB tills @b drar efter andan. Stanna där och fortsätt samma rörelse.', t: 90 }], [
  { x: '@b, ta @as hand och lägg den på @bs @genitalB. Visa takten med din hand ovanpå. Släpp när @a har den. Säg ”för fort” eller ”hårdare” om det behövs.', t: 120 },
  { max: 4, x: '@a, dra ner @bs underkläder precis så att könet är bart. Gå inte in.' },
  { x: '@a, kyss allt mellan @bs navel och insidan av knäna. Hoppa över mitten ända tills tiden tar slut.', t: 150, dold: 1 },
  { max: 4, x: 'Dra ner underkläderna. Gnid kön mot kön. Gå inte in.', t: 150 },
  { x: '@a, hitta takten med fingrarna på @bs @genitalB som får @b att tappa andan. Byt tempo varje gång @b tror sig veta vad som kommer.', t: 150, dold: 1 },
  { x: 'Ni rör varandras kön med händerna samtidigt. Den som tittar bort först tar bort händerna i tio sekunder.', t: 150 },
  { x: '@a kysser från @bs hals ner till @bs @genitalB och ger @b oralsex där, tills @b drar i håret.', t: 180 },
  { x: '@b ligger på mage. @a kysser från nacken ner över ryggen. Vid höfterna vänder @b sig, och @a ger @b oralsex tills @b inte ligger still.', t: 180, dold: 1 },
  { x: '@a viskar: ”Nu ger jag dig oralsex.” Räkna tyst till fem. Gör det: munnen på @bs @genitalB.', t: 120 }], [
  { x: '@a, munnen på @bs @genitalB. Inga händer där. @b håller i håret och styr hur djupt och fort.', t: 240 },
  { x: '@a ger @b oralsex. Sluta tvärt efter en minut, bit lätt i låret, och börja om.', t: 180, dold: 1 },
  { x: '@b, händerna under kudden. @a ger @b oralsex eller fingrar @bs @genitalB. @b får inte röra tillbaka.', t: 210, dold: 1 },
  { x: 'Lägg er så ni ger varandra oralsex samtidigt. Den som tar bort munnen först fortsätter ensam på den andras kön.', t: 240 },
  { x: '@a sätter sig överst. Går det in, rid @b. Annars rör @bs @genitalB med handen. @b styr ingenting.', mf: '@hon rider @han. Han ligger still. Hon bestämmer tempo och hur djupt han är inne.', t: 240 },
  { x: '@a rör @bs @genitalB med hand eller mun tills @b är på väg att komma. Ta bort all beröring. Vänta. Gör om.', t: 270 },
  { x: '@a låser @bs händer över huvudet, ger @b oralsex långsamt och fingrar @bs @genitalB. Ingen brådska.', t: 210, dold: 1 },
  { x: '@b på knä och ger @a oralsex. @a håller bakom huvudet och styr hur djupt och fort.', t: 240 },
  { x: '@a håller @b nere mot madrassen och viskar: ”Ligg still.” @a rör @bs @genitalB eller ger @b oralsex. Sluta inte förrän @b rör på sig.', t: 240 },
  { x: '@b, händerna mot väggen. @a bakom, munnen i nacken, handen på @bs @genitalB och rör.', mf: '@hon, händerna mot väggen. @han bakom, inne i henne, och stöter långsamt. En hand om höften.', t: 240 }], [
  { x: 'Den som är inne stöter så långsamt att den andra ber om mer. Nästan ut, vänta en sekund, in igen. Ännu långsammare.', mf: '@han är inne i @hon och stöter så långsamt att hon ber om mer. Nästan ut, vänta en sekund, in igen. Ännu långsammare.', t: 300, dold: 1 },
  { x: '@a sätter sig överst. Går det in, rid. Annars ge @b oralsex. Halvvägs byter ni, utan paus.', mf: '@hon sätter sig på @han och rider. Halvvägs rullar de runt så @han är överst, kvar inne i henne.', t: 360 },
  { x: '@a är så djupt inne i @b det går. Helt stilla. Den som rör höfterna först hamnar underst och tar emot stötarna.', mf: '@han är så djupt inne i @hon det går. Helt stilla. Den som rör höfterna först hamnar underst och tar emot stötarna.', t: 300, dold: 1 },
  { x: '@b på mage, kudde under höften. Är @a inne i @b, stöt långsamt med munnen mot örat. Annars rör @a @bs @genitalB med handen.', mf: '@hon på mage, kudde under höften. @han är inne i henne och stöter långsamt, munnen mot örat.', t: 360 },
  { x: '@b ger @a oralsex, eller fingrar @as @genitalA, tills @a inte kan säga en hel mening.', t: 360, dold: 1 },
  { x: '@a och @b på sidan, tätt. @a rör @bs @genitalB, den andra handen om höften.', mf: '@hon på sidan. @han tätt bakom, inne i henne. En hand om höften, den andra på @hennes fitta.', t: 360 },
  { x: '@a är inne i @b och stöter stadigt, utan paus. @b får inte tystna, inte blunda och inte dra sig undan.', mf: '@han är inne i @hon och stöter stadigt, utan paus. Hon får inte tystna, inte blunda och inte dra sig undan.', t: 420, dold: 1 },
  { x: '@a är inne i @b. @b räknar högt, ett tal per stöt. @a följer takten. @b får räkna fortare eller långsammare.', mf: '@han är inne i @hon. Hon räknar högt, ett tal per stöt. Han följer takten. Hon får räkna fortare eller långsammare.', t: 300 },
  { x: '@b på rygg. @a mellan benen, en hand på magen, munnen på @bs @genitalB.', mf: '@han står bakom @hon, inne i henne. Han drar sig nästan ut och stöter in igen, långsamt. En hand i nacken, den andra om höften.', t: 360, dold: 1 },
  { x: '@a rör @bs @genitalB med hand eller mun tills @b är på väg att komma. Stanna. En gång till. Tredje gången slutar @a inte förrän @b har kommit.', t: 420 }]];

export const DUELL = [
  { h: 1, x: 'Blick mot blick, knän mot knän. Den som tittar bort först förlorar.' },
  { h: 1, x: 'Näsa mot näsa, en centimeter ifrån. Den som lutar sig fram eller viker bort förlorar.' },
  { h: 2, x: 'Läppar pressade mot läppar, helt stilla. Den som öppnar munnen eller kysser först förlorar.' },
  { h: 2, x: 'Andas varmt och bit lätt i varandras örsnibb, en i taget. Den som drar sig undan förlorar.' },
  { h: 3, x: 'Kyss och sug på varandras halsar samtidigt. Den som låter först förlorar.' },
  { h: 3, x: 'En minut var att reta den andra under kläderna. Den som ber om mer förlorar.' },
  { h: 4, x: 'Händerna på varandras kön samtidigt, och rör. Den som blundar eller tar bort handen först förlorar.' },
  { h: 5, x: 'Händerna på varandras kön samtidigt, och rör. Den som först drar efter andan förlorar.' }];

// till = nivån där förbudet släpps. vem: a = den andra får det av a, bada = båda.
export const FORBUD = [
  { h: 1, till: 3, x: 'Inga kyssar på munnen — allt annat är tillåtet' },
  { h: 1, till: 3, x: 'Inga händer i knät eller ovanför knäna på varandra utan order' },
  { h: 2, till: 4, x: 'Inga händer under kläderna, om inte ett kort säger det' },
  { h: 2, till: 4, x: '@b får inte ta av sig något själv' },
  { h: 3, till: 5, x: '@b måste fråga ”får jag?” före varje beröring' },
  { h: 3, till: 5, x: 'Ingen får röra @egenA eller @egenB. Bara den andre får göra det.' },
  { h: 4, till: 6, x: '@b får inte komma utan att @a säger ja högt' },
  { h: 5, till: 7, x: 'Ingen får komma före finalen' }];

// Repliker som den som bestämmer läser upp ordagrant.
export const MAKT = { 4: [
  'Stå framför mig. Ett plagg i taget, tills bara underkläderna är kvar. Titta inte ner.', 'Lägg dig på rygg. Rör dig inte medan jag bestämmer var munnen hamnar.', 'Kyss min mage. Lägre. Stanna med munnen precis mot könet.', 'Händerna bakom ryggen. Nu rör jag ditt kön.', 'Sätt dig i mitt knä. Rör höfterna tills jag säger stopp.'], 5: [
  'Ner på knä. Titta upp på mig. Ge mig oralsex.', 'Rör vid dig själv medan jag sitter kvar och tittar.', 'Ligg helt still. Jag rör ditt kön, eller går in i dig.', 'Upp på alla fyra. Rör dig inte förrän jag är inne i dig och stöter.', 'Lägg dig på rygg och håll isär knäna. Släpp dem inte.'], 6: [
  'Du ligger på rygg, benen isär. Jag går in i dig och bestämmer takten, hur djupt, och när jag drar mig ur.', 'Fortsätt stöta, eller fortsätt med munnen på könet. Frys helt varje gång jag säger ”vänta”.', 'Vänd dig om, upp på knä. Håll i sängkanten. Jag går in bakifrån. Titta inte bakåt.', 'Håll fast mina händer. Gå in i mig och stöt hårdare.', 'Lägg benen runt mig. Jag är inne i dig. Släpp inte förrän jag säger till.'] };

// Det händer direkt när någon förlorar. @a är den som förlorade.
export const FORLUST = [
  { h: 1, x: '@a, sätt dig på knä framför @b och titta upp.', t: 20 }, { h: 1, x: '@a, viska i @bs öra: ”Du får mig när du vill.”' }, { h: 1, x: '@a, håll händerna bakom ryggen medan @b andas mot din hals.', t: 25 },
  { h: 2, x: '@a, kyss @bs hals.', t: 30 }, { h: 2, x: '@a, ta av dig tröjan.' }, { h: 2, x: '@a, massera @bs axlar och nacke.', t: 60 }, { h: 2, x: '@a, stå still medan @b kysser dig var som helst ovanför midjan.', t: 40 },
  { h: 3, x: '@a, ta av dig ett plagg. @b pekar på vilket.' }, { h: 3, x: '@a, kyss @bs mage och höftben.', t: 45 }, { h: 3, x: '@a, lägg dig ner. @b rör dig överallt, du rör inte tillbaka.', t: 60 }, { h: 3, x: '@a, lägg dig över @bs knä. Tre smällar.' },
  { h: 4, x: '@a, använd munnen på insidan av @bs lår och höfter. Ingen brådska.', t: 75 }, { h: 4, x: '@a, handen på @bs @genitalB och rör. @b säger bara ”hårdare” eller ”långsammare”.', t: 90 }, { h: 5, x: '@a, händerna över huvudet. @b särar på benen och går in i @a med fingrar eller kön, utan att fråga.', mf: '@han, händerna över huvudet. @hon särar på benen och @han går in i henne med fingrar eller kön, utan att fråga.', t: 90 },
  { h: 5, x: '@a, ner på knä. Ge @b oralsex tills tiden tar slut.', t: 120 }, { h: 5, x: '@a, upp på alla fyra. @b går in bakifrån och stöter tills tiden tar slut.', mf: '@hon, upp på alla fyra. @han går in bakifrån och stöter tills tiden tar slut.', t: 120 }, { h: 5, x: '@b ligger still. @a ger @b oralsex eller rider @b. @b säger bara ”fortare” eller ”långsammare”.', t: 150 },
  { h: 6, x: '@a, överst. @b låser dina höfter och driver takten.', t: 180 }, { h: 6, x: '@a på mage. @b är inne bakifrån och stöter långsamt. Går det inte in, rör @b @as @genitalA med handen.', mf: '@hon på mage. @han är inne bakifrån och stöter långsamt. Går det inte in, rör han hennes kön med handen.', t: 180 }];

export const FINAL = [null,
  { x: 'Säg det sista ni inte har sagt. Lägg sedan bort mobilen och bestäm själva vad natten blir.' },
  { x: 'Allt nästan är slut nu. Ge varandra kyssen ni har väntat på.', t: 180, dold: 1 },
  { x: 'Händer, läppar, hud. Ingen tid, inga regler, bara så långt ni båda vill.', t: 300, dold: 1 },
  { x: 'Inget mer nästan. Ta varandra dit ni har varit på väg hela kvällen, med händer och mun.', t: 420, dold: 1 },
  { x: 'Först den ena, sedan den andra. Ingen slutar förrän båda har fått allt.', mf: '@han är inne i @hon och stöter tills hon kommer. Sedan rider hon honom tills han kommer.', t: 180, dold: 1 },
  { x: 'Släpp allt ni har hållit tillbaka. Lägg bort mobilen. Den säger inte till den här gången.', mf: '@hon rider @han, eller ligger under honom med honom inne. Sluta inte förrän båda har kommit.', t: 180, dold: 1 }];

export const EFTERAT = [
  'Ligg kvar. Andas tills ni är i samma takt.',
  'Vatten. Den som orkar resa sig får en kyss.',
  'Var är du ömmast? Låt den andra kyssa just där.',
  'Vad gör vi om i morgon bitti?'];

// Skuldebrev: ska betalas inom en månad. @a är skyldig @b.
export const BREV = [
  { h: 1, x: '@a väcker @b en halvtimme före klockan en vanlig vardag. Med munnen, innan någon hinner säga god morgon.' },
  { h: 1, x: 'En timme, varm olja, låst dörr. @a masserar hela @b och får inte gå över till något annat förrän @b vänder sig om.' },
  { h: 1, x: '@a skriver till @b mitt på dagen: ”Klockan nio. Du behöver inte göra någonting.” Klockan nio handlar allt om @b i en hel timme.' },
  { h: 1, x: 'Middag ute. @a har inget under kläderna och viskar det i @bs öra efter förrätten. Efterrätten äter ni hemma.' },
  { h: 1, x: 'Middag med andra. @a lägger handen på @bs lår under bordet och låter den ligga genom hela huvudrätten. @b rör inte en min.' },
  { h: 1, x: 'Ert hemliga ord är ”regn”. @a säger det mitt i ett sällskap. Då reser ni er, tackar för er och går hem.' },
  { h: 1, x: 'Bio eller konsert. @a lägger handen högt upp på @bs lår i mörkret och viskar: ”Du får inte flytta dig.” Resten händer direkt när dörren stängs.' },
  { h: 2, x: 'Hotell, en natt. @a är där först, släcker allt utom en lampa och väntar på sängen i bara en skjorta.' },
  { h: 2, x: 'Främlingar i en bar. @a sitter där redan. @b kommer fram och presenterar sig med ett annat namn. Ni går hem tillsammans.' },
  { h: 2, x: '@a kliver in i duschen efter @b en morgon när ni egentligen inte hinner, och går ner på knä.' },
  { h: 3, x: '@a möter @b innanför dörren en kväll med en ögonbindel i handen. @b ser ingenting mer förrän det är över.' },
  { h: 3, x: '@a köper en leksak, slår in den och lägger den på @bs kudde. Den används samma kväll, på @b.' },
  { h: 3, x: 'Fyra sidenband ligger framme på sängen när @b kommer hem. De är till för @as handleder och vrister.' },
  { h: 1, x: 'En söndag utan planer. Ni stannar i sängen till klockan två, och @a hämtar allt ni behöver.' },
  { h: 1, x: '@a lagar middag i bara ett förkläde. @b sitter kvar vid bordet och får inte hjälpa till.' },
  { h: 1, x: '@a gömmer en lapp i @bs ficka på morgonen: ”I kväll bestämmer jag.” Det gör @a sedan, från dörren och framåt.' },
  { h: 2, x: '@a bokar en kväll i kalendern och kallar den ”möte”. @b får bara veta vad man ska ha på sig.' },
  { h: 2, x: '@a hämtar @b en vanlig vardag och kör en omväg hem. Ingen av er får röra den andra förrän dörren är låst.' },
  { h: 2, x: 'En kväll i totalt mörker. Inga lampor, inga telefoner. @a hittar fram till @b med händerna.' },
  { h: 3, x: '@a läser en het novell högt i sängen. När @b lägger handen på boken är det slut på läsandet.' },
  { h: 3, x: '@b väljer vad @a ska ha på sig en kväll hemma. Det får vara väldigt lite.' },
  { h: 4, x: '@a håller @b på gränsen en hel kväll, från soffan till sängen. Först efter midnatt får @b komma.' },
  { h: 4, x: 'Madrass på vardagsrumsgolvet, levande ljus, telefonerna i ett annat rum. @a gör allt, två gånger.' },
  { h: 5, x: 'En kväll på knä. @a tar emot @b så, stannar så, och reser sig först när @b är helt nöjd.' },
  { h: 5, x: '@a har butt pluggen i sig under en hel middag. Bara @b vet. Resten händer så fort ni har stängt dörren.' }];

// Tips som dyker upp av sig själva i Testa något nytt. Lugna används när någon är bunden eller behöver ta det försiktigt.
export const TIPS = {
  rorliga: ['Lägg en kudde under höften.', 'Lägg er på sidan, tätt ihop.', 'Sätt er upp, ansikte mot ansikte.', 'Flytta er till sängkanten.', 'Den som är under hamnar överst.', 'Upp på knä, båda två.', 'Ställ er upp, med en rygg mot väggen.', 'Vänd er åt samma håll, tätt bakom varandra.', 'Dra upp knäna och kom närmare.', 'Byt ände på sängen.', 'Den som ligger ner lyfter höften.', 'Ner på golvet en stund.'],
  lugna: ['Sakta ner till hälften.', 'Möt blicken och håll kvar den.', 'Andas ut långsamt, samtidigt.', 'Stanna helt stilla i tio sekunder.', 'Säg ”mer” eller ”lagom”.', 'Kyss det ställe som är närmast.', 'Lägg en fri hand på den andras hjärta.', 'Lite långsammare än ni vill.'] };

// Pauser. typ avgör när de passar: frack kommer bara direkt efter att den andra gjort något, och då säger @a det till den.
// drick och rum kräver att någon reser sig, se kräver ögon. De hoppas över när någon är bunden eller har ögonbindel.
export const PAUSER = [
  { typ: 'drick', h: 4, x: 'Hämta något att dricka. Den som går gör det utan att klä på sig.', t: 60 },
  { typ: 'drick', h: 1, x: 'Drick ur samma glas. @a håller i det åt @b.', t: 60 },
  { typ: 'drick', h: 1, x: 'En klunk kallt vatten, @a. Kyss sedan @bs hals medan läpparna är kalla.', t: 60 },
  { typ: 'drick', h: 2, x: 'Hämta en isbit. Skicka den mellan er med en kyss tills den är borta.', t: 75 },
  { typ: 'retas', h: 1, x: 'Ingen får röra den andra förrän jag säger till.', t: 40 },
  { typ: 'retas', h: 2, x: 'Ligg bredvid varandra. Nära. Händerna för er själva.', t: 40 },
  { typ: 'retas', h: 2, x: 'Läpparna nästan ihop. Ingen kyss förrän jag säger till.', t: 30 },
  { typ: 'retas', h: 1, x: 'Rör inte varandra. Den som gör det först får hämta vatten.', t: 45 },
  { typ: 'se', h: 1, x: '@a, luta dig tillbaka och titta på @b. Ta god tid på dig.', t: 30 },
  { typ: 'se', h: 3, x: '@b, sträck på dig. Långsamt. Du vet att @a tittar.', t: 25 },
  { typ: 'se', h: 2, x: '@a, peka på det du inte kan sluta titta på.', t: 20 },
  { typ: 'kann', h: 3, x: 'Ligg stilla. Känn varandras hjärtslag tills de har lugnat sig.', t: 40 },
  { typ: 'kann', h: 2, x: '@a, blås svalt längs @bs nacke och rygg.', t: 25 },
  { typ: 'rum', h: 1, x: 'Byt låt. @b väljer.', t: 40 },
  { typ: 'rum', h: 1, x: 'Släck en lampa till.', t: 25 },
  { typ: 'rum', h: 3, x: 'Öppna fönstret på glänt. Kryp ihop när det blir kallt.', t: 50 },
  { typ: 'frack', h: 3, x: '@a, säg till @b: ”Jag är inte klar med dig.”', t: 20 },
  { typ: 'frack', h: 3, x: '@a, säg till @b: ”Gör om det där sen.”', t: 20 },
  { typ: 'frack', h: 4, x: '@a, säg till @b: ”Det där borde du ha betalt för.”', t: 20 },
  { typ: 'frack', h: 3, x: '@a, säg till @b: ”Vem lärde dig det?”', t: 20 },
  { typ: 'frack', h: 4, x: '@a, säg till @b: ”Akta dig. Jag kan vänja mig vid det där.”', t: 20 },
  { typ: 'frack', h: 3, x: '@a, säg till @b: ”Du visste precis vad du gjorde.”', t: 20 }];

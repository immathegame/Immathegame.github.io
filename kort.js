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
export const LOCKELSE = [
  { id: 'berom', h: 2, slut: '@a, ta @b hela vägen dit och säg ”så jävla vacker när du kommer” när det händer.', namn: 'Beröm', kort: [
    { x: '@a, lägg handen på @bs kind, hals och höft. Säg ”fin”, ”finare”, ”min”. Ett ord för varje ställe.' },
    { x: '@a, stryk från @bs axlar till höfterna, om och om igen. Viska ”så skön, så våt” varje gång du når höften.', t: 120 },
    { x: '@a, låt handen gå in mellan @bs ben och stanna där. Säg ”precis så, låt mig känna hur blöt du blir” varje gång @b drar efter andan.', t: 240, dold: 1 }] },
  { id: 'ord', h: 2, slut: '”Snabbare.” ”Djupare.” ”Sluta inte. Spruta i mig.” Säg dem högt, om och om igen, tills ingen av er håller ihop.', namn: 'Råa ord', kort: [
    { x: '@a, viska i @bs öra: ”Jag har tänkt på hur du smakar hela dagen.” @b viskar tillbaka: ”Visa mig. Slicka mig.”' },
    { x: '@a, viska: ”Först halsen. Sedan magen. Sedan stannar jag inte förrän du skakar.” Kyss @b på varje ställe du nämner.', t: 90 },
    { x: '@a rör @b mellan benen. @b säger ”mer, hårdare, fingra mig” varje gång det ska gå snabbare. Tyst betyder långsammare. @a styr hur länge.', t: 240 }] },
  { id: 'framling', h: 2, slut: 'Främlingarna får fem minuter till innan taxin går. Använd dem. Knulla som om ni aldrig ses igen.', namn: 'Främlingar', kort: [
    { x: 'Ni har aldrig träffats. @a, gå fram till @b, lägg handen på ryggslutet och säg: ”Är den här platsen ledig? För jag tänker inte kunna hålla händerna borta.”' },
    { x: 'Ni är främlingar i en hiss som har stannat. @a, ta ett steg närmare. Prata bara som främlingar. Låt handen glida ner.', t: 120 },
    { x: 'Dörren till hotellrummet stängs. @a, tryck @b mot den och börja knulla innan ni hinner till sängen. Inga namn.', t: 360, dold: 1 }] },
  { id: 'klader', h: 2, slut: 'Dra på er något igen. Gör det en gång till, som om ni redan var sena.', namn: 'Kläderna på', kort: [
    { x: '@a, ta tag i @bs kläder och dra @b nära. Knäpp upp en enda sak. Knäpp igen den.' },
    { x: 'Tryck er mot varandra med alla kläder på. Inget får knäppas upp, hur gärna ni än vill.', t: 120 },
    { x: 'En snabbis med kläderna på. Knäpp bara upp det ni måste, och ha sex som om ni ska vara ute genom dörren om fem minuter.', t: 300 }] },
  { id: 'olja', h: 2, slut: 'Allt är halt, varmt och ert. @a, avsluta det händerna började.', namn: 'Varma händer', kort: [
    { x: '@a, visa med ett finger i @bs handflata hur du tänker röra resten.' },
    { x: '@a, värm händerna och massera @bs rygg och ländrygg. Gå lägre för varje varv ner mot skinkorna.', t: 180 },
    { x: '@a masserar @b från axlarna över ryggen, rumpan och insidan av låren. Avsluta med händer och mun mellan benen.', t: 420, dold: 1 }] },
  { id: 'uppassad', h: 2, slut: '@b ligger tillbakalutad. @a använder munnen och slutar inte förrän @b är helt färdig och skakar. Slicka upp det som kommer.', namn: 'Uppassning', kort: [
    { x: '@b, luta dig tillbaka och peka. @a kysser precis där du pekar, tre gånger. Sista gången längre och med tungan.' },
    { x: '@a, massera @bs fötter, sedan vaderna, sedan låren. @b ligger tillbakalutad och gör ingenting. Sprid benen när du kommer dit och låt @a fortsätta.' },
    { x: 'Nu handlar allt om @b. @a, din enda uppgift är att det ska bli för mycket. Använd munnen tills @b ber dig stanna – och fortsätt ändå en stund till.', t: 420, dold: 1 }] },
  { id: 'order', h: 2, slut: '@a säger: ”Kom nu.” @b lyder.', namn: 'Order', kort: [
    { x: '@a, säg lugnt till @b: ”Res dig. Kom hit. Händerna på ryggen.” När det är gjort säger du: ”Bra.”' },
    { x: '@a säger: ”Stå still.” Gå ett varv runt @b. @b får inte följa med blicken.' },
    { x: '@a säger: ”Knä.” Sedan: ”Närmare.” Sedan: ”Öppna munnen.” @b gör en sak i taget.' },
    { x: '@a säger: ”Lägg dig. Sära på benen. Titta på mig.” @b lyder, och @a tar för sig.', t: 480, dold: 1 }] },
  { id: 'bindel', h: 2, slut: 'Bind för ögonen en gång till. @b får inte veta att det här är slutet.', namn: 'Ögonbindel', kort: [
    { x: '@b, blunda. @a, håll munnen en centimeter från @bs hals, axel och mage. Nudda inte.', t: 60 },
    { x: '@a, bind för @bs ögon. Rör vid @b på fem ställen: läppar, hals, mage, höft och insidan av låret. Pausa tio sekunder mellan varje.', t: 150 },
    { x: '@bs ögon är förbundna. @a växlar mellan varm andedräkt mot halsen, händer över höfterna och läppar mellan låren. Säg aldrig vad som kommer härnäst.', t: 420, dold: 1 },
    { x: 'Ögonbindeln på. @a, få @b att gissa om nästa beröring är hand, läppar eller tänder. Gissar @b fel blir det en smäll på rumpan.', t: 480, dold: 1 }] },
  { id: 'spegel', h: 2, slut: 'Tillbaka till spegeln. Se er själva hela vägen till slutet.', namn: 'Spegeln', kort: [
    { x: 'Ställ er framför en spegel. @a, stå bakom @b, håll om höfterna och möt blicken i glaset.' },
    { x: '@a, klä långsamt av @b framför spegeln. Ingen av er får titta bort.', t: 180 },
    { x: '@b lutar händerna mot spegeln. @a står bakom och tar för sig. Ingen av er får blunda.', t: 360, dold: 1 }] },
  { id: 'roller', h: 2, slut: 'Tillbaka i rollerna. Den som hade övertaget förlorar det nu.', namn: 'Roller', kort: [
    { x: '@a är vakten. @b är tjuven som just blev påkommen. Ställ @b mot väggen och leta igenom varje ficka.' },
    { x: 'Vakten har fångat tjuven. @a, håll fast @bs händer mot väggen och kyss halsen tills @b säger: ”Jag erkänner.”', t: 180 },
    { x: 'Tjuven betalar. @b, ner på knä framför vakten. @a släpper dig när skulden är betald.', t: 420, dold: 1 }] },
  { id: 'is', h: 3, slut: 'En sista isbit. Sedan bara hetta.', namn: 'Is och hetta', kort: [
    { x: '@a, andas varmt mot @bs nacke. Blås sedan svalt på samma ställe. Gör om det tre gånger.' },
    { x: 'Hämta is. @a, låt den smälta längs @bs nyckelben och följ dropparna med munnen.', t: 120 },
    { x: 'Turas om med kyla och varm mun. Varje gång den ena ryser får den andra gå lite längre.', t: 300 }] },
  { id: 'marken', h: 3, slut: '@a, lämna kvällens sista märke i precis det ögonblick @b släpper taget.', namn: 'Märken', kort: [
    { x: '@a, kyss insidan av @bs lår så lätt du kan. Här kommer märket att hamna.' },
    { x: '@a, använd tänderna försiktigt längs @bs axel. @b, säg ”mer” tills det är precis lagom.', t: 90 },
    { x: '@a, sug fast ett märke högt upp på insidan av @bs lår. Fortsätt sedan uppåt.', t: 300 }] },
  { id: 'tyst', h: 2, slut: 'Ni har varit tysta länge nog. Låt hela huset veta.', namn: 'Tysta', kort: [
    { x: '@a, kyss @bs hals. @b får inte ge ifrån sig ett ljud.', t: 45 },
    { x: 'Någon kan höra er. @a gör sitt bästa för att @b ska låta. @b gör allt för att låta bli.', t: 150 },
    { x: 'Allt är tillåtet, utom ljud. Den som låter först får vänta medan den andra får sin vilja fram.', t: 300 }] },
  { id: 'dusch', h: 3, slut: 'Under vattnet, mot kaklet. Tills varmvattnet tar slut.', namn: 'Under vattnet', kort: [
    { x: '@a, blöt fingrarna och låt en droppe rinna från @bs hals och neråt. Stoppa den i sista stund med läpparna.' },
    { x: 'Gå till duschen. Tvätta varandra väldigt långsamt. Det här räknas inte som något annat. Ännu.', t: 300 },
    { x: 'Stanna under det varma vattnet tills ingen av er kommer ihåg varför ni gick dit.', t: 480, dold: 1 }] },
  { id: 'vanta', h: 3, slut: '@b har fått vänta. @a, säg ”nu får du” och stanna inte.', namn: 'På gränsen', kort: [
    { x: '@a, rör @b tills andningen ändras. Ta bort handen. Vänta. Titta.' },
    { x: '@a, för @b mot gränsen och stanna. Vänta tills andningen lugnat sig. Gör om det.', t: 240 },
    { x: '@a, för @b nästan ända fram tre gånger och stanna. Den fjärde gången stannar du inte.', t: 480, dold: 1 }] },
  { id: 'be', h: 3, slut: '@b, be en sista gång. @a, svara med hela kroppen.', namn: 'Säg det', kort: [
    { x: '@a, håll handen stilla på insidan av @bs lår. Flytta den uppåt först när @b säger ”snälla”.' },
    { x: '@a, rör @b och stanna efter tio sekunder. Fortsätt när @b säger ”fortsätt”. Gör om det.', t: 180 },
    { x: '@a använder munnen. Säger @b ”långsammare” går det långsammare. Säger @b ”snälla” går det snabbare.', t: 420 },
    { x: '@a stannar strax före slutet varje gång. @b kommer inte vidare förrän det låter som ett riktigt ”snälla”.', t: 480, dold: 1 }] },
  { id: 'bunden', h: 3, slut: 'Lossa knuten. @b har händerna fria nu, och en hel kväll att ge igen för. Eller behåll dem bundna om ni båda vill.', namn: 'Bundna händer', not: 'Använd något mjukt. Stopp gäller alltid.', kort: [
    { x: '@a, håll @bs handleder i ett lätt grepp. Kyss @b så länge du håller kvar. Dra dem ovanför huvudet.' },
    { x: '@a, bind @bs händer med något mjukt. Kyss dig sedan nedåt, och ta god tid på dig. @b kan inte skynda på dig.', t: 180 },
    { x: '@bs händer är bundna. @a @oralB och använder fingrarna där det känns bäst. @b kan inte styra takten.', t: 420, dold: 1 },
    { x: '@b är bunden och kan inte skynda på. @a, dra ut på det tills @b ber om slutet – eller fortsätt lite till.', t: 480, dold: 1 }] },
  { id: 'smisk', h: 3, slut: 'Handen en sista gång. Räkna ner från tio. På noll tar du @b hårdare än vanligt och stannar inte.', namn: 'Smisk', not: 'På rumpan. ”Mjukare” gäller direkt om det behövs.', kort: [
    { x: '@a, lägg handen på @bs rumpa och låt den ligga kvar. Ge en lätt smäll. Låt handen ligga kvar och känn hur det känns.' },
    { x: '@a, fem smällar. Stryk med handen efter varje. @b räknar högt och säger ”hårdare” eller ”mjukare”. Sista smällen får sitta kvar.' },
    { x: '@b över @as knä. Blanda smällar och smekningar tills @b inte vet vilket som är vilket. Låt handen glida in mellan benen mellan smällarna.', t: 240 },
    { x: '@b på alla fyra. @a varvar handen med allt annat. Säger @b ”hårdare” blir det hårdare. Säger @b ”mer” fortsätter du.', t: 480, dold: 1 }] },
  { id: 'titta', h: 3, slut: 'Slut på att titta. Ta det ni har suttit och stirrat på.', namn: 'Betraktad', kort: [
    { x: '@b, låt händerna gå över din egen kropp, utanpå kläderna. @a får bara titta.' },
    { x: '@b, rör vid dig själv så som du gör när du är ensam. @a sitter en bit bort och får bara titta.', t: 150 },
    { x: '@b ligger ner och rör vid sig själv. @a sitter vid sängkanten, tittar och får inte röra förrän tiden är ute.', t: 300, dold: 1 },
    { x: 'Mittemot varandra, isär benen, ingen brådska. Den som först reser sig och går över golvet har förlorat.', t: 480, dold: 1 }] },
  { id: 'grepp', h: 3, slut: 'Håll fast varandra så hårt ni vill. Släpp inte förrän båda skakar.', namn: 'Fast grepp', kort: [
    { x: '@a, dra @b intill dig med ett ryck. Stanna där. Säg ingenting.', t: 45 },
    { x: '@a, pressa @b mot väggen och kyss @b som om du har väntat hela kvällen på just det här.', t: 120 },
    { x: '@a, en hand om @bs handleder, en om höften. Håll fast och ta för dig, hårdare än ni brukar.', t: 360 },
    { x: '@a, nacken, höfterna, handlederna. Håll i @b som om du inte tänker släppa ut @b ur rummet.', t: 480, dold: 1 }] },
  { id: 'leksak', h: 3, slut: 'Leksaken på högsta. @b bestämmer inget, @a bestämmer allt, ända till slutet. Låt den sitta kvar tills @b skakar.', namn: 'Leksaker', kort: [
    { x: '@a, hämta något som passar i handen och göm det bakom ryggen. @b blundar och får känna det mot halsen, magen och sedan mellan benen.' },
    { x: 'Hämta en leksak. @a, dra den över @bs mage och lår. Sedan tryck den försiktigt mot det känsligaste. Stanna där.', t: 150 },
    { x: '@a håller leksaken mot det känsligaste på @b. Ta bort den varje gång @b spänner sig. Sätt tillbaka den direkt. Gör om tills @b ber om mer.', t: 420, dold: 1 }] },
  { id: 'fantasi', h: 3, slut: 'Blunda båda två. Någon står i dörren och tittar. Låt dem se hur det slutar. Säg högt vad de ser.', namn: 'Någon mer', kort: [
    { x: 'Låtsas att någon ser er just nu. @a, kyss @b så att det är värt att titta på. Viska ”titta på oss”.' },
    { x: '@a, viska: ”Tänk dig att någon står i dörren och tittar. Vi slutar inte. De ser när jag tar dig.” Rör @b mellan benen medan du säger det.', t: 180 },
    { x: '@b blundar och tänker sig ett par händer till. @a använder båda händerna och munnen, så att det nästan stämmer. Säg ”fler händer på dig”.' },
    { x: 'Fortsätt fantasin. Någon tittar medan ni kommer. @a, säg det högt när det händer.', t: 420, dold: 1 }] },
  { id: 'agd', h: 2, slut: '@b är @as hela vägen till slutet. Säg ”din” när det händer. Högt.', namn: 'Ägd', kort: [
    { x: '@a, knyt något runt @bs handled. Säg: ”Så länge den sitter där är du min.”' },
    { x: '@b står still med händerna bakom nacken. @a går runt och drar handen över ryggen, magen och låren. Säg ”min” när du rör det känsligaste.' },
    { x: '@b ligger på rygg med armarna över huvudet. @a använder först munnen, sedan händerna, sedan allt. @b säger ”din”.' },
    { x: '@a tar @b bakifrån med ett grepp om handleden med bandet. @b säger ”din” varje gång @a drar i det.', t: 480, dold: 1 }] },
  { id: 'titel', h: 2, slut: '@b, säg ”tack, chefen” när det händer. Så högt det går. Eller ”snälla, mer”.', namn: 'Titlar', kort: [
    { x: '@b, säg ”ja, chefen” till @a. En gång till, närmare örat. Så låter det resten av kvällen.' },
    { x: '@a, låt handen gå under @bs kläder. Den stannar tills @b säger ”tack, chefen”. Börja sedan om. Hårdare.' },
    { x: '@b på knä. @a håller i håret. @b säger ”ja, chefen” varje gång munnen är ledig. Slicka eller suga.' },
    { x: '@a tar @b och stannar strax före slutet. ”Snälla, chefen” är orden som får @a att fortsätta. Och sedan komma.', t: 480, dold: 1 }] },
  { id: 'jakt', h: 2, slut: 'Bytet vänder sig om. @b, nu är det du som tar @a.', namn: 'Jakten', not: 'Plocka undan det man kan snubbla på.', kort: [
    { x: '@b får tio sekunders försprång. @a får behålla det första plagget @a får tag i.' },
    { x: '@a har fångat @b. Håll fast @b mot närmaste vägg. Kyss hals, nacke och mun, och släpp först när tiden är ute.', t: 120 },
    { x: '@a, fäll ner @b på golvet eller sängen och ta för dig där ni landar.', t: 360, dold: 1 },
    { x: 'Fångad för sista gången. @b spjärnar emot bara så mycket att det är värt det. @a släpper bara vid ett ”stopp”.', t: 480, dold: 1 }] },
  { id: 'straff', h: 3, slut: 'Straffet är över. @a, använd munnen på @b tills det är helt klart. Eller ta @b hårt.', namn: 'Straff', not: 'På rumpan. ”Mjukare” om det behövs.', kort: [
    { x: '@b, säg: ”Jag har tänkt på dig när jag borde ha jobbat.” @a, svara: ”Då vet du vad som händer.” Dra @b över knät.' },
    { x: '@b över @as knä. Tio smällar. @b säger ”tack” efter varje, och @a smeker emellan. Låt det sitta.' },
    { x: 'Fem smällar till, hårdare om @b vill. Sedan för @a in handen mellan @bs ben och stannar där. Rör långsamt.' },
    { x: '@a tar @b bakifrån. En smäll för varje gång @b stönar. Blir det tyst stannar @a. Eller fortsätter hårdare.', t: 480, dold: 1 }] },
  { id: 'dyrka', h: 3, slut: '@b, ner på knä en sista gång. Res dig inte förrän @a inte kan stå. Slicka eller suga tills det är över.', namn: 'Dyrkan', kort: [
    { x: '@b, ner på knä framför @a. Kyss händerna. Titta upp först när du får lov. Säg ”jag vill ha dig”.' },
    { x: '@b, börja vid @as fötter och arbeta dig uppåt med munnen. @a bestämmer hur länge du stannar på varje ställe. Stanna länge mellan benen.' },
    { x: '@a sitter. @b ligger på knä och har bara ett mål. Resa sig får @b göra när @a inte klarar mer. Använd munnen helt.' },
    { x: '@b stannar på knä tills @as ben inte bär. Sedan tar @b hand om resten där @a landar. Slicka upp det.', t: 480, dold: 1 }] },
  { id: 'blind', h: 3, slut: 'Ögonbindel och tystnad igen. @a, ta @b över kanten utan förvarning.', namn: 'Utan sinnen', not: 'Två klapp med handen betyder stopp.', kort: [
    { x: '@b, blunda och håll för öronen. @a, andas varmt mot halsen. Vänta. Kyss sedan insidan av låret i stället, och stanna där.', t: 60 },
    { x: 'Ögonbindel på @b och musik i hörlurar. @a, räkna tyst till trettio. Kyss sedan halsen, magen och insidan av låren, med en lång paus mellan varje.', t: 240 },
    { x: '@b ser inget och hör inget. @a, låt varje beröring komma från ingenstans, och bli djärvare för var och en.', t: 420, dold: 1 },
    { x: 'Inget ljus, inget ljud, ingen varning. @a tar @b hela vägen och @b vet aldrig hur långt det är kvar.', t: 480, dold: 1 }] },
  { id: 'uppvisad', h: 3, slut: 'Lampan tänd, @b överst. @a tittar ända till slutet och säger ”titta på mig” när det händer.', namn: 'Uppvisad', kort: [
    { x: '@a sitter ner. @b, vänd dig om, långsamt. En gång till. @a säger ”mm” när det är som bäst.' },
    { x: '@b ligger på rygg med armarna över huvudet. @a sitter på sängkanten och tittar, hela tiden ut.', t: 150 },
    { x: '@a, lägg @b på kanten av sängen och sära på knäna. Titta länge. Använd sedan munnen.', t: 360, dold: 1 },
    { x: 'Lampan tänd. @b överst, händerna bakom nacken. @a tittar på hela vägen till slutet.', t: 480, dold: 1 }] },
  { id: 'avund', h: 3, slut: '@a, stanna inte förrän @b har sagt ditt namn högt. Tre gånger. Ta @b så det syns.', namn: 'Svartsjuka', kort: [
    { x: 'Någon flirtade med @b ikväll, i fantasin. @a, visa med en enda kyss och en hand mellan benen vem @b går hem med.' },
    { x: '”Främlingen ville kyssa mig här.” @b, peka på halsen, magen och låret. @a, kyss varje ställe längre och hårdare än främlingen hade vågat.', t: 180 },
    { x: '@a, ta @b mot väggen och säg ”min” i @bs öra tills tiden är ute. Håll hårt.' },
    { x: '@a, ta @b så att det syns på @b i morgon vem det var. Lämna märken om ni vill.', t: 480, dold: 1 }] },
  { id: 'ombytt', h: 3, slut: 'Ombytta till sista sekunden. Den som brukar styra kommer när den får lov.', namn: 'Ombytta roller', kort: [
    { x: 'Den som oftast tar initiativet får inte göra det mer. Den andra tar ett steg fram och tar över. Nu.' },
    { x: 'Fortsätt ombytta. Den som brukar styra ligger på rygg, stilla, medan den andra använder händer och mun.', t: 180 },
    { x: 'Fortfarande ombytta. Den som brukar ligga under är överst och håller fast den andras händer.', t: 420, dold: 1 },
    { x: 'Den som brukar ge är den som får, hela vägen till slutet. Den andra slutar inte förrän det är klart.', t: 480, dold: 1 }] },
  { id: 'nekad', h: 4, slut: 'Inget mer nej. @a, ge @b allt som har hållits inne sedan början.', namn: 'Nekad', kort: [
    { x: '@a, för handen in mellan @bs ben i tio sekunder. Res dig och gå. Räkna till trettio innan du kommer tillbaka.' },
    { x: '@b får se @a njuta, på armlängds avstånd, med händerna bakom ryggen.', t: 180 },
    { x: '@b använder munnen på @a tills tiden är ute. @b får inte röra sitt eget @genitalB under tiden.', t: 420 },
    { x: '@b har väntat hela kvällen. @a, låt @b få det. Nästan. Nästan. Nu.', t: 480, dold: 1 }] },
  { id: 'mycket', h: 4, slut: '@a, ta @b över kanten och låt handen ligga kvar. Rör dig igen först när skalven nästan har lagt sig.', namn: 'Efterskalv', not: 'Allt är känsligare efteråt. ”Stopp” gäller direkt.', kort: [
    { x: '@a, kyss @bs hals precis under örat. Stanna kvar på samma punkt hela tiden.', t: 60 },
    { x: '@a, hitta @bs känsligaste punkt med en fingertopp. Stanna där, lätt som en fjäder, även när @b vrider sig.', t: 150 },
    { x: '@a, ta @b hela vägen. Ta inte bort handen när det har hänt. Rör knappt, och räkna tyst till tjugo.', t: 420, dold: 1 },
    { x: '@a, ta @b hela vägen. Vänta tio andetag. Börja om, mjukt, medan det fortfarande skälver.', t: 540, dold: 1 }] },
  { id: 'anvand', h: 4, slut: '@a först, hela vägen. Sedan byter ni, och @b får lika mycket. Eller stanna där @a vill.', namn: 'Till för mig', kort: [
    { x: '@a, säg: ”Ikväll är du till för mig.” Ta @b i handen, led @b till sängen och putta ner @b på rygg.' },
    { x: '@a, ta @b bakifrån medan du håller i håret. Den andra handen rör @b framifrån.', t: 210 },
    { x: '@a tänker bara på sig själv. @b tar emot, håller ut och älskar varje sekund. Säg ”min” när du tar i.' },
    { x: '@b är till för @as njutning och inget annat. Att @b också njuter är en ren olyckshändelse. Spruta när du vill.', t: 480, dold: 1 }] },
  { id: 'mun', h: 3, tung: 1, slut: '@a, använd munnen tills @b är helt färdig och skakar. Slicka upp det som kommer. Stanna kvar tills andningen har lugnat sig.', namn: 'Med munnen', kort: [
    { x: '@a, kyss från @bs knä och uppåt längs insidan av låret. Vänd precis innan. Byt ben. Viska ”jag vill smaka dig”.' },
    { x: '@a, lägg dig mellan @bs knän. Börja med bara andedräkten. Sedan läpparna. Sedan tungan. Slicka långsamt tills @b drar efter andan.' },
    { x: '@b sitter på sängkanten, @a på knä på golvet. Håll samma takt tills @bs händer hittar ditt hår och drar dig närmare. Slicka hårdare.' },
    { x: 'Lägg er på sidan, åt var sitt håll, så att båda når. Den som tappar takten börjar om från låren. Slicka varandra tills en av er kommer.', t: 420, dold: 1 }] },
  { id: 'utanpa', h: 2, tung: 1, slut: 'Glid mot varandra, hud mot hud, utan att gå in. Låt det räcka hela vägen.', namn: 'Nästan', kort: [
    { x: '@a, sätt dig gränsle över @b med kläderna på. Rulla höfterna, en gång för varje andetag.', t: 75 },
    { x: 'Bara underkläderna kvar. Tryck er mot varandra och hitta vinkeln där det känns rakt genom tyget.', t: 150 },
    { x: 'Inget emellan längre. Glid mot varandra, men gå inte in, hur nära det än är.', t: 270, dold: 1 }] },
  { id: 'utstrackt', h: 3, tung: 1, slut: 'Lossa allt utom ena handleden. @a överst, hela vägen till slutet. Ta för dig.', namn: 'Utsträckt', not: 'Använd något mjukt. Stopp gäller.', kort: [
    { x: '@b, lägg dig på rygg som ett X. @a, håll fast en handled i taget och kyss insidan av den. Dra dem uppåt.' },
    { x: '@a, bind @bs handleder vid sänggaveln. Dra sedan en fingertopp från handen ner till höften, på båda sidor. Stanna mellan benen.' },
    { x: 'Händer och fötter bundna. @a, rör @b överallt i två varv. Hoppa över det mest självklara i det första. Använd munnen på det andra.' },
    { x: 'Bunden och med ögonbindel. @a, använd munnen, händerna och tystnaden. Lossa @b först när allt är över. Eller lämna en hand bunden.', t: 480, dold: 1 }] },
  { id: 'kontrast', h: 3, tung: 1, slut: '@a, en hand som håller hårt och en som smeker mjukt. Släpp ingen av dem förrän det är över.', namn: 'Len och hård', kort: [
    { x: '@a, dra naglarna lätt nerför @bs rygg. Följ efter med läpparna i samma spår.', t: 60 },
    { x: '@a, nyp lätt om @bs bröstvårtor. Släpp och kyss. Lite hårdare för varje ”mer”.', t: 120 },
    { x: '@b på mage. @a, varva en smäll, en smekning och en kyss. Aldrig två gånger i samma ordning.', t: 210 },
    { x: '@a, ta ett stadigt tag i @bs hår och ta @b bakifrån. Den andra handen är bara snäll.', t: 420, dold: 1 }] },
  { id: 'tron', h: 4, tung: 1, stegvis: 1, slut: '@a, ta plats på tronen en sista gång och låt @b få dig hela vägen. Sitt kvar tills du kommer.', namn: 'Tronen', not: 'Två klapp på låret betyder upp om det behövs.', kort: [
    { x: '@b ligger på rygg. @a, sätt dig gränsle över bröstet och håll kvar blicken uppifrån. Låt @b se allt.' },
    { x: '@a, flytta dig uppåt tills knäna är på var sida om @bs ansikte. Håll i sänggaveln och sänk dig långsamt mot munnen.', t: 180 },
    { x: '@a på tronen. @b har bara munnen. @a rör höfterna i sin egen takt och trycker ner när det känns bra.', t: 300, dold: 1 },
    { x: '@a, vänd dig om på tronen, luta dig fram och ge tillbaka med munnen. Eller stanna där tills du kommer.', t: 420, dold: 1 }] },
  { id: 'kyssen', h: 4, tung: 1, stegvis: 1, slut: '@a, den förbjudna kyssen en gång till, med handen framifrån, tills @b inte kan hålla tyst.', namn: 'Den förbjudna kyssen', not: 'Mycket glidmedel. Stanna om det gör ont.', kort: [
    { x: '@b på mage. @a, kyss längs hela ryggraden, från nacken ner till svanskotan. Stanna där lite för länge.' },
    { x: '@a, fortsätt förbi svanskotan. Kyss den rundaste delen av @b och låt tungan snudda där emellan. Långsamt.', t: 150 },
    { x: '@a, sära varsamt med händerna och låt tungan cirkla, mjukt och brett. @b får gömma ansiktet i kudden och stöna.', t: 240, dold: 1 },
    { x: '@b på knä med kinden mot madrassen. @a, tungan där bak och handen där fram, i samma takt. Slicka tills @b skakar.', t: 360, dold: 1 }] },
  { id: 'bakvag', h: 4, tung: 1, stegvis: 1, slut: '@a tätt bakom @b, samma väg som nyss. @b bestämmer djupet, och @a rör @b framifrån hela vägen. Ta det långsamt.', namn: 'Bakvägen', not: 'Mycket glidmedel. Gör det ont stannar ni.', kort: [
    { x: '@b på mage. @a, varm olja över ländryggen, skinkorna och vägen däremellan. Massera långsamt.' },
    { x: '@a, glidmedel på ett finger. Cirkla runt, runt, tills @b andas ut och lutar sig mot dig. Tryck in lite.', t: 210 },
    { x: '@a, ett finger, helt stilla. @b tar in det i sin egen takt. Den andra handen är upptagen framifrån och rör där det känns bäst.', t: 300, dold: 1 },
    { x: 'Ligg på sidan, @a tätt bakom, med kropp eller leksak. @b styr hela vägen in. @a rör sig först vid ”nu”. Ta det så djupt ni vill.', t: 540, dold: 1 }] },
  { id: 'smycke', h: 4, tung: 1, stegvis: 1, slut: 'Smycket sitter kvar till sista stund. @a, dra ut det långsamt precis när det händer för @b.', namn: 'Smycket', not: 'Plugg med bred bas. Mycket glidmedel. Ut direkt om det gör ont.', kort: [
    { x: '@a, hämta smycket. Värm det i handen och dra det långsamt längs insidan av @bs lår och mellan skinkorna.' },
    { x: '@b på mage. @a, glidmedel, och låt smycket vila mot rätt ställe utan att trycka. @b lutar sig mot det när det är dags.', t: 210 },
    { x: 'Smycket är på plats. @b, gå ett varv genom rummet. @a sitter kvar och tittar. Känn hur det sitter.', t: 90 },
    { x: 'Låt smycket sitta kvar medan ni tar varandra. Allt känns trängre och mer intensivt nu. Dra ut det när @b kommer.', t: 480, dold: 1 }] },
  { id: 'freeuse', h: 4, tung: 1, slut: '@b är tillgänglig. @a tar när @a vill.', namn: 'Tillgänglig', kort: [
    { x: '@a, säg till @b: ”Ikväll tar jag dig när jag vill. Du säger inte nej.”' },
    { x: '@a, ta @b när som helst. @b håller stilla och tar emot.', t: 180 },
    { x: '@b ligger stilla. @a tar @b i en ställning @a väljer. @b får stöna men inte flytta på @a.', t: 360, dold: 1 },
    { x: '@a tar @b igen utan att fråga. @b tar emot.', t: 360, dold: 1 }] },
  { id: 'creampie', h: 5, tung: 1, slut: '@a, spruta in i @b om ni båda vill.', namn: 'Inuti', kort: [
    { x: '@a, viska: ”Jag vill komma in i dig.” @b drar @a närmare eller särar på benen.' },
    { x: '@a är inuti @b och säger högt när det närmar sig. @b får be om det.', t: 240 },
    { x: '@a, stanna inuti när det händer. Håll kvar en stund.', t: 360, dold: 1 }] },
  { id: 'choke', h: 3, tung: 1, slut: '@a, handen om @bs hals. Lätt.', namn: 'Halsen', not: 'Lätt tryck. Släpp direkt om det känns fel.', kort: [
    { x: '@a, lägg handen löst om @bs hals. Kyss @b. Känn pulsen.' },
    { x: '@a, lägg handen mjukt om @bs hals medan du rör @b mellan benen. Lätt tryck, eller inget alls.', t: 180 },
    { x: 'Håll kvar handen när det närmar sig. Släpp trycket men stanna nära. Fortsätt röra.', t: 360, dold: 1 }] },
  { id: 'breeding', h: 5, tung: 1, slut: '@a, säg det när du kommer in i @b.', namn: 'Fyll mig', kort: [
    { x: '@a, viska: ”Jag vill fylla dig.” @b drar @a intill sig eller lägger sig på rygg.' },
    { x: '@a tar @b och säger ”jag ska spruta i dig”.', t: 240 },
    { x: 'Stanna inuti. Säg det när det händer.', t: 360, dold: 1 }] },
  { id: 'public', h: 2, slut: 'Ni är nästan på väg att bli påkomna.', namn: 'Nästan påkomna', kort: [
    { x: 'Gå till ett fönster. Stå tätt. Kyss och låt händerna vandra.' },
    { x: '@b lutar sig mot väggen. @a tar @b snabbt.', t: 180 },
    { x: 'Ta @b så att det är uppenbart. Stön tyst.', t: 300, dold: 1 }] },
  { id: 'hair', h: 2, slut: '@a, dra i @bs hår.', namn: 'Håret', kort: [
    { x: '@a, ta tag i @bs hår. Dra lätt bakåt. Kyss halsen.' },
    { x: '@a, håll i håret medan du tar @b. Dra när @b stönar.', t: 180 },
    { x: 'Håll i håret när @b kommer.', t: 300, dold: 1 }] },
  { id: 'peg', h: 4, tung: 1, stegvis: 1, slut: '@a tar @b med leksaken.', namn: 'Leksaken in', not: 'Mycket glidmedel. Stanna om det gör ont.', kort: [
    { x: '@a, hämta leksaken. Låt @b känna den. Glidmedel.' },
    { x: '@a, tryck in långsamt. @b styr hur djupt.', t: 240 },
    { x: '@a tar @b med leksaken. Stanna inuti när det händer.', t: 360, dold: 1 }] },
  { id: 'degrade', h: 2, slut: 'Säg det ni inte brukar säga.', namn: 'Råa ord 2', kort: [
    { x: '@a, viska något rått i @bs öra.' },
    { x: '@a, säg det medan du tar @b.', t: 180 },
    { x: 'Säg det när @b kommer. Sedan kyss mjukt.', t: 300, dold: 1 }] },
  { id: 'edging2', h: 3, tung: 1, slut: '@a, för @b till gränsen om och om igen. Släpp inte förrän @b ber.', namn: 'Mer på gränsen', kort: [
    { x: '@a, rör @b långsamt. Stanna varje gång andningen ändras. Vänta. Börja om.' },
    { x: '@a, för @b nära tre gånger. Varje gång tar du bort handen eller munnen precis innan.', t: 240 },
    { x: '@a, håll @b precis på gränsen. @b får säga ”snälla”. Först då får @a fortsätta.', t: 360, dold: 1 },
    { x: 'Ingen mer väntan. @a, ta @b hela vägen. Stanna inte.', t: 480, dold: 1 }] },
  { id: 'anal2', h: 4, tung: 1, stegvis: 1, slut: '@a tar @b bakifrån. Långsamt och djupt.', namn: 'Mer bakvägen', not: 'Mycket glidmedel. Stanna om det gör ont.', kort: [
    { x: '@a, massera @bs rumpa och området mellan. Glidmedel. Långsamt.' },
    { x: '@a, ett finger. Cirkla och tryck in lite. @b styr takten.', t: 180 },
    { x: '@a, två fingrar eller leksak. @b lutar sig mot det. Den andra handen framifrån.', t: 300, dold: 1 },
    { x: '@a tar @b bakifrån. @b bestämmer djupet. Rör framifrån hela vägen.', t: 480, dold: 1 }] },
  { id: 'rim', h: 3, slut: '@a, använd munnen där bak. Långsamt.', namn: 'Med munnen bak', kort: [
    { x: '@b på mage. @a, kyss längs ryggen ner till svanskotan. Stanna där.' },
    { x: '@a, fortsätt. Kyss och låt tungan snudda. Långsamt och mjukt.', t: 150 },
    { x: '@a, sära försiktigt och använd tungan. @b får stöna i kudden.', t: 240, dold: 1 },
    { x: 'Tungan där bak och handen framme. Samma takt tills @b skakar.', t: 360, dold: 1 }] },
  { id: 'nastan', h: 4, slut: 'Nästan in. Men inte riktigt.', namn: 'Nästan', kort: [
    { x: '@a, pressa könet mot @bs mellan benen. Kläderna är kvar. Rör dig långsamt fram och tillbaka.' },
    { x: '@a, dra ner @bs underkläder precis så att spetsen nuddar. Håll kvar där och rör dig lite.', t: 120 },
    { x: '@a, glid fram och tillbaka precis utanför. @b får dra dig närmare men inte in.', t: 180, dold: 1 },
    { x: 'Spetsen precis vid öppningen. Stanna där. @b bestämmer om det ska gå in.', t: 240, dold: 1 }] },
  { id: 'edging3', h: 4, tung: 1, slut: '@a, håll @b på gränsen. Ingen kommer än.', namn: 'På gränsen igen', kort: [
    { x: '@a @oralB tills andningen ändras. Ta bort kontakten.' },
    { x: '@a, för @b nära två gånger med fingrar eller tunga. Ta bort varje gång precis innan.', t: 180 },
    { x: '@a, håll @b precis på kanten med fingrarna. @b får säga ”snälla”. Fortsätt ändå inte.', t: 300, dold: 1 },
    { x: 'En gång till på gränsen. Sedan får @a bestämma om @b får komma.', t: 360, dold: 1 }] },
  { id: 'tease', h: 3, slut: 'Retas. Inte släppa.', namn: 'Retas', kort: [
    { x: '@a, rör @b mellan benen över kläderna. Stanna när @b trycker emot.' },
    { x: '@a @oralB i tio sekunder. Ta bort munnen. Vänta. Gör om.', t: 90 },
    { x: '@a, fingra @b långsamt. Stanna när det närmar sig. @b får inte komma.', t: 150 },
    { x: '@a, retas med tungan eller fingrarna tills @b ber om att få komma. Svara inte än.', t: 180, dold: 1 }] },
  { id: 'dom', h: 3, tung: 1, slut: '@a styr helt. @b lyder.', namn: 'Dominant', kort: [
    { x: '@a, säg till @b: ”Ikväll bestämmer jag. Du gör som jag säger.”' },
    { x: '@a ger tre tydliga order. @b följer dem utan att diskutera.', t: 120 },
    { x: '@a bestämmer ställning och tempo. @b tar emot och får bara säga ”ja” eller ”mer”.', t: 300, dold: 1 },
    { x: '@a tar @b bakifrån eller framifrån. @b kommer bara när @a säger ”nu får du”.', t: 480, dold: 1 }] },
  { id: 'sub', h: 3, tung: 1, slut: '@b ger sig helt. @a tar hand om resten.', namn: 'Undergiven', kort: [
    { x: '@b, säg till @a: ”Jag vill att du bestämmer ikväll.”' },
    { x: '@b ligger stilla på rygg eller mage. @a får röra, kyssa och ta @b som @a vill. @b håller händerna stilla.', t: 180 },
    { x: '@b på knä eller på rygg. @a använder @b. @b får be om mer men inte styra.', t: 300, dold: 1 },
    { x: '@b ger sig helt. @a tar @b hela vägen och bestämmer när det är över.', t: 480, dold: 1 }] },
  { id: 'switch', h: 3, slut: 'Ni byter vem som styr mitt i.', namn: 'Switch', kort: [
    { x: 'En av er styr de första minuterna. Sedan byter ni.' },
    { x: '@a styr. Efter en stund säger @a: ”Nu är det din tur.” @b tar över.', t: 180 },
    { x: 'Byt tre gånger. Den som styr bestämmer ställning och tempo varje gång.', t: 360, dold: 1 },
    { x: 'Sista bytet. Den som styr sist tar den andre hela vägen.', t: 480, dold: 1 }] },
  { id: 'service', h: 2, slut: '@b tjänar @a. Fokus på den andres njutning.', namn: 'Tjänande', kort: [
    { x: '@b, fråga: ”Vad vill du att jag gör för dig?”' },
    { x: '@b använder händer och mun bara för @as njutning. @a behöver inte ge tillbaka.', t: 180 },
    { x: '@b på knä. @a tar emot. @b stannar tills @a är nöjd.', t: 300, dold: 1 },
    { x: '@b fortsätter tills @a kommer. Sedan tar @b hand om efteråt.', t: 420, dold: 1 }] },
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
  { h: 2, x: '@a, viska något ni inte brukar säga. Bara en gång. Titta på reaktionen.' },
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
  { q: 'Mun eller händer?', o: [['Mun', '@b, kyss från @as hals hela vägen ner till underkläderna.', 60], ['Händer', '@b, arbeta över insidan av @as lår. Stanna precis före.', 60], ['Båda', '@b, håll @as mun upptagen medan handen glider nedåt.', 60]] }], [
  { q: 'Vad vill jag ha nu?', o: [['Din mun', '@b, använd munnen på @a tills tiden är slut.', 120], ['Din hand', '@b, använd handen på @a. @a styr bara tempot med rösten.', 120], ['Din tyngd', '@b, lägg dig ovanpå @a, hud mot hud, och rör höfterna långsamt.', 120]] },
  { q: 'Vilket tempo?', o: [['Långsamt', '@b, rör @a så långsamt att det nästan gör ont att vänta.', 120], ['Snabbt', '@b, snabba händer på @a. Släpp tvärt när tiden tar slut.', 75], ['Upp och ner', '@b, tio sekunder snabbt, tio sekunder helt stilla. Om och om igen.', 120]] },
  { q: 'Vad ska vi testa?', o: [['Ögonbindel', '@b, bind för @as ögon och låt munnen vandra nedåt.', 120], ['Fasthållen', '@b, lås @as händer över huvudet och ta för dig med den fria handen.', 120], ['Bakifrån', '@b, pressa dig tätt bakom @a och låt handen gå fram och ner.', 120]] },
  { q: 'Hur ligger jag?', o: [['På rygg', '@a på rygg, armarna upp. @b kysser från halsen till insidan av låren.', 120], ['På mage', '@a på mage. @b kysser och biter från nacken ner till knävecken.', 120], ['Ovanpå dig', '@a ovanpå @b. Ingen av er stannar förrän tiden är ute.', 120]] }]];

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
  [1, 'sex framför en spegel', 'spegel'], [1, 'sex i duschen', 'dusch'], [1, 'en snabbis med kläderna på', 'klader'], [1, 'rollspel', 'roller'], [1, 'råa ord', 'ord'], [1, 'ögonbindel', 'bindel'],
  [2, 'is mot huden', 'is'], [2, 'att den ena bestämmer allt i en kvart', 'order'], [2, 'att få ett sugmärke', 'marken'], [2, 'att bli kallad något särskilt', 'titel'], [2, 'att gnida er mot varandra utan att gå hela vägen', 'utanpa'], [2, 'oralsex åt varandra samtidigt', 'mun'], [2, 'leksaker', 'leksak'], [2, 'lätt smisk', 'smisk'],
  [3, 'att få händerna bundna', 'bunden'], [3, 'att bli bunden vid sängen', 'utstrackt'], [3, 'att hållas kvar på gränsen länge', 'vanta'], [3, 'att fortsätta efter att du har kommit', 'mycket'], [3, 'att röra dig själv medan den andra tittar', 'titta'], [3, 'att fantisera om en tredje person', 'fantasi'], [3, 'att någon sitter på den andras ansikte', 'tron'], [3, 'ett finger där bak', 'bakvag'], [3, 'en tunga där bak', 'kyssen'], [3, 'en plugg', 'smycke']];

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
  { x: '@b, lägg @as hand högt upp på insidan av ditt lår. @a håller kvar trycket utan att flytta den.', t: 60 },
  { x: '@a, låt händerna gå under kläderna. Stanna bara där @b blir varmast.', t: 90 },
  { x: 'Klä av varandra till underkläderna. Den som skyndar sig tar på ett plagg igen.' },
  { x: '@a, utforska insidan av @bs lår. Bara fingertoppar. Så nära du vågar utan att gå över gränsen.', t: 90, dold: 1 },
  { x: 'Kyss varandra som om ni inte får röra varandra på en vecka efteråt.', t: 120 },
  { x: '@a, lägg hela din tyngd över @b och håll er helt stilla. Den som vrider sig först har förlorat.', t: 90, dold: 1 },
  { x: '@a, hitta stället som får @b att dra efter andan. Stanna exakt där.', t: 90 }], [
  { x: '@b, ta @as hand och visa exakt var. Släpp när @a har förstått. Säg till direkt om det går för fort eller för löst.', t: 120 },
  { x: '@a, ta av det sista @b har på sig. Använd tänderna.' },
  { x: '@a, kyss allt mellan @bs navel och insidan av knäna. Hoppa över mitten ända tills tiden tar slut.', t: 150, dold: 1 },
  { x: 'Hud mot hud, inget emellan. Pressa er mot varandra och håll rytmen utan att sluta.', t: 150 },
  { x: '@a, hitta takten som får @b att tappa andan. Byt tempo varje gång @b tror sig veta vad som kommer.', t: 150, dold: 1 },
  { x: 'Händerna på varandra, samtidigt. Den som tittar bort först stannar händerna i tio sekunder.', t: 150 },
  { x: '@a, låt munnen följa samma väg som händerna nyss gick. Stanna inte förrän @b drar i ditt hår.', t: 180 },
  { x: '@b ligger på mage. @a börjar i nacken och arbetar sig neråt tills @b inte står ut längre.', t: 180, dold: 1 },
  { x: '@a, viska: ”Nu använder jag munnen.” Räkna tyst till fem. Gör det.', t: 120 }], [
  { x: '@a, bara munnen. @b håller i ditt hår och styr både tryck och takt.', t: 240 },
  { x: '@a, använd munnen på @b. Sluta tvärt efter en minut, bit lätt i låret, börja om djupare.', t: 180, dold: 1 },
  { x: '@b, händerna under kudden. Rör inte @a tillbaka, hur mycket du än vill.', t: 210, dold: 1 },
  { x: 'Samtidigt, med munnen. Den som stannar först får ta över och göra allt jobb.', t: 240 },
  { x: '@a överst. @b styr ingenting: varken tempo, vinkel eller djup.', t: 240 },
  { x: '@a, för @b ända fram till kanten. Backa helt. Gör om det.', t: 270 },
  { x: '@a, lås @bs händer över huvudet och ta god tid på dig med resten.', t: 210, dold: 1 },
  { x: '@b på knä framför @a. @a lägger handen bakom @bs huvud och visar exakt hur.', t: 240 },
  { x: '@a, håll @b nere mot madrassen och viska: ”Ligg still.” Sluta inte förrän @b inte klarar att lyda.', t: 240 },
  { x: 'Upp ur sängen. @b händerna mot väggen, ryggen mot @a. Ta för dig bakifrån.', t: 240 }], [
  { x: '@a, så långsamt att @b börjar tigga. Sänk tempot ett hack till.', t: 300, dold: 1 },
  { x: '@a överst. Halvvägs rullar ni runt utan att pausa så att @b tar över.', t: 360 },
  { x: 'Så djupt och nära det går. Helt stilla. Den som rör sig först får ta emot resten.', t: 300, dold: 1 },
  { x: '@b på mage med en kudde under höften. @a ovanpå, hud mot hud, munnen mot örat.', t: 360 },
  { x: '@a får allt. @b slutar inte förrän @a inte kan säga en hel mening.', t: 360, dold: 1 },
  { x: '@a tätt bakom @b, på sidan. En hand håller om höften, den andra arbetar framifrån.', t: 360 },
  { x: '@b får inte tystna, inte blunda och inte dra sig undan. @a, gör det omöjligt att lyda.', t: 420, dold: 1 },
  { x: '@b räknar högt. @a följer takten. @b får ändra hur fort det ska gå när som helst.', t: 300 },
  { x: '@a bakom @b. En hand stadigt i nacken, den andra i håret eller om höften.', t: 360, dold: 1 },
  { x: '@a, ta @b till kanten och stanna. Två gånger. Tredje gången släpper du inte förrän det är över.', t: 420 }]];

export const DUELL = [
  { h: 1, x: 'Blick mot blick, knän mot knän. Den som tittar bort först förlorar.' },
  { h: 1, x: 'Näsa mot näsa, en centimeter ifrån. Den som lutar sig fram eller viker bort förlorar.' },
  { h: 2, x: 'Läppar pressade mot läppar, helt stilla. Den som öppnar munnen eller kysser först förlorar.' },
  { h: 2, x: 'Andas varmt och bit lätt i varandras örsnibb, en i taget. Den som drar sig undan förlorar.' },
  { h: 3, x: 'Kyss och sug på varandras halsar samtidigt. Den som låter först förlorar.' },
  { h: 3, x: 'En minut var att reta den andra under kläderna. Den som ber om mer förlorar.' },
  { h: 4, x: 'Händerna på varandra, samtidigt. Den som blundar eller tappar takten först förlorar.' },
  { h: 5, x: 'Händerna mellan varandras ben, samtidigt. Den som först drar efter andan förlorar.' }];

// till = nivån där förbudet släpps. vem: a = den andra får det av a, bada = båda.
export const FORBUD = [
  { h: 1, till: 3, x: 'Inga kyssar på munnen — allt annat är tillåtet' },
  { h: 1, till: 3, x: 'Inga händer i knät eller ovanför knäna på varandra utan order' },
  { h: 2, till: 4, x: 'Inga händer under kläderna, om inte ett kort säger det' },
  { h: 2, till: 4, x: '@b får inte ta av sig något själv' },
  { h: 3, till: 5, x: '@b måste fråga ”får jag?” före varje beröring' },
  { h: 3, till: 5, x: 'Ingen får röra sitt eget @genitalA eller @genitalB. Bara den andre får göra det.' },
  { h: 4, till: 6, x: '@b får inte komma utan att @a säger ja högt' },
  { h: 5, till: 7, x: 'Ingen får komma före finalen' }];

// Repliker som den som bestämmer läser upp ordagrant.
export const MAKT = { 4: [
  'Stå framför mig. Klä av dig, ett plagg i taget. Titta inte ner.', 'Lägg dig på rygg. Rör dig inte medan jag bestämmer var munnen hamnar.', 'Kyss min mage. Lägre. Stanna precis där.', 'Händerna bakom ryggen. Nu rör jag dig.', 'Sätt dig i mitt knä. Rör höfterna tills jag säger stopp.'], 5: [
  'Ner på knä. Titta upp på mig. Använd munnen.', 'Rör vid dig själv medan jag sitter kvar och tittar.', 'Ligg helt still. Jag tar över.', 'Upp på alla fyra. Rör dig inte förrän jag tar i dig.', 'Lägg dig på rygg och håll isär knäna. Släpp dem inte.'], 6: [
  'Du ligger på rygg. Jag bestämmer takten, djupet och när det tar slut.', 'Fortsätt, men frys varje gång jag säger ”vänta”.', 'Vänd dig om. Håll i sängkanten och titta inte bakåt.', 'Håll fast mina händer och ta mig hårdare.', 'Lägg benen runt mig. Släpp inte taget förrän jag säger till.'] };

// Det händer direkt när någon förlorar. @a är den som förlorade.
export const FORLUST = [
  { h: 1, x: '@a, sätt dig på knä framför @b och titta upp.', t: 20 }, { h: 1, x: '@a, viska i @bs öra: ”Du får mig när du vill.”' }, { h: 1, x: '@a, håll händerna bakom ryggen medan @b andas mot din hals.', t: 25 },
  { h: 2, x: '@a, kyss @bs hals.', t: 30 }, { h: 2, x: '@a, ta av dig tröjan.' }, { h: 2, x: '@a, massera @bs axlar och nacke.', t: 60 }, { h: 2, x: '@a, stå still medan @b kysser dig var som helst ovanför midjan.', t: 40 },
  { h: 3, x: '@a, ta av dig ett plagg. @b pekar på vilket.' }, { h: 3, x: '@a, kyss @bs mage och höftben.', t: 45 }, { h: 3, x: '@a, lägg dig ner. @b rör dig överallt, du rör inte tillbaka.', t: 60 }, { h: 3, x: '@a, lägg dig över @bs knä. Tre smällar.' },
  { h: 4, x: '@a, använd munnen på insidan av @bs lår och höfter. Ingen brådska.', t: 75 }, { h: 4, x: '@a, händerna på @b. @b säger bara ”hårdare” eller ”långsammare”.', t: 90 }, { h: 4, x: '@a, händerna över huvudet. @b tar för sig utan att fråga.', t: 90 },
  { h: 5, x: '@a, ner på knä. Använd munnen på @b tills tiden tar slut.', t: 120 }, { h: 5, x: '@a, upp på alla fyra. @b bestämmer resten.', t: 120 }, { h: 5, x: '@a, @b ligger still och styr bara med rösten. Du gör allt jobb.', t: 150 },
  { h: 6, x: '@a, överst. @b låser dina höfter och driver takten.', t: 180 }, { h: 6, x: '@a, på mage. @b ovanpå, djupt och nära.', t: 180 }];

export const FINAL = [null,
  { x: 'Säg det sista ni inte har sagt. Lägg sedan bort mobilen och bestäm själva vad natten blir.' },
  { x: 'Allt nästan är slut nu. Ge varandra kyssen ni har väntat på.', t: 180, dold: 1 },
  { x: 'Händer, läppar, hud. Ingen tid, inga regler, bara så långt ni båda vill.', t: 300, dold: 1 },
  { x: 'Inget mer nästan. Ta varandra dit ni har varit på väg hela kvällen, med händer och mun.', t: 420, dold: 1 },
  { x: 'Först den ena, sedan den andra. Ingen slutar förrän båda har fått allt.', t: 600, dold: 1 },
  { x: 'Släpp allt ni har hållit tillbaka. Lägg bort mobilen. Den säger inte till den här gången.' }];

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
  { h: 1, x: 'Ert hemliga ord är ”regn”. @a säger det mitt i ett sällskap. Då reser ni er, tackar för er och tar det hela vägen hem.' },
  { h: 1, x: 'Bio eller konsert. @a lägger handen högt upp på @bs lår i mörkret och viskar: ”Du får inte flytta dig.” Resten händer direkt när dörren stängs.' },
  { h: 2, x: 'Hotell, en natt. @a är där först, släcker allt utom en lampa och väntar på sängen i bara en skjorta.' },
  { h: 2, x: 'Främlingar i en bar. @a sitter där redan. @b kommer fram och presenterar sig med ett annat namn. Ni går hem tillsammans.' },
  { h: 2, x: '@a kliver in i duschen efter @b en morgon när ni egentligen inte hinner, och går ner på knä.' },
  { h: 3, x: '@a möter @b innanför dörren en kväll med en ögonbindel i handen. @b ser ingenting mer förrän det är över.' },
  { h: 3, x: '@a köper en leksak, slår in den och lägger den på @bs kudde. Den används samma kväll, på @b.' },
  { h: 3, x: 'Fyra sidenband ligger framme på sängen när @b kommer hem. De är till för @as handleder och vrister.' },
  { h: 4, x: '@a håller @b på gränsen en hel kväll, från soffan till sängen. Först efter midnatt får @b komma.' },
  { h: 4, x: 'Madrass på vardagsrumsgolvet, levande ljus, telefonerna i ett annat rum. @a gör allt, två gånger.' },
  { h: 5, x: 'En kväll på knä. @a tar emot @b så, stannar så, och reser sig först när @b är helt nöjd.' },
  { h: 5, x: '@a har smycket på sig under en hel middag. Bara @b vet. Resten händer så fort ni har stängt dörren.' }];

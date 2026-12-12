// Variables used by Scriptable.
// These must be at the top of the file. Do not edit.
// icon-color: pink; icon-glyph: magic;

// ── Mostrini · widget ───────────────────────────────────────────
// Avvialo nell'app Scriptable per importare la squadra o creare mostrini casuali.
// Sulla Home: widget Scriptable → Script "Mostrini".
//   Parametro vuoto  = la tua squadra (se vuota, mostrini casuali)
//   Parametro "casuali" = sempre mostrini casuali
// ────────────────────────────────────────────────────────────────

const APP_URL = 'https://aurex-cmd.github.io/Mostrini/';
const FM = FileManager.local();
const DIR = FM.joinPath(FM.documentsDirectory(), 'mostrini');
const IDX = FM.joinPath(DIR, 'indice.json');
const MAX_TEAM = 60, N_RANDOM = 24, PX = 480, VER = 4;

// ── generatore: stesso codice dell'app, eseguito in una WebView ──
function LIB() {
const hash=s=>{let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}return h>>>0};
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const f=n=>Math.round(n*10)/10;
let uid=0;
let OLDT=new Set(),OLD5=new Set(),OLD6=new Set(),OLD7=new Set(),OLD8=new Set();

function smooth(p){const n=p.length;let d=`M${f(p[0][0])},${f(p[0][1])}`;
  for(let i=0;i<n;i++){const a=p[(i-1+n)%n],b=p[i],c=p[(i+1)%n],e=p[(i+2)%n];
    d+=`C${f(b[0]+(c[0]-a[0])/6)},${f(b[1]+(c[1]-a[1])/6)} ${f(c[0]-(e[0]-b[0])/6)},${f(c[1]-(e[1]-b[1])/6)} ${f(c[0])},${f(c[1])}`}
  return d+'Z'}

const SYL1=['Blo','Pu','Zi','Mo','Fli','Gu','Ra','Nu','Ki','To','Bru','Sbe','Lu','Cip','Pom','Ta','Bì','Zu','Fro','Mi'];
const SYL2=['ppo','nko','lù','mbo','zzi','rì','ffo','tto','gol','bà','lla','nzo','sh','cchio','pì','ndo'];
const TRAITS=['Timido','Curioso','Golosone','Dormiglione','Coraggioso','Chiacchierone','Pasticcione','Affettuoso','Brontolone','Sognatore','Velocissimo','Ordinato','Dispettoso','Gentile',
'Permaloso','Distratto','Testardo','Romantico','Pigrissimo','Iperattivo','Drammatico','Fifone','Vanitoso','Ottimista','Sospettoso','Smemorato','Ballerino','Canterino','Solletichino','Ritardatario cronico','Perfezionista','Sbadato','Coccolone','Superstizioso','Filosofo','Sornione','Esagerato','Ficcanaso','Ghiottone di nuvole','Lunatico','Fanfarone','Buffone','Sempre affamato','Teatrale','Pignolo','Avventuroso','Ingenuo','Russatore','Saltellante','Collezionista di bottoni','Freddoloso','Starnutente','Allergico ai lunedì','Ridarello','Puntiglioso','Inventore'];
const PREFIX=['Sir','Madama','Capitan','Dottor','Barone','Zio','Nonna','Professor','Mister','Contessa','Don','Lady','Maestro','Principessa','Sua Morbidezza','Cavalier'];
const SURNAME=['Ciambellone','Pantofolino','Bollicina','Sgranocchio','Zampettoso','del Divano','Primo','Terzo','Quarto','dei Calzini','Pasticcino','Mollicone','Sbadiglio','Spazzolino','Fagiolino','Brontolone','di Gelatina','Biscottino','Ventilatore','von Pancake','Zuccherino','Polpettone','delle Nuvole','Saltapicchio','Pigiamino','Tiramisù','Cuscinetto','Grattachecca'];
const SYL3=['lino','rino','tino','berto','lone','dina','pippo','nzio','letta','mina','rello','fante'];
const ROLES2=['Sommelier di succhi di frutta', 'Guardiano del faro della cucina', 'Pompiere delle candeline di compleanno', 'Meteorologo di pozzanghere', 'Dentista dei pettini', 'Idraulico dei rubinetti che gocciolano di notte', 'Giardiniere di muffe gentili', 'Astronauta del sottoscala', 'Detective dei biscotti spariti', 'Avvocato dei calzini spaiati', 'Notaio dei patti con il gatto', 'Veterinario di pupazzi', 'Sarto per bruchi eleganti', 'Parrucchiere di nuvole', 'Barista di cioccolate calde', 'Pasticciere di torte di fango', 'Chef di panini al contrario', "Gelataio d'inverno", 'Taxista per formiche stanche', 'Capotreno del trenino di Natale', 'Pilota di aeroplanini di carta', 'Capitano di barchette nella vasca', 'Controllore dei biglietti dei sogni', 'Guardia del corpo dei pinguini', 'Bagnino delle vasche da bagno', 'Maestro di sci sui cuscini', 'Allenatore di palline antistress', 'Arbitro di partite a carte tra nonni', 'Telecronista di gare di lumache', 'Fotografo di arcobaleni', 'Pittore di uova di Pasqua', 'Scultore di sabbia in spiaggia', 'Archeologo del fondo dello zaino', 'Esploratore di cassetti disordinati', 'Cartografo di briciole', 'Geologo di sassolini nelle scarpe', 'Astronomo di lucciole', 'Inventore di scuse per il ritardo', 'Ingegnere di castelli di carte', 'Architetto di fortini con le coperte', 'Elettricista di lampadine stanche', 'Meccanico di biciclette senza fretta', 'Collaudatore di altalene', 'Ispettore di scivoli', 'Agente segreto contro i broccoli', 'Spia dei regali di Natale', 'Custode del telecomando', 'Bibliotecario di storie della buonanotte', 'Narratore di fiabe ai termosifoni', 'Cantante di ninne nanne per sveglie', "Direttore d'orchestra di pentole", 'DJ per galline', 'Batterista sui tavoli della mensa', 'Ballerino nei corridoi', 'Mago dei trucchi con le carte da gioco perse', 'Clown per giornate di pioggia', 'Giocoliere di arance', 'Equilibrista sui cordoli', 'Pastore di gattini', 'Babysitter di criceti', 'Tata dei peluche', 'Postino di bigliettini segreti', 'Correttore di bozze di disegni', 'Assaggiatore di minestre troppo calde', 'Annusatore di fiori professionista', 'Collezionista di sassi a forma di cuore', 'Restauratore di giocattoli rotti', 'Guida turistica del giardino', 'Sindaco del condominio delle formiche', 'Ambasciatore presso i piccioni', 'Psicologo di orsacchiotti', 'Consulente di sbadigli', 'Influencer di calzini colorati', 'Youtuber di recensioni di biscotti', 'Programmatore di robot aspirapolvere', 'Tester di videogiochi alle 7 di mattina', 'Insegnante di yoga per tartarughe', 'Personal trainer di pigroni', 'Pescatore di monetine nelle fontane', 'Cacciatore di farfalle (solo con lo sguardo)'];
const ROLES3=["Lucidatore di bolle di sapone", "Domatore di aspirapolvere", "Addetto al fischio dei treni giocattolo", "Psicologo di lavatrici in centrifuga", "Contabile di coriandoli", "Revisore dei conti delle merendine", "Custode del barattolo della Nutella", "Stiratore di onde del mare", "Accordatore di gattini che fanno le fusa", "Collaudatore di materassi molleggiati", "Sorvegliante di torte che lievitano", "Insegnante di galateo per i maialini", "Allenatore di cagnolini che si rincorrono la coda", "Ottico per talpe", "Pedicure per anatre", "Fisioterapista di bambole", "Nutrizionista di dinosauri di plastica", "Pediatra di pupazzi di neve", "Sarto di mantelli per supereroi", "Calzolaio per millepiedi", "Cappellaio per funghi", "Ombrellaio per formiche", "Fornaio di pane per i piccioni", "Pizzaiolo di pizze a forma di stella", "Mastro cioccolatiere delle uova di Pasqua", "Assaggiatore di marmellate", "Spremitore di arance ballerine", "Cuoco di zuppe per draghi raffreddati", "Pescivendolo di pesciolini rossi (solo da guardare)", "Fioraio di denti di leone", "Lattaio della Via Lattea", "Spazzacamino di nuvole nere", "Lavavetri degli oblò", "Lavapiatti di piatti già puliti", "Ordinatore di bottoni per colore", "Pettinatore di frange dei tappeti", "Arrotolatore di gomitoli", "Sbrogliatore di lucine di Natale", "Gonfiatore di palloncini a forma di cane", "Raccattapalle del giardino", "Guardalinee del gioco del nascondino", "Cronista della partita a rubabandiera", "Commentatore di corse di biglie", "Capitano della squadra di tiro alla fune", "Campione mondiale di pisolini", "Recordman di salti nelle pozzanghere", "Maestro di capriole", "Istruttore di bolle col chewing-gum", "Allenatore di girandole", "Pilota di monopattini fantasma", "Autista dello scuolabus dei bruchi", "Guidatore di slitte senza neve", "Navigatore di vasche da bagno", "Hostess di voli di aquiloni", "Controllore di volo delle zanzare", "Ammiraglio della flotta di paperelle", "Esploratore del Polo Nord del freezer", "Speleologo dei buchi delle ciambelle", "Alpinista dei divani", "Sommozzatore delle tazze di latte", "Ricercatore di dinosauri nel giardino", "Paleontologo di ossa di pollo", "Chimico di pozioni con lo sciroppo", "Fisico dello stare in equilibrio su una gamba", "Matematico delle caramelle da dividere", "Statistico delle calze bucate", "Filosofo del perché il pane cade dalla parte della marmellata", "Poeta di filastrocche per i lombrichi", "Scrittore di cartoline ai marziani", "Giornalista del giornalino dei gatti", "Fotografo ufficiale di selfie dei criceti", "Regista di film muti di formiche", "Truccatore di zucche di Halloween", "Costumista del carnevale dei ricci", "Scenografo di presepi", "Suggeritore di battute ai pappagalli", "Ventriloquo per peluche timidi", "Imitatore di versi di dinosauro", "Canterino delle docce altrui", "Fischiettatore professionista", "Suonatore di campanelli dei portoni (e poi scappa)", "Batterista di pentole e coperchi", "Violinista per mucche sognatrici", "Pianista per pesci rossi", "Organizzatore di pigiama party", "Animatore di feste per tartarughe", "Wedding planner di matrimoni tra calzini", "Agente immobiliare di casette per uccellini", "Banchiere di salvadanai a forma di maiale", "Cassiere del negozio di caramelle", "Venditore di aria fresca", "Commesso del negozio di abbracci", "Rappresentante di aspirapolvere silenziosi", "Inventore di giochi per giornate di pioggia", "Collaudatore di scivoli d'acqua", "Guardiano dello zoo di pupazzi", "Accalappiacani di cani di peluche", "Portinaio del formicaio", "Sindaco della città dei Lego", "Re dei cuscini del divano"];
const jobOf2=(seed,old)=>{const j=rng(hash(seed+'~job'));return j()<ROLES2.length/(ROLES2.length+69)?ROLES2[Math.floor(j()*ROLES2.length)]:old};
const ROLES4=["Bodyguard dei pasticcini", "Cameriere di un ristorante per lucertole", "Maggiordomo dei gatti di casa", "Portiere d'albergo per farfalle", "Concierge del nido delle rondini", "Giardiniere di prati di moquette", "Potatore di cespugli a forma di dinosauro", "Contadino di campi di popcorn", "Allevatore di coccinelle con più puntini", "Mungitore di mucche al cioccolato", "Apicoltore di api pigre", "Vignaiolo di uva passa", "Raccoglitore di funghi parlanti", "Boscaiolo di stuzzicadenti", "Pescatore di stelle nel laghetto", "Guardiano del semaforo delle formiche", "Vigile urbano dei corridoi", "Carabiniere dei cassetti", "Poliziotto delle caramelle rubate", "Giudice delle gare di smorfie", "Avvocato difensore delle verdure", "Ispettore della pulizia delle orecchie", "Doganiere del confine tra letto e divano", "Esattore di baci della buonanotte", "Ufficiale anagrafe dei peluche", "Archivista di disegni sul frigo", "Segretario del club dei sonnellini", "Presidente del comitato delle merende", "Ministro delle vacanze estive", "Ambasciatore del pianeta Tiramisù", "Astronauta in pensione sulla Luna di formaggio", "Meccanico di dischi volanti", "Benzinaio per razzi giocattolo", "Ingegnere di ponti per lumache", "Muratore di castelli di sabbia", "Geometra di aiuole", "Idraulico dell'acquario", "Imbianchino di arcobaleni sbiaditi", "Tappezziere di case delle bambole", "Falegname di bastoncini dei ghiaccioli", "Fabbro di chiavi di casa delle fate", "Orologiaio di clessidre lente", "Gioielliere di conchiglie", "Restauratore delle barzellette del nonno", "Collezionista di tappi di bottiglia", "Numismatico di monete di cioccolato", "Filatelico di francobolli leccati", "Antiquario di giocattoli del nonno", "Rigattiere di calzini singoli", "Riparatore di cerniere che si incastrano", "Aggiustatore di occhiali storti", "Raddrizzatore di forchette piegate", "Smacchiatore di macchie di gelato", "Lavandaio di mantelline dei supereroi", "Asciugatore di capelli dei leoni", "Stilista di pigiami", "Modello per cataloghi di pantofole", "Indossatore di cappelli buffi", "Truccatore per clown timidi", "Parrucchiere per barboncini", "Tatuatore di adesivi", "Maestro di danza per elefanti", "Coreografo di stormi di uccelli", "Istruttore di nuoto per sassi", "Allenatore di ping pong per polipi", "Arbitro di battaglie di cuscini", "Commissario tecnico della nazionale di nascondino", "Giocatore professionista di campana", "Campione di lancio del calzino", "Tifoso ufficiale delle squadre che perdono", "Mascotte della squadra di bocce", "Telegiornalista delle notizie dal giardino", "Meteorologo che sbaglia sempre (ma sorride)", "Inviato speciale nel frigorifero", "Critico gastronomico di merendine", "Recensore di parchi giochi", "Scrittore di biglietti dei cioccolatini", "Inventore di parole nuove", null, "Traduttore dal miagolio", "Interprete per le conversazioni tra cani", "Logopedista dei pappagalli", "Insegnante di matematica per pecore", "Professore di storia dei dinosauri", "Maestro di ricreazione", "Bidello della scuola dei mostri", "Preside della scuola di magia per principianti", "Rettore dell'università del gioco", "Bibliotecario che legge ad alta voce", "Custode del museo dei calzini", "Guida del museo delle cose perse", "Cassiere del cinema dei cartoni animati", "Proiezionista di film sul soffitto", "Tecnico delle luci delle lucciole", "Fonico dei concerti dei grilli", "Produttore discografico di ninne nanne", "Manager di band di gattini", "Accordatore di arpe per angeli distratti", "Costruttore di flauti con le cannucce", "Inventore della scarpa che si allaccia da sola"];
const jobOf3=(seed,old)=>{const pre=jobOf2(seed,old),j=rng(hash(seed+'~job3'));return j()<ROLES3.length/(ROLES3.length+149)?ROLES3[Math.floor(j()*ROLES3.length)]:pre};
const jobOf=(seed,old)=>{const pre=jobOf3(seed,old),j=rng(hash(seed+'~job4'));return j()<ROLES4.length/(ROLES4.length+249)?ROLES4[Math.floor(j()*ROLES4.length)]||pre:pre}; // null = lavoro tolto: resta quello di prima, gli altri non cambiano
const ROLES=['Riordina le email','Sorveglia il frigo','Annaffia le piante','Ricorda i compleanni','Conta le pecore','Ritrova i calzini spariti','Scrive la lista della spesa','Fa il backup alle 3 di notte','Traduce le bollette','Spegne le luci dimenticate','Tiene in ordine il calendario','Scalda il caffè',
'Assaggiatore ufficiale di biscotti','Districa i fili delle cuffie','Cerca il telecomando nel divano','Accompagna i calzini in lavatrice','Fa il solletico alle nuvole','Sveglia i girasoli al mattino','Lucida le stelle cadenti','Pettina i gatti spettinati','Conta le briciole sul tavolo','Fa le bolle di sapone in riunione','Archivia gli sbadigli','Custode delle chiavi perse','Massaggiatore di cuscini','Collaudatore di pozzanghere','Ispettore delle pantofole','Allenatore di lumache','Insegna a fischiare ai bollitori','Doppiatore di starnuti','Trova sempre il parcheggio','Rimbocca le coperte ai calzini',
'Annusa le torte prima che escano dal forno','Ripara gli ombrelli girati dal vento','Sorride ai lunedì','Fa compagnia alle lavatrici','Dà i nomi alle nuvole','Raccoglie i sogni dimenticati','Mette in fila i pastelli','Organizza feste per i bruchi','Consola i palloncini sgonfi','Imita il rumore del frigorifero','Regista di ombre cinesi','Pilota di carrelli della spesa','Riordina le stelle nel cielo','Saluta i piccioni uno per uno','Prepara il tè per i fantasmi','Tiene il tempo per i grilli','Scioglie i nodi delle scarpe','Allarga i maglioni ristretti','Cerca la fine dell\'arcobaleno','Fa la guardia all\'ultimo biscotto','Corregge i compiti dei pappagalli','Gonfia le ciambelle da piscina','Ritrova il tappo della penna','Spiega le barzellette ai pinguini','Abbraccia i cactus (con cautela)','Misura la morbidezza dei cuscini','Ripara i sogni rotti','Addestra le zanzare a stare lontane','Accorda i campanelli delle biciclette','Cuoco di pancake a forma di mostro','Scaccia i mostri sotto il letto (per lavoro)','Postino delle lettere a Babbo Natale','Annaffia i cactus di plastica','Cronometra le lumache','Tiene il conto dei salti dei canguri','Riscalda i piedi freddi','Bibliotecario di fumetti'];
// ---- maschile e femminile: titolo, soprannome, qualità e lavoro si accordano col nome ----
// il nome vero e proprio (la parte inventata) decide: se finisce in -a è femminile
const PRE_MF=[['Sir','Lady'],['Messer','Madama'],['Capitan','Capitana'],['Dottor','Dottoressa'],['Barone','Baronessa'],['Zio','Zia'],['Nonno','Nonna'],['Professor','Professoressa'],['Mister','Miss'],['Conte','Contessa'],['Don','Donna'],['Lord','Lady'],['Maestro','Maestra'],['Principe','Principessa'],['Cavalier','Dama']];
const SUR_F={Primo:'Prima',Terzo:'Terza',Quarto:'Quarta',Zampettoso:'Zampettosa',Brontolone:'Brontolona',Mollicone:'Mollicona',Pantofolino:'Pantofolina',Pasticcino:'Pasticcina',Spazzolino:'Spazzolina',Fagiolino:'Fagiolina',Biscottino:'Biscottina',Zuccherino:'Zuccherina',Pigiamino:'Pigiamina'};
const SUR_M=Object.fromEntries(Object.entries(SUR_F).map(([a,b])=>[b,a]));
const NAME_M=['luca','andrea','nicola','mattia','elia','enea','battista','tobia','gianluca','giosuè','zaccaria','geremia','isaia','santa'];
const NAME_F=['beatrice','adele','irene','agnese','alice','matilde','rachele','noemi','ester','carmen','miriam','nicole','chloe','zoe','desirée','margherite','giulie','cloe','ines','iris','ruth','ingrid','lucy','emily','sophie','vivien','nives','clarice','berenice','eunice','geltrude','gertrude','elisabeth'];
function splitName(n){const w=n.trim().split(/\s+/);let pre='';
  if(w[0]==='Sua'&&w[1]==='Morbidezza'){pre='Sua Morbidezza';w.splice(0,2)}
  else if(w.length>1&&PRE_MF.some(p=>p.includes(w[0]))){pre=w.shift()}
  return[pre,w]}
function isFem(n){if(!n)return false;const [pre,w]=splitName(n),core=(w[0]||'').toLowerCase();
  if(!core){const p=PRE_MF.find(p=>p.includes(pre));return!!p&&p[1]===pre&&p[0]!==pre}
  if(NAME_M.includes(core))return false;if(NAME_F.includes(core))return true;
  return /a$/.test(core)}
// rimette d'accordo titolo e soprannome col nome ("Pomzoletta Quarto" → "Pomzoletta Quarta")
function fixName(n){if(!n)return n;const [pre,w]=splitName(n);if(!w.length)return n;const fem=isFem(w.join(' '));
  let p=pre;if(pre&&pre!=='Sua Morbidezza'){const m=PRE_MF.find(x=>x.includes(pre));if(m)p=fem?m[1]:(m[0]===pre||m[1]===pre?m[0]:pre)}
  const out=w.map((x,i)=>i===0?x:(fem?SUR_F[x]:SUR_M[x])||x);
  return(p?p+' ':'')+out.join(' ')}
// qualità e lavori al femminile
const KEEP_F=['Ficcanaso','Spazzacamino','Capotreno','Fabbro','Maggiordomo','Recensore','Revisore','Ingegnere','Carabiniere'];
const WORD_F={Pastore:'Pastora',Professore:'Professoressa',Campione:'Campionessa',Poeta:'Poetessa',Re:'Regina',Recordman:'Recordwoman',Dottore:'Dottoressa',segreto:'segreta',cioccolatiere:'cioccolatiera',Generoso:'Generosa',Allegro:'Allegra',Regale:'Regale',Ingenuo:'Ingenua',Ventriloquo:'Ventriloqua',tecnico:'tecnica',gastronomico:'gastronomica',discografico:'discografica'};
const femWord=w=>WORD_F[w]||(KEEP_F.includes(w)?w:/tore$/.test(w)?w.slice(0,-4)+'trice':/iere$/.test(w)?w.slice(0,-1)+'a':/one$/.test(w)&&w.length>4?w.slice(0,-1)+'a':/[^aeiou]o$/.test(w)||/io$/.test(w)?w.slice(0,-1)+'a':w);
const femTrait=t=>t.split(' ').map(femWord).join(' ');
// nel lavoro si accordano solo la prima parola e l'aggettivo che la segue subito
const femRole=r=>{const w=r.split(' ');w[0]=femWord(w[0]);if(w[1]&&WORD_F[w[1]])w[1]=WORD_F[w[1]];return w.join(' ')};
const agree=(m,n)=>isFem(n)?{traits:m.traits.map(femTrait),role:femRole(m.role)}:{traits:m.traits,role:m.role};

// cappelli in 3D: da festa (cono a righe) e, nel periodo di Natale, da Babbo Natale
const XMAS=(()=>{const q=location.search;if(/[?&]festa\b/.test(q))return false;if(/[?&]natale\b/.test(q))return true;const d=new Date(),m=d.getMonth();return m===11||(m===0&&d.getDate()<=6)})();
// nel periodo di Natale metà dei cappelli sono natalizi e metà da festa (sempre gli stessi per ogni mostro)
const santa=seed=>XMAS&&rng(hash(seed+'~xmas'))()<.5;
function hatArt(id,hue,stripe,xm){
  if(xm){
    // cappello rosso morbido che ricade di lato, bordo e pompon di pelliccia bianca
    return`<defs><radialGradient id="${id}hr" cx=".3" cy=".25" r=".95"><stop offset="0" stop-color="hsl(2 85% 62%)"/><stop offset=".55" stop-color="hsl(357 80% 47%)"/><stop offset="1" stop-color="hsl(350 75% 30%)"/></radialGradient>
<linearGradient id="${id}hw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="hsl(40 35% 94%)"/><stop offset="1" stop-color="hsl(32 22% 76%)"/></linearGradient>
<radialGradient id="${id}hp" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="hsl(40 30% 94%)"/><stop offset="1" stop-color="hsl(35 20% 78%)"/></radialGradient>
<filter id="${id}hf" x="-20%" y="-30%" width="140%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="3.2" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="${id}hb" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter></defs>
<ellipse cx="0" cy="1" rx="26" ry="5" fill="#000" opacity=".16" filter="url(#${id}hb)"/>
<path d="M-23,-9 C-22,-38 -6,-60 13,-63 C27,-65 36,-55 39,-43 C35,-48 29,-50 24,-46 C19,-38 22,-22 23,-9Z" fill="url(#${id}hr)"/>
<path d="M-15,-16 C-13,-36 -3,-52 10,-57" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".28"/>
<path d="M24,-46 C19,-38 22,-22 23,-9 L15,-9 C15,-22 14,-36 24,-46Z" fill="hsl(350 70% 25%)" opacity=".35"/>
<g filter="url(#${id}hf)"><path d="M-21,-18 C-8,-21 8,-21 21,-18 C30,-17 31,-1 21,0 C8,2 -8,2 -21,0 C-31,-1 -30,-17 -21,-18Z" fill="url(#${id}hw)"/><circle cx="39" cy="-42" r="9.5" fill="url(#${id}hp)"/></g>`;
  }
  const L=l=>`hsl(${hue} 85% ${l}%)`;
  // cono con la base curva, righe che seguono la curvatura, luce da sinistra e pompon sferico
  const band=y=>{const w=25*(1+y/62)-1;return`M${f(-w)},${y} Q0,${f(y+w*.3)} ${f(w)},${y}`};
  return`<defs><linearGradient id="${id}hc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${L(76)}"/><stop offset=".42" stop-color="${L(62)}"/><stop offset="1" stop-color="${L(42)}"/></linearGradient>
<linearGradient id="${id}hs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
<radialGradient id="${id}hp" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="hsl(${hue} 30% 95%)"/><stop offset="1" stop-color="hsl(${hue} 15% 78%)"/></radialGradient>
<clipPath id="${id}hk"><path d="M-25,0 Q0,7.5 25,0 L1.6,-60.5 Q0,-63 -1.6,-60.5Z"/></clipPath>
<filter id="${id}hb" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter></defs>
<ellipse cx="0" cy="3" rx="24" ry="5" fill="#000" opacity=".16" filter="url(#${id}hb)"/>
<g clip-path="url(#${id}hk)"><rect x="-26" y="-64" width="52" height="72" fill="url(#${id}hc)"/>
<path d="${band(-18)}" stroke="${stripe}" stroke-width="5.5" fill="none"/><path d="${band(-40)}" stroke="${stripe}" stroke-width="5" fill="none"/>
<rect x="-26" y="-64" width="52" height="72" fill="url(#${id}hs)"/>
<path d="M-25,0 Q0,7.5 25,0" stroke="#000" stroke-opacity=".12" stroke-width="3" fill="none"/></g>
<path d="M-15,-6 L-4,-48" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".35"/>
<circle cy="-65" r="9.5" fill="url(#${id}hp)"/><circle cx="-3" cy="-68" r="2.6" fill="#fff" opacity=".9"/>`;
}
function monster(seed,live){
  const r=rng(hash(seed)),R=(a,b)=>a+r()*(b-a),pick=a=>a[Math.floor(r()*a.length)],ch=p=>r()<p;
  const id='m'+(++uid),cx=200,cy=222;
  let Rad=R(88,108),sx=R(.84,1.12),sy=R(.84,1.06);
  let kind=pick(['blob','blob','flower','round','bean','flower']);
  const H=[];
  if(kind==='flower')H.push([Math.floor(R(4,8)),R(.07,.13),R(0,6.3)]);
  if(kind==='bean')H.push([2,R(.06,.1),R(0,6.3)]);
  for(let i=0;i<(kind==='round'?1:2);i++)H.push([Math.floor(R(2,5)),R(.015,kind==='blob'?.085:.035),R(0,6.3)]);
  // forme più tonde (da dicembre 2026): blob meno bitorzoluti; i mostri già in squadra restano com'erano
  const r5=!(typeof OLD5!=='undefined'&&OLD5.has(seed));
  const r6=!(typeof OLD6!=='undefined'&&OLD6.has(seed));
  const r7=!(typeof OLD7!=='undefined'&&OLD7.has(seed));
  const r8=!(typeof OLD8!=='undefined'&&OLD8.has(seed));
  if(r5&&kind==='blob')for(const h of H){h[0]=Math.min(h[0],3);h[1]*=.42}
  const v=rng(hash(seed+'~v2')),V=(a,b)=>a+v()*(b-a),vpick=a=>a[Math.floor(v()*a.length)];
  let shape=()=>1;
  if(v()<.5){
    kind=vpick(['nuvola','goccia','pagnotta','stella','uovo','fantasmino']);
    H.length=0;H.push([Math.floor(V(2,4)),V(.008,.025),V(0,6.3)]);
    const k=Math.floor(V(5,8)),n=V(3.2,5),kg=Math.floor(V(9,14)),ks=v()<.5?5:6;
    shape={
      nuvola:t=>.9+.17*Math.abs(Math.sin(k*t/2)),
      goccia:t=>.95+.5*Math.max(0,-Math.sin(t))**5,
      pagnotta:t=>.9/(Math.abs(Math.cos(t))**n+Math.abs(Math.sin(t))**n)**(1/n),
      stella:t=>.95+.2*Math.sin(ks*t+Math.PI/2+ks*Math.PI/2),
      uovo:t=>1+.13*Math.sin(t),
      fantasmino:t=>Math.sin(t)>0?1+.08*Math.sin(t)*Math.sin(kg*t):1
    }[kind];
  }
  const v3=rng(hash(seed+'~v3')),V3=(a,b)=>a+v3()*(b-a);
  let prof=null,bend=0,tilt=0;
  if(v3()<.25){
    kind=['salsiccia','colonna','pera','banana','bruco','zucchina'][Math.floor(v3()*6)];
    H.length=0;H.push([Math.floor(V3(2,4)),V3(.006,.016),V3(0,6.3)]);
    const se=n=>t=>1/(Math.abs(Math.cos(t))**n+Math.abs(Math.sin(t))**n)**(1/n),n=V3(2.3,3.2),kb=Math.floor(V3(4,7))*2+1;
    if(kind==='salsiccia'||kind==='bruco'){Rad=Math.min(Rad,V3(88,96));sx=V3(1.3,1.42);sy=V3(.7,.8)}
    else{Rad=Math.min(Rad,V3(94,100));sx=V3(.76,.88);sy=V3(1.26,1.34)}
    shape={salsiccia:se(n),colonna:se(n),zucchina:se(n*.85),pera:()=>1,banana:se(2.2),
      bruco:t=>se(n)(t)*(Math.sin(t)<0?1+.2*Math.abs(Math.sin(kb*t/2))*-Math.sin(t):1)}[kind];
    if(kind==='pera')prof=y=>.66+.42*((y+1)/2)**.9;
    if(kind==='banana')bend=V3(.22,.3)*(v3()<.5?-1:1);
    if(kind==='zucchina')tilt=V3(.12,.2)*(v3()<.5?-1:1);
  }
  const v4=rng(hash(seed+'~v4'));
  if(!(typeof OLDT!=='undefined'&&OLDT.has(seed))&&v4()<.15&&v4()<.5){
    kind='budino';prof=null;bend=0;tilt=0;
    H.length=0;H.push([Math.floor(2+v4()*2),.005+v4()*.008,v4()*6.3]);
    const se=n=>t=>1/(Math.abs(Math.cos(t))**n+Math.abs(Math.sin(t))**n)**(1/n);
    Rad=Math.min(Rad,96+v4()*6);sx=1.06+v4()*.1;sy=.9+v4()*.08;const fl=se(3+v4());
    shape=t=>Math.sin(t)>0?fl(t):1;prof=y=>.74+.3*((y+1)/2)**1.2;
  }
  const rad=t=>Rad*(1+H.reduce((s,[k,a,p])=>s+a*Math.sin(k*t+p),0))*shape(t);
  const pt=t=>{const y=Math.sin(t);let x=Math.cos(t)*rad(t)*sx*(prof?prof(y):1)+bend*Rad*(y*y-.4),yy=y*rad(t)*sy;
    if(tilt){const c=Math.cos(tilt),s=Math.sin(tilt);[x,yy]=[x*c-yy*s,x*s+yy*c]}return[cx+x,cy+yy]};
  const N=['flower','nuvola','stella','fantasmino','salsiccia','colonna','pera','banana','bruco','zucchina','budino'].includes(kind)?80:36,body=smooth([...Array(N)].map((_,i)=>pt(i/N*Math.PI*2)));
  const top=pt(-Math.PI/2)[1],bot=pt(Math.PI/2)[1],W=Rad*sx;

  const h1=Math.floor(R(0,360)),h2=(h1+(ch(.5)?1:-1)*R(25,70)+360)%360,s=Math.floor(R(68,92));
  const light=`hsl(${h1} ${s}% 82%)`,mid=`hsl(${h1} ${s}% 64%)`,edge=`hsl(${f(h2)} ${s}% 56%)`,dark=`hsl(${f(h2)} 50% 30%)`,acc=`hsl(${(h1+170)%360} 85% 62%)`;
  const fur0=ch(.3),wob0=fur0?0:R(0,9)*(r5?.25:1),nseed=Math.floor(R(1,999));
  // dai mostrini nuovi: 4 su 10 pelosi
  let fur=fur0?1:0,wob=wob0;
  if(r6){const u=rng(hash(seed+'~v6'))();fur=u<.4?1:0;if(!fur&&fur0)wob=rng(hash(seed+'~v6w'))()*9*.25}

  let topX=ch(.62)?pick(['ears','horns','antennae','leaf','tuft','ears']):null;
  const botX=ch(.5)?pick(['legs','tentacles','legs']):null;
  const arms=ch(.3);
  const ar=rng(hash(seed+'~acc')),A=(a,b)=>a+ar()*(b-a);
  let extra=ar()<.45?['festa','fiocco','corona','occhiali','baffi','ali','coda'][Math.floor(ar()*7)]:null;
  if(extra==='baffi')extra=null;
  if(['festa','fiocco','corona'].includes(extra))topX=null;
  // dai mostrini nuovi, rari: cappello da cuoco e scarpe da ginnastica (generatore a parte, il resto non cambia)
  const v8=rng(hash(seed+'~v8')),A2=(a,b)=>a+v8()*(b-a),chef=r8&&v8()<.03,snk=r8&&v8()<.12;
  if(chef){topX=null;if(['festa','fiocco','corona'].includes(extra))extra=null}
  let back='',front='';
  const g=`url(#${id}c)`;
  if(topX==='ears'){const ry=Rad*R(.42,.6),rx=Rad*R(.14,.2);for(const k of[-1,1]){const [x,y]=pt(-Math.PI/2+k*R(.32,.5)),d=k*R(6,24),ex=x+k*ry*.25,ey=y-ry*.7;
    back+=`<ellipse cx="${f(ex)}" cy="${f(ey)}" rx="${f(rx)}" ry="${f(ry)}" fill="${g}" transform="rotate(${f(d)} ${f(ex)} ${f(ey)})"/><ellipse cx="${f(ex)}" cy="${f(ey+ry*.1)}" rx="${f(rx*.45)}" ry="${f(ry*.65)}" fill="hsl(335 85% 82%)" opacity=".85" transform="rotate(${f(d)} ${f(ex)} ${f(ey)})"/>`}}
  if(topX==='horns'){const h=R(28,44),w=R(10,15);for(const k of[-1,1]){const [x,y]=pt(-Math.PI/2+k*R(.4,.6));
    back+=`<path d="M${f(x-w)},${f(y+10)} L${f(x+w)},${f(y+10)} L${f(x+k*w)},${f(y-h)}Z" fill="hsl(45 80% 92%)" stroke="hsl(45 80% 92%)" stroke-width="9" stroke-linejoin="round"/>`}}
  if(topX==='antennae'){const L=R(42,62);for(const k of[-1,1]){const [x,y]=pt(-Math.PI/2+k*R(.25,.4)),tx=x+k*R(12,30),ty=y-L;
    back+=`<path d="M${f(x)},${f(y+8)} Q${f(x)},${f(ty+10)} ${f(tx)},${f(ty)}" stroke="${dark}" stroke-width="7.5" fill="none" stroke-linecap="round"/><circle cx="${f(tx)}" cy="${f(ty)}" r="11" fill="${acc}"/>`}}
  if(topX==='leaf'){const lx=cx+R(-10,10);back+=`<path d="M${f(lx)},${f(top+8)} q2,-14 -2,-26" stroke="hsl(25 45% 30%)" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    front+=`<ellipse cx="${f(lx+16)}" cy="${f(top-16)}" rx="17" ry="8" fill="hsl(105 55% 48%)" transform="rotate(-28 ${f(lx+16)} ${f(top-16)})"/>`}
  if(topX==='tuft'){const y0=top-R(22,40),x0=cx-R(30,50),a=R(7,11);let d=`M${f(x0)},${f(y0)}`;for(let i=0;i<4;i++)d+=` q12,${i%2?a*2:-a*2} 24,0`;front+=`<path d="${d}" stroke="#151515" stroke-width="7" fill="none" stroke-linecap="round"/>`}
  if(botX==='legs'){const L=R(26,44),sw=R(9,14),gx=W*R(.2,.36);for(const k of[-1,1]){const x=cx+k*gx;
    back+=`<path d="M${f(x)},${f(bot-20)} L${f(x)},${f(bot+L)}" stroke="${dark}" stroke-width="${f(sw*1.35)}" stroke-linecap="round"/>${snk?`<g transform="translate(${f(x)} ${f(bot+L+3)}) scale(${f(k*sw/11)} ${f(sw/11)})"><path d="M-12,-10 C-12,-18 4,-18 8,-10 C16,-8 24,-4 24,3 L-14,3 C-16,0 -15,-6 -12,-10Z" fill="#fbfaf7"/><path d="M-15,1 L25,1 L25,6 Q25,9 21,9 L-12,9 Q-15,9 -15,6Z" fill="${acc}"/><path d="M-2,-12 L6,-6 M-6,-10 L3,-4" stroke="${acc}" stroke-width="2" stroke-linecap="round"/></g>`:`<ellipse cx="${f(x+k*7)}" cy="${f(bot+L+2)}" rx="${f(sw*1.35)}" ry="${f(sw*.78)}" fill="${dark}"/>`}`}}
  if(botX==='tentacles'){const n=Math.floor(R(3,6)),L=R(34,52);for(let i=0;i<n;i++){const x=cx+(i-(n-1)/2)*W*.9/n,a=R(6,10)*(i%2?1:-1);
    back+=`<path d="M${f(x)},${f(bot-24)} q${f(a)},${f(L*.4)} 0,${f(L*.7)} t0,${f(L*.6)}" stroke="hsl(${(h1+15)%360} 80% 70%)" stroke-width="8" fill="none" stroke-linecap="round"/>`}}
  if(arms){const up=ch(.5);for(const k of[-1,1]){const [x,y]=pt(k>0?.15:Math.PI-.15),ex=x+k*R(26,40),ey=y+(up?-R(20,40):R(14,30));
    back+=`<path d="M${f(x-k*10)},${f(y)} Q${f(x+k*20)},${f(y)} ${f(ex)},${f(ey)}" stroke="${dark}" stroke-width="11.5" fill="none" stroke-linecap="round"/><circle cx="${f(ex)}" cy="${f(ey)}" r="9.5" fill="${dark}"/>`}}

  if(extra==='festa'){const x=cx+A(-20,20),d=A(-16,16),c=`hsl(${(h1+150)%360} 85% 62%)`;
    front+=`<g transform="translate(${f(x)} ${f(top+12)}) rotate(${f(d)})">${hatArt(id,(h1+150)%360,'rgba(255,255,255,.92)',santa(seed))}</g>`}
  if(extra==='fiocco'){const [x,y]=pt(-Math.PI/2+(ar()<.5?-1:1)*A(.35,.6)),c=`hsl(${A(330,360)|0} 85% 64%)`,d=A(-20,20);
    // fiocco in 3D: anse gonfie con la piega interna, codine che pendono, nodo lucido
    const hb=+c.slice(4).split(' ')[0],hk=A(330,360)|0;
    front+=`<defs><radialGradient id="${id}bl" cx=".4" cy=".25" r=".9"><stop offset="0" stop-color="hsl(${hb} 95% 80%)"/><stop offset=".5" stop-color="hsl(${hb} 85% 63%)"/><stop offset="1" stop-color="hsl(${hb} 75% 44%)"/></radialGradient><radialGradient id="${id}bk" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="hsl(${hk} 90% 72%)"/><stop offset="1" stop-color="hsl(${hk} 78% 40%)"/></radialGradient></defs>
<g transform="translate(${f(x)} ${f(y+6)}) rotate(${f(d)})"><path d="M-3,3 C-8,14 -14,22 -19,30 L-12,29 L-9,35 C-5,24 -1,14 2,5Z" fill="hsl(${hb} 75% 50%)"/><path d="M3,3 C8,14 13,22 17,31 L10,29 L7,35 C4,24 1,14 -2,5Z" fill="hsl(${hb} 80% 56%)"/>
<path d="M0,0 C-18,-24 -40,-8 -32,8 C-26,20 -10,8 0,0Z" fill="url(#${id}bl)"/><path d="M0,0 C18,-24 40,-8 32,8 C26,20 10,8 0,0Z" fill="url(#${id}bl)"/>
<path d="M-2,0 C-10,-6 -20,-6 -25,2 C-18,0 -10,2 -2,3Z" fill="hsl(${hb} 70% 38%)" opacity=".55"/><path d="M2,0 C10,-6 20,-6 25,2 C18,0 10,2 2,3Z" fill="hsl(${hb} 70% 38%)" opacity=".55"/>
<path d="M-10,-5 C-15,-10 -22,-10 -26,-4" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".55"/><path d="M10,-5 C15,-10 22,-10 26,-4" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".4"/>
<rect x="-7.5" y="-8" width="15" height="16" rx="6" fill="url(#${id}bk)"/><ellipse cx="-2.5" cy="-3.5" rx="2.6" ry="2" fill="#fff" opacity=".7"/></g>`}
  if(extra==='corona'){const y=top+10,x=cx+A(-8,8),c='hsl(45 95% 58%)';
    // corona in 3D: oro con riflessi metallici, fascia in rilievo, perle sulle punte e gemme sfaccettate
    const gh=(h1+180)%360;
    front+=`<defs><linearGradient id="${id}cg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="hsl(42 90% 44%)"/><stop offset=".22" stop-color="hsl(48 100% 74%)"/><stop offset=".45" stop-color="hsl(45 95% 56%)"/><stop offset=".7" stop-color="hsl(50 100% 80%)"/><stop offset="1" stop-color="hsl(38 85% 38%)"/></linearGradient><linearGradient id="${id}cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(50 100% 78%)"/><stop offset=".5" stop-color="hsl(44 95% 52%)"/><stop offset="1" stop-color="hsl(36 85% 34%)"/></linearGradient><radialGradient id="${id}cp" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="hsl(50 100% 92%)"/><stop offset=".6" stop-color="hsl(46 95% 60%)"/><stop offset="1" stop-color="hsl(38 85% 36%)"/></radialGradient><radialGradient id="${id}cj" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="hsl(${gh} 95% 82%)"/><stop offset=".45" stop-color="hsl(${gh} 85% 56%)"/><stop offset="1" stop-color="hsl(${gh} 80% 30%)"/></radialGradient></defs>
<g transform="translate(${f(x)} ${f(y)}) rotate(${f(A(-10,10))})"><path d="M-30,0 L-30,-30 L-15,-14 L0,-38 L15,-14 L30,-30 L30,0Z" fill="url(#${id}cg)" stroke="url(#${id}cg)" stroke-width="5" stroke-linejoin="round"/>
<path d="M-26,-4 L-26,-22 M0,-8 L0,-30 M26,-4 L26,-22" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".35"/>
<rect x="-33" y="-11" width="66" height="13" rx="4" fill="url(#${id}cb)"/><path d="M-30,-9 L30,-9" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>
${[[-30,-30],[0,-38],[30,-30]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="5.2" fill="url(#${id}cp)"/><circle cx="${a-1.6}" cy="${b-1.8}" r="1.5" fill="#fff" opacity=".9"/>`).join('')}
${[-19,0,19].map((a,i)=>i===1?`<ellipse cx="0" cy="-4.5" rx="6" ry="5" fill="url(#${id}cj)"/><path d="M-3,-6.5 L-1,-8 L1.5,-7" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".9"/>`:`<circle cx="${a}" cy="-4.5" r="3.4" fill="url(#${id}cj)"/><circle cx="${a-1}" cy="-5.6" r="1" fill="#fff" opacity=".85"/>`).join('')}</g>`}
  if(extra==='ali'){const [x0,y0]=pt(Math.PI+.35),[x1,y1]=pt(-.35),sc=A(.8,1.1)*(sx>1.25?.68:1);
    for(const [k,x,y] of [[-1,x0,y0],[1,x1,y1]])back+=`<path transform="translate(${f(x-k*14)} ${f(y)}) scale(${f(k*sc)} ${f(sc)})" d="M0,0 C18,-46 72,-58 86,-24 C66,-26 62,-6 44,-8 C40,6 20,6 0,0Z" fill="#fff" stroke="${light}" stroke-width="3" stroke-linejoin="round"/>`}
  if(extra==='coda'){const k=ar()<.5?-1:1,[x,y]=pt(k>0?.55:Math.PI-.55),ex=x+k*62,ey=y-46;
    // dai mostrini nuovi la coda va dietro a braccia e gambe
    const ta=`<path d="M${f(x-k*12)},${f(y)} C${f(x+k*44)},${f(y+18)} ${f(x+k*70)},${f(y-8)} ${f(ex)},${f(ey)}" stroke="${edge}" stroke-width="11.5" fill="none" stroke-linecap="round"/><path d="M${f(ex)},${f(ey+10)} l${f(-k*10)},-8 l${f(k*6)},-14 l${f(k*10)},12Z" fill="${dark}" stroke="${dark}" stroke-width="5" stroke-linejoin="round"/>`;back=r7?ta+back:back+ta}


  if(chef){const x=cx+A2(-6,6),y=top+12,d=A2(-8,8);
    // cappello da cuoco (raro): tre sbuffi bianchi su una fascia con le pieghe
    front+=`<defs><radialGradient id="${id}ch" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#f4f2ee"/><stop offset="1" stop-color="#cfcac2"/></radialGradient></defs><g transform="translate(${f(x)} ${f(y)}) rotate(${f(d)})"><circle cx="-20" cy="-30" r="19" fill="url(#${id}ch)"/><circle cx="20" cy="-30" r="19" fill="url(#${id}ch)"/><circle cx="0" cy="-42" r="23" fill="url(#${id}ch)"/><rect x="-27" y="-24" width="54" height="22" rx="6" fill="url(#${id}ch)"/><path d="M-12,-20 L-12,-6 M0,-20 L0,-6 M12,-20 L12,-6" stroke="#d9d4cb" stroke-width="2" stroke-linecap="round"/><ellipse cx="-8" cy="-50" rx="9" ry="5" fill="#fff" opacity=".9"/></g>`}

  const style=pick(['dot','pill','googly','black','sleepy','happy','googly','dot']);
  const cnt=ch(.76)?2:ch(.5)?1:3;
  let e=Rad*R(.1,.15)*(cnt===1?1.5:cnt===3?.8:1);
  const gap=W*R(.2,.34)*(cnt===3?1.15:1),ey=cy-Rad*sy*R(.06,.28),shift=R(-10,10),lx=R(-1,1),ly=R(-.6,.6);
  const xs=cnt===1?[0]:cnt===2?[-gap,gap]:[-gap,0,gap];
  const pr=rng(hash(seed+'~pup')),pup=pr()<.72?(pr()<.38?'iride':'pupilla'):null;
  const irisC=['hsl(28 60% 38%)','hsl(205 75% 50%)','hsl(140 50% 40%)','hsl(42 85% 50%)','hsl(275 55% 55%)'][Math.floor(pr()*5)];
  const px=lx*e*.36,py=ly*e*.36;
  const dotPup=()=>pup==='iride'
    ?`<circle cx="${f(px)}" cy="${f(py)}" r="${f(e*.6)}" fill="${irisC}"/><circle cx="${f(px)}" cy="${f(py)}" r="${f(e*.32)}" fill="#141414"/><circle cx="${f(px-e*.2)}" cy="${f(py-e*.22)}" r="${f(e*.15)}" fill="#fff"/>`
    :`<circle cx="${f(px)}" cy="${f(py)}" r="${f(e*.5)}" fill="#161616"/><circle cx="${f(px-e*.17)}" cy="${f(py-e*.2)}" r="${f(e*.15)}" fill="#fff"/>`;
  const eye=(i)=>{const k=i===0?-1:1;switch(style){
    case'dot':return`<circle r="${f(e)}" fill="url(#${id}ew)"/>`+(pup?dotPup():'');
    case'pill':{const qx=lx*e*.1,qy=ly*e*.5,inner=pup==='iride'
        ?`<ellipse cx="${f(qx)}" cy="${f(qy)}" rx="${f(e*.36)}" ry="${f(e*.48)}" fill="${irisC}"/><ellipse cx="${f(qx)}" cy="${f(qy)}" rx="${f(e*.2)}" ry="${f(e*.28)}" fill="#141414"/><circle cx="${f(qx-e*.1)}" cy="${f(qy-e*.18)}" r="${f(e*.1)}" fill="#fff"/>`
        :`<ellipse cx="${f(qx)}" cy="${f(qy)}" rx="${f(e*.3)}" ry="${f(e*.42)}" fill="#161616"/><circle cx="${f(qx-e*.1)}" cy="${f(qy-e*.18)}" r="${f(e*.1)}" fill="#fff"/>`;
      return`<g transform="rotate(${cnt===2?k*-12:0})"><rect x="${f(-e*.45)}" y="${f(-e)}" width="${f(e*.9)}" height="${f(e*2)}" rx="${f(e*.45)}" fill="url(#${id}ew)"/>${pup?inner:''}</g>`}
    case'googly':return`<circle r="${f(e*1.15)}" fill="url(#${id}ew)"/><circle cx="${f(lx*e*.45)}" cy="${f(ly*e*.45)}" r="${f(e*.62)}" fill="#161616"/><circle cx="${f(lx*e*.45-e*.2)}" cy="${f(ly*e*.45-e*.22)}" r="${f(e*.18)}" fill="#fff"/>`;
    case'black':return`<circle r="${f(e*.8)}" fill="#161616"/><circle cx="${f(-e*.25)}" cy="${f(-e*.3)}" r="${f(e*.24)}" fill="#fff"/>`;
    case'sleepy':return`<path d="M${f(-e*.7)},0 L${f(e*.7)},${f(e*.08)}" stroke="#fff" stroke-width="${f(e*.38)}" stroke-linecap="round"/>`;
    default:return`<path d="M${f(-e*.7)},${f(e*.25)} Q0,${f(-e*.75)} ${f(e*.7)},${f(e*.25)}" stroke="#1d1d1d" stroke-width="${f(e*.3)}" fill="none" stroke-linecap="round"/>`}};
  const blinks=!['sleepy','happy'].includes(style)&&live,del=f(R(0,4));
  let face=`<g filter="url(#${id}s)">`+xs.map((x,i)=>{const yy=ey-(cnt===3&&i===1?e*.9:0);
    return`<g transform="translate(${f(cx+x+shift)} ${f(yy)})"><g class="eye${blinks?' blink':''}"${blinks?` style="animation-delay:${del}s"`:''}>${eye(i)}</g></g>`}).join('')+'</g>';
  let mouth=pick(['none','none','smile','o','grin','frown','cat','smile']);const mw=Rad*R(.08,.15),my=ey+e*R(1.7,2.4),mx=cx+shift;
  if(v()<.45)mouth=vpick(['dentini','linguaccia','zigzag','zanne','sorrisone','smorfia']);
  const zz=[...Array(7)].map((_,i)=>`${f(mx-mw+i*mw/3)},${f(my+(i%2?mw*.2:-mw*.05))}`).join(' L');
  const ms=`stroke="#2a1520" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  face+={none:'',
    smile:`<path d="M${f(mx-mw)},${f(my)} Q${f(mx)},${f(my+mw*.9)} ${f(mx+mw)},${f(my)}" ${ms}/>`,
    o:`<ellipse cx="${f(mx)}" cy="${f(my+4)}" rx="${f(mw*.4)}" ry="${f(mw*.5)}" fill="#2a1520"/>`,
    grin:`<path d="M${f(mx-mw)},${f(my)} Q${f(mx)},${f(my+mw*1.5)} ${f(mx+mw)},${f(my)}Z" fill="#2a1520" stroke="#2a1520" stroke-width="3" stroke-linejoin="round"/><ellipse cx="${f(mx)}" cy="${f(my+mw*.5)}" rx="${f(mw*.4)}" ry="${f(mw*.2)}" fill="#ff7a8c"/>`,
    frown:`<path d="M${f(mx-mw)},${f(my+mw*.4)} Q${f(mx)},${f(my-mw*.3)} ${f(mx+mw)},${f(my+mw*.4)}" ${ms}/>`,
    cat:`<path d="M${f(mx-mw)},${f(my)} q${f(mw*.5)},${f(mw*.6)} ${f(mw)},0 q${f(mw*.5)},${f(mw*.6)} ${f(mw)},0" ${ms}/>`,
    dentini:`<path d="M${f(mx-mw*.36)},${f(my+mw*.36)} h${f(mw*.72)} v${f(mw*.42)} q0,3 -3,3 h${f(-mw*.72+6)} q-3,0 -3,-3Z M${f(mx)},${f(my+mw*.42)} v${f(mw*.36)}" fill="#fff" stroke="#2a1520" stroke-width="2.5" stroke-linejoin="round"/><path d="M${f(mx-mw)},${f(my)} Q${f(mx)},${f(my+mw*.9)} ${f(mx+mw)},${f(my)}" ${ms}/>`,
    linguaccia:`<path d="M${f(mx-mw*.38)},${f(my+mw*.1)} v${f(mw*.4)} a${f(mw*.38)},${f(mw*.38)} 0 0 0 ${f(mw*.76)},0 v${f(-mw*.4)}Z" fill="#ff7a8c" stroke="#2a1520" stroke-width="3" stroke-linejoin="round"/><path d="M${f(mx)},${f(my+mw*.2)} v${f(mw*.35)}" stroke="#d94b62" stroke-width="2.5" stroke-linecap="round"/><path d="M${f(mx-mw)},${f(my)} Q${f(mx)},${f(my+mw*.35)} ${f(mx+mw)},${f(my)}" ${ms}/>`,
    zigzag:`<path d="M${zz}" ${ms}/>`,
    zanne:`<path d="M${f(mx-mw)},${f(my)} Q${f(mx)},${f(my+mw*1.3)} ${f(mx+mw)},${f(my)}Z" fill="#2a1520" stroke="#2a1520" stroke-width="3" stroke-linejoin="round"/>${[-1,1].map(k=>`<path d="M${f(mx+k*mw*.55-mw*.15)},${f(my+1)} L${f(mx+k*mw*.55+mw*.15)},${f(my+1)} L${f(mx+k*mw*.5)},${f(my+mw*.45)}Z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`).join('')}`,
    sorrisone:`<path d="M${f(mx-mw*1.25)},${f(my)} Q${f(mx)},${f(my+mw*1.9)} ${f(mx+mw*1.25)},${f(my)}Z" fill="#2a1520" stroke="#2a1520" stroke-width="3" stroke-linejoin="round"/><path d="M${f(mx-mw*1.05)},${f(my+2)} L${f(mx+mw*1.05)},${f(my+2)} Q${f(mx+mw*.8)},${f(my+mw*.32)} ${f(mx+mw*.7)},${f(my+mw*.32)} L${f(mx-mw*.7)},${f(my+mw*.32)} Q${f(mx-mw*.8)},${f(my+mw*.32)} ${f(mx-mw*1.05)},${f(my+2)}Z" fill="#fff"/><ellipse cx="${f(mx)}" cy="${f(my+mw*.68)}" rx="${f(mw*.45)}" ry="${f(mw*.2)}" fill="#ff7a8c"/>`,
    smorfia:`<path d="M${f(mx-mw*.85)},${f(my+mw*.15)} Q${f(mx+mw*.2)},${f(my+mw*.4)} ${f(mx+mw)},${f(my-mw*.25)}" ${ms}/>`}[mouth];
  if(ch(.4)){const cxk=(cnt===1?e*1.1:gap)+e*.9;for(const k of[-1,1])face+=`<ellipse cx="${f(mx+k*cxk)}" cy="${f(my-2)}" rx="${f(e*.7)}" ry="${f(e*.42)}" fill="hsl(338 90% 80%)" opacity=".82"/>`}

  if(extra==='occhiali'){const rr=e*(style==='googly'?1.75:1.6),ps=xs.map((x,i)=>[cx+x+shift,ey-(cnt===3&&i===1?e*.9:0)]),fc=ar()<.5?'#1d1d1d':`hsl(${(h1+180)%360} 70% 40%)`;
    face+=`<g fill="none" stroke="${fc}" stroke-width="5">${ps.map(([x,y])=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="#fff" fill-opacity=".18"/>`).join('')}${ps.slice(1).map(([x,y],i)=>`<path d="M${f(ps[i][0]+rr)},${f(ps[i][1]-2)} Q${f((ps[i][0]+x)/2)},${f(Math.min(y,ps[i][1])-8)} ${f(x-rr)},${f(y-2)}" stroke-linecap="round"/>`).join('')}</g>`}
  const defsArt=`
<radialGradient id="${id}c" cx="${f(R(.32,.6))}" cy="${f(R(.25,.42))}" r=".8"><stop offset="0" stop-color="${light}"/><stop offset=".45" stop-color="${mid}"/><stop offset="1" stop-color="${edge}"/></radialGradient>
<filter id="${id}w" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency="${fur?.95:.018}" numOctaves="${fur?3:2}" seed="${nseed}" result="n1"/><feDisplacementMap in="SourceGraphic" in2="n1" scale="${fur?9:f(wob)}" xChannelSelector="R" yChannelSelector="G" result="d1"/><feTurbulence type="fractalNoise" baseFrequency="1.6" seed="${nseed+3}" result="n2"/><feDisplacementMap in="d1" in2="n2" scale="${fur?2:3.2}" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="${id}gl" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="2.1" seed="${nseed}"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 7 0 0 0 -3.3"/><feComposite in="SourceGraphic" operator="in"/></filter>
<filter id="${id}gd" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.9" seed="${nseed+7}"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 7 0 0 0 -3.6"/><feComposite in="SourceGraphic" operator="in"/></filter>
<clipPath id="${id}k"><path d="${body}"/></clipPath><filter id="${id}r" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="7"/></filter>
<radialGradient id="${id}ao" cx=".45" cy=".28" r=".85"><stop offset=".5" stop-color="hsl(${f(h2)} ${s}% 26%)" stop-opacity="0"/><stop offset="1" stop-color="hsl(${f(h2)} ${s}% 26%)" stop-opacity=".5"/></radialGradient>
<filter id="${id}v" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="3.5" result="b"/><feDiffuseLighting in="b" surfaceScale="3.2" diffuseConstant="1" lighting-color="#fff" result="d"><feDistantLight azimuth="228" elevation="56"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1="1.2" result="l"/><feSpecularLighting in="b" surfaceScale="3.2" specularConstant=".05" specularExponent="8" lighting-color="#fff" result="s"><feDistantLight azimuth="228" elevation="58"/></feSpecularLighting><feComposite in="l" in2="s" operator="arithmetic" k2="1" k3="1" result="o"/><feTurbulence type="fractalNoise" baseFrequency="2.1" seed="${nseed+5}" result="t"/><feColorMatrix in="t" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 7 0 0 0 -3.5" result="tw"/><feComposite in="tw" in2="o" operator="arithmetic" k2=".16" k3="1" result="o2"/><feComposite in="o2" in2="SourceAlpha" operator="in"/></filter>
`;
  const defsFace=`<radialGradient id="${id}ew" cx=".42" cy=".36" r=".72"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#fff"/><stop offset="1" stop-color="hsl(225 22% 84%)"/></radialGradient><filter id="${id}s" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-opacity=".18"/></filter>`;
  const shY=Math.min(420,(botX==='legs'?bot+48:botX?bot+54:bot)+10);
  const shadow=`<filter id="${id}b" x="-30%" y="-250%" width="160%" height="600%"><feGaussianBlur stdDeviation="6"/></filter><ellipse cx="200" cy="${f(shY)}" rx="${f(W*.75)}" ry="9" fill="#000" opacity=".13" filter="url(#${id}b)"/>`;
  const art=`<g filter="url(#${id}v)">${back}</g><g filter="url(#${id}w)"><path d="${body}" fill="${g}"/><path d="${body}" fill="url(#${id}ao)"/><g clip-path="url(#${id}k)"><path d="${body}" fill="none" stroke="${light}" stroke-width="12" opacity=".22" filter="url(#${id}r)"/></g><path d="${body}" fill="${light}" opacity=".3" filter="url(#${id}gl)"/><path d="${body}" fill="hsl(${f(h2)} 95% 34%)" opacity=".16" filter="url(#${id}gd)"/></g>${front}`;
  const VB='viewBox="0 0 400 430" xmlns="http://www.w3.org/2000/svg"';
  const svg=`<svg ${VB}><defs>${defsArt}${defsFace}</defs>${shadow}${art}${face}</svg>`;

  let name=pick(SYL1)+pick(SYL2);
  {const nr=rng(hash(seed+'~nome')),np=a=>a[Math.floor(nr()*a.length)];
   if(nr()<.35&&/[aeio]$/.test(name))name+=np(SYL3);
   if(nr()<.35)name=np(PREFIX)+' '+name;
   if(nr()<.45)name+=' '+np(SURNAME);}
  name=fixName(name);
  const t1=pick(TRAITS);let t2=pick(TRAITS);if(t2===t1)t2=TRAITS[(TRAITS.indexOf(t1)+3)%TRAITS.length];
  const t0=[t1,t2],r0=jobOf(seed,pick(ROLES)),ag=agree({traits:t0,role:r0},name);
  return{svg,name,traits:ag.traits,role:ag.role,t0,r0,hue:h1};
}
const rand=()=>{let r;do r=Math.random().toString(36).slice(2,8);while(r.length<6||!/\d/.test(r));return r};
return{monster,rand,fixName,agree,setOld:(a,b,c,d,e)=>{OLDT=new Set(a);OLD5=new Set(b||[]);OLD6=new Set(c||[]);OLD7=new Set(d||[]);OLD8=new Set(e||[])}};
}

// disegna i mostri in una WebView e li restituisce come PNG (base64)
async function renderAll(items, old) {
  const wv = new WebView();
  await wv.loadHTML('<html><body></body></html>');
  // l'ultima espressione deve restituire un valore semplice: una Promise darebbe «tipo non supportato»
  const js = `{
  const L=(${LIB.toString()})();
  L.setOld(${JSON.stringify(old.o||old)},${JSON.stringify(old.r||[])},${JSON.stringify(old.p||[])},${JSON.stringify(old.t||[])},${JSON.stringify(old.u||[])});
  const items=${JSON.stringify(items)};
  (async()=>{try{
    const W=${PX},H=Math.round(W*430/400),out=[];
    for(const it of items){
      const seed=it.s||L.rand(),m=L.monster(seed,false);
      const svg=m.svg.replace('<svg ','<svg width="'+W+'" height="'+H+'" ');
      const img=new Image();
      await new Promise((ok,ko)=>{img.onload=ok;img.onerror=()=>ko(new Error('svg '+seed));img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
      const c=document.createElement('canvas');c.width=W;c.height=H;
      const x=c.getContext('2d');x.drawImage(img,0,0,W,H);
      // ritaglia il mostro: via lo spazio vuoto intorno, così nel widget riempie il riquadro
      const d=x.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0;
      for(let y=0;y<H;y++)for(let i=0;i<W;i++)if(d[(y*W+i)*4+3]>60){if(i<x0)x0=i;if(i>x1)x1=i;if(y<y0)y0=y;if(y>y1)y1=y}
      if(x1<x0){x0=0;y0=0;x1=W-1;y1=H-1}
      const side=Math.round(Math.max(x1-x0,y1-y0)*1.06)+2,q=document.createElement('canvas');q.width=q.height=side;
      q.getContext('2d').drawImage(c,x0,y0,x1-x0+1,y1-y0+1,Math.round((side-(x1-x0+1))/2),Math.round((side-(y1-y0+1))/2),x1-x0+1,y1-y0+1);
      const nn=L.fixName(it.n||m.name);out.push({s:seed,n:nn,role:L.agree({traits:m.t0,role:m.r0},nn).role,hue:m.hue,png:q.toDataURL('image/png').split(',')[1]});
    }
    completion(out);
  }catch(e){completion({error:String(e)})}})();
  }
  0;`;
  const res = await wv.evaluateJavaScript(js, true);
  if (!res || res.error) throw new Error(res ? res.error : 'nessun risultato');
  return res;
}

function loadIndex() {
  if (!FM.fileExists(IDX)) return { team: [], random: [] };
  try { return JSON.parse(FM.readString(IDX)); } catch (e) { return { team: [], random: [] }; }
}

async function saveGroup(idx, key, items, old) {
  if (!FM.fileExists(DIR)) FM.createDirectory(DIR, true);
  for (const x of idx[key] || []) { const p = FM.joinPath(DIR, x.file); if (FM.fileExists(p)) FM.remove(p); }
  const out = await renderAll(items, old);
  idx.ver = VER;
  idx[key] = out.map((m, i) => {
    const file = `${key}-${i}-${m.s.replace(/[^a-z0-9]/gi, '_')}.png`;
    FM.write(FM.joinPath(DIR, file), Data.fromBase64String(m.png));
    return { s: m.s, n: m.n, role: m.role, hue: m.hue, file };
  });
  FM.writeString(IDX, JSON.stringify(idx));
  return idx[key].length;
}

async function importTeam(idx) {
  let d;
  try { d = JSON.parse(Pasteboard.paste() || ''); } catch (e) { d = null; }
  if (!d || !d.mostrini || !Array.isArray(d.team)) {
    await say('Appunti vuoti', 'Apri Mostrini casuali, tocca «Esporta» sotto «La tua squadra», poi torna qui e riprova.');
    return;
  }
  let team = d.team.filter(x => x.s && !['ettore','cecilia','babbo natale','omino biscottino'].includes(x.s)); // Ettore, Cecilia, Babbo Natale e l'Omino Biscottino sono disegni: non si ridisegna qui
  if (team.length > MAX_TEAM) team = shuffle(team).slice(0, MAX_TEAM);
  const old = { o: team.filter(x => x.o).map(x => x.s), r: team.filter(x => x.r).map(x => x.s), p: team.filter(x => !x.q).map(x => x.s), t: team.filter(x => !x.t).map(x => x.s), u: team.filter(x => !x.u).map(x => x.s) };
  const n = await saveGroup(idx, 'team', team.map(x => ({ s: x.s, n: x.n })), old);
  await say('Squadra importata', `${n} mostrini pronti per il widget.`);
}

async function newRandom(idx) {
  const n = await saveGroup(idx, 'random', Array.from({ length: N_RANDOM }, () => ({})), []);
  await say('Fatto', `${n} mostrini casuali nuovi.`);
}

async function say(t, m) { const a = new Alert(); a.title = t; a.message = m; a.addAction('OK'); await a.present(); }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function hsl(h, s, l) {
  s /= 100; l /= 100;
  const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const c = n => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)))).toString(16).padStart(2, '0');
  return '#' + c(0) + c(8) + c(4);
}
const INK = Color.dynamic(new Color('#111111'), new Color('#f2f2f2'));
const MUTE = Color.dynamic(new Color('#666666'), new Color('#a3a3a3'));
const PAPER = Color.dynamic(new Color('#f3f3f1'), new Color('#1b1b1b'));

function cell(parent, m, size, withRole) {
  const v = parent.addStack(); v.layoutVertically(); v.centerAlignContent();
  const row = v.addStack(); row.addSpacer();
  const img = row.addImage(FM.readImage(FM.joinPath(DIR, m.file)));
  img.imageSize = new Size(size, size);
  row.addSpacer();
  const tr = v.addStack(); tr.addSpacer();
  const t = tr.addText(m.n); t.font = Font.heavyRoundedSystemFont(size > 100 ? 14 : 12);
  t.textColor = INK; t.lineLimit = 1; t.minimumScaleFactor = 0.6; t.centerAlignText();
  tr.addSpacer();
  if (withRole) {
    const rr = v.addStack(); rr.addSpacer();
    const r = rr.addText(m.role); r.font = Font.systemFont(10); r.textColor = MUTE;
    r.lineLimit = size > 100 ? 1 : 2; r.minimumScaleFactor = 0.7; r.centerAlignText();
    rr.addSpacer();
  }
  return v;
}

function buildWidget(idx, family, param) {
  const w = new ListWidget();
  w.url = APP_URL;
  w.refreshAfterDate = new Date(Date.now() + 30 * 60 * 1000);
  const wantRandom = /casual/i.test(param || '');
  const pool = (!wantRandom && idx.team && idx.team.length) ? idx.team : (idx.random || []);
  if (!pool.length) {
    w.backgroundColor = PAPER;
    const t = w.addText('Apri Scriptable e avvia «Mostrini» per preparare i mostriciattoli.');
    t.font = Font.mediumRoundedSystemFont(13); t.textColor = INK;
    return w;
  }
  const n = family === 'small' ? 1 : family === 'large' ? 6 : 3;
  const picks = shuffle(pool).slice(0, n);
  const h = picks[0].hue || 0;
  const g = new LinearGradient();
  g.colors = [Color.dynamic(new Color(hsl(h, 85, 88)), new Color(hsl(h, 45, 22))), PAPER];
  g.locations = [0, 1];
  w.backgroundGradient = g;
  w.setPadding(10, 10, 10, 10);

  if (family === 'small') {
    w.setPadding(8, 8, 8, 8);
    cell(w, picks[0], 112, true);
  } else if (family === 'large') {
    const head = w.addText(pool === idx.team ? 'La tua squadra' : 'Mostrini casuali');
    head.font = Font.heavyRoundedSystemFont(17); head.textColor = INK;
    w.addSpacer(6);
    for (let r = 0; r < 2; r++) {
      const row = w.addStack(); row.centerAlignContent();
      picks.slice(r * 3, r * 3 + 3).forEach((m, i) => { if (i) row.addSpacer(); cell(row, m, 96, true); });
      if (r === 0) w.addSpacer(8);
    }
    w.addSpacer();
  } else {
    w.addSpacer();
    const row = w.addStack(); row.centerAlignContent();
    picks.forEach((m, i) => { if (i) row.addSpacer(); cell(row, m, 96, false); });
    w.addSpacer();
  }
  return w;
}

// ── avvio ──
const idx = loadIndex();
if (config.runsInWidget) {
  Script.setWidget(buildWidget(idx, config.widgetFamily, args.widgetParameter));
} else {
  try {
    if (idx.ver !== VER && (idx.team || []).length) await say('Widget aggiornato', 'Per avere la squadra più grande nel widget, esporta di nuovo dall\'app e scegli «Importa squadra dagli appunti».');
    if (!(idx.random || []).length || idx.ver !== VER) await saveGroup(idx, 'random', Array.from({ length: N_RANDOM }, () => ({})), []);
    const a = new Alert();
    a.title = 'Mostrini';
    a.message = `Squadra: ${(idx.team || []).length} · Casuali: ${(idx.random || []).length}`;
    a.addAction('Importa squadra dagli appunti');
    a.addAction('Nuovi mostrini casuali');
    a.addAction('Anteprima piccolo');
    a.addAction('Anteprima medio');
    a.addAction('Anteprima grande');
    a.addCancelAction('Chiudi');
    const i = await a.presentSheet();
    if (i === 0) await importTeam(idx);
    else if (i === 1) await newRandom(idx);
    else if (i === 2) await buildWidget(idx, 'small').presentSmall();
    else if (i === 3) await buildWidget(idx, 'medium').presentMedium();
    else if (i === 4) await buildWidget(idx, 'large').presentLarge();
  } catch (e) {
    await say('Qualcosa non va', String(e));
  }
}
Script.complete();

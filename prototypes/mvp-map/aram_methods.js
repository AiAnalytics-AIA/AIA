/* ================= Decisions tab: where Aram's method differs from the old one (12 questions for Aram, 29 Dec 2026) =================
   Adds rows to QUESTIONS and QOPT, so the cards, filters, saving and Session notes of the page work unchanged, and wraps
   qCard to put the two methods and their pictures inside each card. All numbers in the pictures are invented. */
(function(){
const L=(en,cs)=>pickL([en,cs]);
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.s||13}" fill="${o.f||"var(--ink)"}"${o.a?` text-anchor="${o.a}"`:""}${o.b?` font-weight="600"`:""}>${esc(s)}</text>`;
const R=(x,y,w,h,f,o="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${f}" ${o}/>`;
const LN=(x1,y1,x2,y2,c="var(--strong)",o="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.5" ${o}/>`;
const C=(x,y,r,f,o="")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
const P=(d,c,w=2.5,o="")=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${o}/>`;
const OLD="var(--muted)", NEW="var(--signal)", HOT="var(--you)", SOFT="var(--border)", DASH='stroke-dasharray="4 4"';
const svg=(label,body)=>`<svg viewBox="0 0 340 200" role="img" aria-label="${esc(label)}">${body}</svg>`;

/* profiles of the page's own example: A and B share a shape, A and C share a level */
const PROF={A:[90,80,70,40,30],B:[55,45,35,5,0],C:[70,40,90,60,50]};
const profile=(k,c,o)=>P(PROF[k].map((v,i)=>`${i?"L":"M"}${40+i*58},${160-v*1.35}`).join(" "),c,3,o||"")+T(280,Math.min(156,164-PROF[k][4]*1.35),k,{b:1,f:c});
const profBox=LN(34,162,290,162)+LN(34,25,34,162)+T(28,34,"100",{a:"end",s:12,f:OLD})+T(28,164,"0",{a:"end",s:12,f:OLD});
const hill=(x,h,c)=>`<path d="M${x-30},150 C${x-14},150 ${x-12},${150-h} ${x},${150-h} C${x+12},${150-h} ${x+14},150 ${x+30},150 Z" fill="${c}" opacity=".85"/>`;
const barRow=(y,name,w,c,val)=>T(8,y+15,name)+R(70,y,w,20,c)+T(76+w,y+15,val,{b:1});

const ITEMS=[
{id:"Q-AR1",st:"sociomapa",
 q:["When do two points on the map stand close together?","Kdy stojí dva body na mapě blízko sebe?"],
 c:["Agreed on 14 Dec: Aram's rule replaces the old one. Some texts still state the old rule: decision SM1, the Sociomapa step description and the presentation.","Dohodnuto 14. 12.: Aramovo pravidlo nahrazuje staré. Některé texty stále uvádějí staré pravidlo: rozhodnutí SM1, popis kroku Sociomapa a prezentace."],
 o:["Close = the same pattern, even at a different level. A and B rise and fall together, so they stand side by side, although B is about 34 points lower.","Blízko = stejný průběh, i na jiné úrovni. A a B stoupají a klesají spolu, proto stojí vedle sebe, i když je B asi o 34 bodů níž."],
 n:["Close = similar results row by row, so level and pattern count together. Average gap A to C is 24 points, A to B is 34. So A stands next to C.","Blízko = podobné výsledky řádek po řádku, úroveň i průběh dohromady. Průměrný rozdíl A a C je 24 bodů, A a B 34. Proto A stojí vedle C."],
 w:["On the old map a strong and a weak option can look like twins. For choosing an option, the level matters.","Na staré mapě mohou silná a slabá možnost vypadat jako dvojčata. Při výběru možnosti na úrovni záleží."],
 a:[["a","Rewrite the remaining texts to Aram's rule","Přepsat zbývající texty na Aramovo pravidlo"],["b","Keep both rules, each map names its own","Nechat obě pravidla, každá mapa uvede své"]],
 fo:()=>svg(L("Old rule: A and B have the same shape and count as close","Staré pravidlo: A a B mají stejný tvar a berou se jako blízké"),profBox+profile("C","var(--strong)",'opacity=".45"')+profile("A",HOT)+profile("B",HOT)+T(160,186,L("A and B: close (same shape)","A a B: blízko (stejný tvar)"),{a:"middle",b:1})),
 fn:()=>svg(L("Aram's rule: A and C are at a similar level and count as close","Aramovo pravidlo: A a C mají podobnou úroveň a berou se jako blízké"),profBox+profile("B","var(--strong)",'opacity=".45"')+profile("A",NEW)+profile("C",NEW)+T(160,186,L("A and C: close (gap 24, not 34)","A a C: blízko (rozdíl 24, ne 34)"),{a:"middle",b:1}))},

{id:"Q-AR2",st:"sociomapa",
 q:["What does the height of a point mean?","Co znamená výška bodu?"],
 c:["The texts use several meanings of height, so two maps of one study can show different peaks.","Texty používají několik významů výšky, takže dvě mapy jedné studie mohou mít různé vrcholy."],
 o:["The meaning changes with the map: score by the client's goals, average saving on the futures map, importance on maps of indicators.","Význam se mění podle mapy: skóre podle cílů klienta, průměrná úspora na mapě budoucností, důležitost na mapách ukazatelů."],
 n:["The value the question asks about, for example people reached. In tables with many indicators: the weighted average percentile. The map prints which one it is.","Hodnota, na kterou se otázka ptá, například počet oslovených lidí. V tabulkách s mnoha ukazateli: vážený průměrný percentil. Mapa vypíše, která z nich to je."],
 w:["The highest point should be the option that leads the results. Then the map and the results cannot contradict each other.","Nejvyšší bod má být možnost, která vede ve výsledcích. Mapa a výsledky si pak nemohou odporovat."],
 a:[["a","One rule for maps of options: height = the number that decides the study, with its unit; where lower is better, the height is reversed. Maps of indicators keep importance (SM10)","Jedno pravidlo pro mapy možností: výška = číslo, které ve studii rozhoduje, s jednotkou; kde je lepší méně, výška se obrátí. Mapy ukazatelů si nechají důležitost (SM10)"],["b","Old way: each map has its own height","Postaru: každá mapa má svou výšku"]],
 fo:()=>svg(L("Old: three maps, three meanings of height","Staré: tři mapy, tři významy výšky"),[[60,95,L("Goal score","Skóre cílů")],[170,55,L("Saving","Úspora")],[280,75,L("Importance","Důležitost")]].map(([x,h,s])=>hill(x,h,OLD)+LN(x-42,150,x+42,150)+T(x,170,s,{a:"middle"})).join("")+T(170,28,L("Three maps, three meanings","Tři mapy, tři významy"),{a:"middle",b:1})),
 fn:()=>svg(L("Aram: one height, the number that decides the study","Aram: jedna výška, číslo, které ve studii rozhoduje"),hill(110,50,NEW)+hill(190,100,NEW)+hill(270,30,NEW)+LN(60,150,310,150)+LN(60,40,60,150)+[[110,"A"],[190,"B"],[270,"C"]].map(([x,s])=>T(x,170,s,{a:"middle",b:1})).join("")+T(54,46,"60",{a:"end",s:12})+T(54,154,"0",{a:"end",s:12})+T(170,22,L("People reached (thousands)","Oslovení lidé (tisíce)"),{a:"middle",b:1})+T(170,192,L("B leads the results and is the peak","B vede výsledky a je vrcholem"),{a:"middle"}))},

{id:"Q-AR3",st:"zadani",
 q:["What picks the winner: several client goals, or one measured result?","Co vybírá vítěze: několik cílů klienta, nebo jeden měřený výsledek?"],
 c:["Decision D-GOALS (28 Dec) uses goals locked before the first result. Aram's comparison uses one measure.","Rozhodnutí D-GOALS (28. 12.) používá cíle zamčené před prvním výsledkem. Aramovo srovnání používá jednu míru."],
 o:["Several goals, each with a weight, locked before any result is seen. The option with the best weighted score wins.","Několik cílů, každý s váhou, zamčených dřív, než je vidět výsledek. Vyhrává možnost s nejlepším váženým skóre."],
 n:["One measure, for example profit. The option with the best middle value (median) over the simulated futures leads. The measure can still be changed later.","Jedna míra, například zisk. Vede možnost s nejlepší prostřední hodnotou (mediánem) přes simulované budoucnosti. Míru lze později změnit."],
 w:["The same data can give two winners. Locking first stops anyone from choosing the measure to fit the result. One measure is simply one goal with weight 100 %.","Stejná data mohou dát dva vítěze. Zamčení předem brání tomu, aby se míra vybrala podle výsledku. Jedna míra je prostě jeden cíl s váhou 100 %."],
 a:[["a","Goals locked first; one measure is allowed as the simple case","Cíle zamčené předem; jedna míra je povolená jako jednoduchý případ"],["b","Always several goals","Vždy několik cílů"],["c","Always one measure","Vždy jedna míra"]],
 fo:()=>svg(L("Goals: B wins with 76 points of 100","Cíle: B vyhrává se 76 body ze 100"),[["A",[45,12,10],67],["B",[37.5,24,14],76],["C",[25,27,8],60]].map(([n,p,s],i)=>{let x=40;const y=28+i*40;return T(14,y+17,n,{b:1})+p.map((v,j)=>{const r=R(x,y,v*2.9,24,["var(--v1)","var(--v2)","var(--v3)"][j]);x+=v*2.9;return r}).join("")+T(x+8,y+17,String(s),{b:1,f:i===1?HOT:"var(--ink)"})}).join("")+[[L("Profit 50 %","Zisk 50 %"),"var(--v1)",14],[L("Speed 30 %","Rychlost 30 %"),"var(--v2)",118],[L("Low risk 20 %","Nízké riziko 20 %"),"var(--v3)",226]].map(([s,c,x])=>R(x,157,11,11,c)+T(x+15,167,s,{s:12})).join("")+T(170,192,L("Winner: B","Vítěz: B"),{a:"middle",b:1})),
 fn:()=>svg(L("One measure: A wins on profit with 90","Jedna míra: A vyhrává v zisku s 90"),[["A",90],["B",75],["C",50]].map(([n,v],i)=>T(14,45+i*40,n,{b:1})+R(40,28+i*40,v*2.6,24,i?SOFT:NEW)+T(48+v*2.6,45+i*40,String(v),{b:1})).join("")+T(170,167,L("Profit only (0–100)","Jen zisk (0–100)"),{a:"middle",s:12})+T(170,192,L("Winner: A","Vítěz: A"),{a:"middle",b:1}))},

{id:"Q-AR4",st:"zadani",
 q:["Who sets the weights?","Kdo určuje váhy?"],
 c:["Decision SM7 still says “Weights are set by us”. The goals method takes them from the client.","Rozhodnutí SM7 stále říká „Váhy určujeme my“. Metoda cílů je bere od klienta."],
 o:["The client compares goals two at a time: which matters more? A fixed method (Fuller triangle, Saaty scale) turns the answers into weights.","Klient porovnává cíle po dvou: na kterém záleží víc? Pevná metoda (Fullerův trojúhelník, Saatyho stupnice) z odpovědí spočítá váhy."],
 n:["We set the weights of the indicators in the table, by comparing them in pairs ourselves. Without a comparison, all weights are equal.","Váhy ukazatelů v tabulce určujeme my, vlastním srovnáním po dvou. Bez srovnání jsou všechny váhy stejné."],
 w:["These are two different weights. What matters is the client's choice. Which indicators measure it, and how well, is a question of method.","Jsou to dvě různé váhy. Na čem záleží, volí klient. Které ukazatele to měří a jak dobře, je otázka metody."],
 a:[["a","Split: the client weights the goals, we weight the indicators under each goal; both are locked before results","Rozdělit: klient váží cíle, my ukazatele pod každým cílem; obojí se zamkne před výsledky"],["b","The client weights everything","Klient váží všechno"],["c","We weight everything","My vážíme všechno"]],
 fo:()=>svg(L("The client compares pairs of goals; weights 50, 33 and 17 per cent follow","Klient porovná dvojice cílů; vyjdou váhy 50, 33 a 17 procent"),T(8,22,L("Client picks in each pair","Klient vybere v každé dvojici"),{b:1})+[[L("Profit","Zisk"),L("Speed","Rychlost")],[L("Profit","Zisk"),L("Low risk","Nízké riziko")],[L("Speed","Rychlost"),L("Low risk","Nízké riziko")]].map(([a,b],i)=>{const y=36+i*48;return R(4,y,78,30,HOT)+`<text x="43" y="${y+20}" font-size="13" text-anchor="middle" fill="var(--raised)" font-weight="600">${esc(a)}</text>`+R(86,y,78,30,"var(--sunken)",'stroke="var(--border)"')+T(125,y+20,b,{a:"middle",s:12})}).join("")+P("M170,100 H192 M186,94 l7,6 l-7,6",OLD,2)+[[L("Profit","Zisk"),50],[L("Speed","Rychlost"),33],[L("Low risk","Nízké riziko"),17]].map(([s,v],i)=>T(202,44+i*48,s,{s:12})+R(202,50+i*48,v*1.6,14,OLD)+T(208+v*1.6,62+i*48,v+" %",{b:1})).join("")),
 fn:()=>svg(L("We set a weight for each indicator","My určíme váhu každého ukazatele"),T(8,22,L("We set each indicator","Každý ukazatel určíme my"),{b:1})+[[L("Purchasing power","Kupní síla"),2],[L("Population","Obyvatelstvo"),1],[L("Shops nearby","Obchody v okolí"),1],[L("Transport","Doprava"),1]].map(([s,v],i)=>{const y=40+i*36;return T(8,y+14,s)+LN(140,y+10,280,y+10,SOFT)+C(140+v*46,y+10,8,NEW)+T(294,y+15,v+"×",{b:1})}).join("")+T(8,190,L("1× = equal weight","1× = stejná váha"),{s:12,f:OLD}))},

{id:"Q-AR5",st:"vysledky",
 q:["When are two options tied, and what may the report say then?","Kdy je mezi dvěma možnostmi remíza a co pak smí říct zpráva?"],
 c:["Belongs to Q-TIE. The 2 points in the presentation are marked there as an example only.","Patří ke Q-TIE. Hranice 2 bodů je v prezentaci označená jen jako příklad."],
 o:["Tie = the scores differ by less than 2 points of 100. The limit is the same whether the inputs are certain or very uncertain. The Q-TIE proposal also counts options the futures leave unsettled.","Remíza = skóre se liší o méně než 2 body ze 100. Hranice je stejná, ať jsou vstupy jisté, nebo velmi nejisté. Návrh Q-TIE bere jako remízu i možnosti, které budoucnosti nerozhodnou."],
 n:["An option is called clearly worse only when it is behind the leader in at least 90 % of simulated futures. Ahead in fewer than two thirds: not separated. In between: behind, but not clearly.","Možnost je jasně horší, jen když je za vedoucí možností aspoň v 90 % simulovaných budoucností. Náskok v méně než dvou třetinách: neodlišené. Mezi tím: horší, ale ne jasně."],
 w:["A small gap can be steady, and a large gap can be noise; the futures show which. Weak point of the 90 % rule: it ignores how big the gap is, so the gap must be printed beside it.","Malý rozdíl může být stálý a velký může být šum; ukážou to budoucnosti. Slabina pravidla 90 %: nevidí velikost rozdílu, proto se musí vypsat vedle něj."],
 a:[["a","The futures decide (90 % and two thirds), the gap is printed beside them; tied options get no recommendation, only what would settle it","Rozhodují budoucnosti (90 % a dvě třetiny), vedle se vypíše rozdíl; při remíze žádné doporučení, jen co by ji rozhodlo"],["b","The 2-point limit","Hranice 2 bodů"],["c","Both must hold: at least 2 points and 90 % of futures","Musí platit obojí: aspoň 2 body i 90 % budoucností"]],
 fo:()=>svg(L("Scores 71.0 and 70.5 fall in one 2-point band: tie. 66 is outside","Skóre 71,0 a 70,5 leží v jednom pásu 2 bodů: remíza. 66 je mimo"),R(222,50,56,70,"var(--you-wash)",'stroke="var(--you)" stroke-dasharray="4 4"')+T(250,40,L("2 points","2 body"),{a:"middle",b:1})+LN(30,120,320,120)+[64,66,68,70,72].map(v=>LN(54+(v-64)*28,116,54+(v-64)*28,124)+T(54+(v-64)*28,142,String(v),{a:"middle",s:12})).join("")+C(250,98,8,HOT)+T(262,94,"A",{b:1})+C(236,76,8,HOT)+T(248,74,"B",{b:1})+C(110,98,8,OLD)+T(122,94,"C",{b:1})+T(170,176,L("A and B: tie. C: worse","A a B: remíza. C: horší"),{a:"middle",b:1})),
 fn:()=>svg(L("B is behind A in 62 of 100 futures, C in 94; the limit is 90","B je za A v 62 ze 100 budoucností, C v 94; hranice je 90"),T(8,24,L("Behind A in … % of futures","Za A v … % budoucností"),{b:1})+[["B",62,HOT],["C",94,NEW]].map(([n,v,c],i)=>T(8,64+i*46,n,{b:1})+R(30,46+i*46,270,26,"var(--sunken)")+R(30,46+i*46,v*2.7,26,c)+`<text x="38" y="${64+i*46}" font-size="13" font-weight="600" fill="var(--raised)">${v} %</text>`).join("")+LN(273,36,273,128,"var(--ink)",DASH)+T(273,146,"90 %",{a:"middle",b:1})+T(170,176,L("B: not separated. C: clearly worse","B: neodlišené. C: jasně horší"),{a:"middle",b:1}))},

{id:"Q-AR6",st:"vysledky",
 q:["What may a model show before it has passed its test?","Co smí ukázat model, který ještě neprošel zkouškou?"],
 c:["Decision D-NOMODEL allows a rank or a direction. Aram's draft models show full numbers, for internal use only.","Rozhodnutí D-NOMODEL dovoluje pořadí nebo směr. Aramovy pracovní modely ukazují plná čísla, jen pro interní použití."],
 o:["Only a rank or a direction, labelled as an untested estimate, until the one test on data the model has never seen.","Jen pořadí nebo směr s označením nevyzkoušený odhad, a to do jediné zkoušky na datech, která model nikdy neviděl."],
 n:["Full output at once: share of futures, typical values and what would change the winner. The result is marked as an internal draft.","Hned plný výstup: podíl budoucností, typické hodnoty a co by změnilo vítěze. Výsledek je označený jako interní návrh."],
 w:["Inside the team, numbers help to find mistakes sooner. For a client, an untested number looks more certain than it is.","Uvnitř týmu čísla pomáhají dřív najít chyby. Klientovi se nevyzkoušené číslo zdá jistější, než je."],
 a:[["a","Inside: full numbers marked as draft. Client: only tested models","Uvnitř: plná čísla s označením návrh. Klient: jen vyzkoušené modely"],["b","Rank or direction only, also inside","Jen pořadí nebo směr, i uvnitř"]],
 fo:()=>svg(L("Rank only: 1 B, 2 A, 3 C, no numbers","Jen pořadí: 1. B, 2. A, 3. C, bez čísel"),["B","A","C"].map((n,i)=>R(90,24+i*44,160,34,"var(--sunken)",'stroke="var(--border)"')+T(108,46+i*44,(i+1)+".",{b:1})+T(140,46+i*44,n,{b:1})).join("")+T(170,182,L("Untested estimate: order only","Nevyzkoušený odhad: jen pořadí"),{a:"middle",b:1})),
 fn:()=>svg(L("Full draft: B best in 58, A in 31, C in 11 per cent of futures, marked draft","Plný návrh: B nejlepší v 58, A v 31, C v 11 procentech budoucností, označeno návrh"),T(8,20,L("Best in … % of futures","Nejlepší v … % budoucností"),{b:1})+[["B",58],["A",31],["C",11]].map(([n,v],i)=>T(8,52+i*36,n,{b:1})+R(30,36+i*36,v*3.6,24,i?SOFT:NEW)+T(38+v*3.6,53+i*36,v+" %",{b:1})).join("")+R(180,100,150,28,"var(--you-wash)",'stroke="var(--you)"')+T(255,119,L("DRAFT, internal","NÁVRH, interní"),{a:"middle",b:1,f:HOT})+T(170,182,L("C overtakes if the price falls 12 %","C předběhne, když cena klesne o 12 %"),{a:"middle"}))},

{id:"Q-AR7",st:"zprava",
 q:["How do we word a share of simulated futures?","Jak slovy popíšeme podíl simulovaných budoucností?"],
 c:["The number is the same. Only the sentence around it differs, but the client may read it as a real chance.","Číslo je stejné. Liší se jen věta kolem něj, ale klient ji může číst jako skutečnou šanci."],
 o:["“Wins in 75 % of futures.” Without the word “simulated” it can read as a real chance that this option is right.","„Vítězí v 75 % budoucností.“ Bez slova „simulovaných“ to může znít jako skutečná šance, že je tato možnost správná."],
 n:["“Best in 75 of 100 simulated futures.” A fixed note adds that this is not the chance of being right and does not cover errors in the model or its inputs.","„Nejlepší v 75 ze 100 simulovaných budoucností.“ Pevná poznámka dodává, že to není šance na správnost a nezahrnuje chyby modelu ani vstupů."],
 w:["The futures come from our own assumptions. If an assumption is wrong, all of them are wrong together, and a bare percentage hides that.","Budoucnosti vycházejí z našich předpokladů. Když je předpoklad špatně, jsou špatně všechny najednou, a samotné procento to zakryje."],
 a:[["a","Always “best in X of 100 simulated futures”, with the fixed note","Vždy „nejlepší v X ze 100 simulovaných budoucností“, s pevnou poznámkou"],["b","“Wins in X % of futures”, as the page has it now","„Vítězí v X % budoucností“, jak to má stránka teď"]],
 fo:()=>svg(L("A gauge reading wins in 75 per cent of futures","Ukazatel s nápisem vítězí v 75 procentech budoucností"),`<path d="M80,140 A90,90 0 0 1 260,140" fill="none" stroke="var(--border)" stroke-width="22"/><path d="M80,140 A90,90 0 0 1 233.6,76.4" fill="none" stroke="${OLD}" stroke-width="22"/>`+T(170,122,"75 %",{a:"middle",s:32,b:1})+T(170,144,L("of futures","budoucností"),{a:"middle",s:15})+T(170,184,L("Sounds like a real chance","Zní jako skutečná šance"),{a:"middle",b:1})),
 fn:()=>svg(L("One hundred dots, 75 coloured: simulated futures in which the option is best","Sto teček, 75 barevných: simulované budoucnosti, kde je možnost nejlepší"),Array.from({length:100},(_,i)=>C(62+(i%20)*11.4,30+Math.floor(i/20)*22,4.4,i<75?NEW:SOFT)).join("")+T(170,150,L("each dot = one simulated future","každá tečka = jedna simulovaná budoucnost"),{a:"middle",s:12,f:OLD})+T(170,184,L("Best in 75 of 100","Nejlepší v 75 ze 100"),{a:"middle",b:1}))},

{id:"Q-AR8",st:"vysledky",
 q:["Does every result show how often the method was right in the past?","Ukazuje každý výsledek, jak často měla metoda v minulosti pravdu?"],
 c:["Aram's result page has a fixed place for this record. The old results page has none for the study model.","Aramova stránka výsledků má pro tento záznam pevné místo. Stará stránka výsledků ho pro model studie nemá."],
 o:["The result of 20 000 futures is shown alone. Repeating the calculation gives the same numbers, which proves it is stable, not that it is right.","Výsledek 20 000 budoucností stojí sám. Opakovaný výpočet dá stejná čísla; to dokazuje, že je stálý, ne že je správný."],
 n:["Beside the result stands the past record: how often the method picked the best option when run on earlier years. If there is none, the page says “no record”.","Vedle výsledku stojí záznam z minulosti: jak často metoda vybrala nejlepší možnost, když běžela na dřívějších letech. Když chybí, stránka řekne „bez záznamu“."],
 w:["More simulated futures do not make wrong assumptions right. Only a comparison with what really happened can show that.","Víc simulovaných budoucností neopraví špatné předpoklady. Ukáže to jen srovnání s tím, co se opravdu stalo."],
 a:[["a","Always: the past record, or the words “no record”","Vždy: záznam z minulosti, nebo slova „bez záznamu“"],["b","Only where a registered model answered","Jen tam, kde odpověděl registrovaný model"],["c","No record on the page","Záznam na stránce nebude"]],
 fo:()=>svg(L("Result only: B best in 58 per cent of futures","Jen výsledek: B nejlepší v 58 procentech budoucností"),R(40,40,260,80,"var(--sunken)",'stroke="var(--border)"')+T(170,74,L("B is best","B je nejlepší"),{a:"middle",s:18,b:1})+T(170,100,L("in 58 % of 20 000 futures","v 58 % z 20 000 budoucností"),{a:"middle"})+T(170,160,L("Was it ever right before?","Měla metoda někdy pravdu?"),{a:"middle",b:1})+T(170,180,L("The page does not say","Stránka to neříká"),{a:"middle"})),
 fn:()=>svg(L("The same result with a record: right in 7 of 10 earlier years","Stejný výsledek se záznamem: správně v 7 z 10 dřívějších let"),R(40,12,260,66,"var(--sunken)",'stroke="var(--border)"')+T(170,40,L("B is best","B je nejlepší"),{a:"middle",s:18,b:1})+T(170,64,L("in 58 % of simulated futures","v 58 % simulovaných budoucností"),{a:"middle"})+T(170,104,L("Same method on 10 earlier years","Stejná metoda na 10 dřívějších letech"),{a:"middle",s:12,f:OLD})+[1,1,0,1,1,1,0,1,0,1].map((v,i)=>v?C(62+i*24,128,9,NEW):`<circle cx="${62+i*24}" cy="128" r="8" fill="none" stroke="${HOT}" stroke-width="2"/>`+P(`M${58+i*24},124 l8,8 m0,-8 l-8,8`,HOT,2)).join("")+T(170,168,L("Right in 7 of 10","Správně v 7 z 10"),{a:"middle",b:1}))},

{id:"Q-AR9",st:"data",
 q:["What happens to a number nobody has confirmed yet?","Co se stane s číslem, které ještě nikdo nepotvrdil?"],
 c:["It concerns numbers found on the web or typed by hand whose source text does not contain them word for word.","Jde o čísla z webu nebo zapsaná ručně, která se v textu zdroje nenašla doslova."],
 o:["No literal quote, no entry: the number does not go into the model. The cell stays empty until a source or a named person stands behind it.","Bez doslovné citace číslo do modelu nejde. Buňka zůstane prázdná, dokud za ní nestojí zdroj nebo jmenovaná osoba."],
 n:["The number stays in the table with a mark “not confirmed” and can be used. The new range rules (Q-AR10) then give it a wider range in the calculation.","Číslo zůstane v tabulce se značkou „nepotvrzeno“ a lze ho použít. Nová pravidla rozsahů (Q-AR10) mu pak ve výpočtu dají širší rozsah."],
 w:["An empty cell hides that something was found. But an unconfirmed number can be simply wrong, and a wider range does not repair that.","Prázdná buňka skryje, že se něco našlo. Nepotvrzené číslo ale může být prostě špatně a širší rozsah to nespraví."],
 a:[["a","Split: the simulated futures use confirmed numbers only; the map may show unconfirmed ones, marked","Rozdělit: simulované budoucnosti jen z potvrzených čísel; mapa smí ukázat i nepotvrzená, označená"],["b","Old rule everywhere: no quote, no entry","Všude staré pravidlo: bez citace nevstoupí"],["c","Aram's rule everywhere: marked, with a wider range","Všude Aramovo pravidlo: označit a rozšířit rozsah"]],
 fo:()=>svg(L("Table: the unconfirmed cell is empty","Tabulka: nepotvrzená buňka je prázdná"),cells(false)),
 fn:()=>svg(L("Table: the unconfirmed cell keeps its number and a mark","Tabulka: nepotvrzená buňka má číslo i značku"),cells(true))},

{id:"Q-AR10",st:"predpoklady",
 q:["Where does the range of an uncertain input come from?","Odkud se bere rozsah nejistého vstupu?"],
 c:["Every simulated future draws each input from a range. The two methods get that range differently. Aram's rules are built and reviewed, not yet part of the app.","Každá simulovaná budoucnost losuje vstup z rozsahu. Obě metody ho získávají jinak. Aramova pravidla jsou postavená a posouzená, v aplikaci ještě nejsou."],
 o:["A named person gives low, likely and high for each input. A curve (PERT) is drawn through them. If experts disagree, their curves are mixed.","Jmenovaná osoba dá ke každému vstupu nízkou, pravděpodobnou a vysokou hodnotu. Proloží se jimi křivka (PERT). Když se odborníci neshodnou, křivky se smíchají."],
 n:["Fixed rules set the range from what is known about the number: its margin of error, sample size, age, place, and whether it is confirmed.","Rozsah určí pevná pravidla z toho, co se o čísle ví: chyba měření, velikost vzorku, stáří, místo a zda je potvrzené."],
 w:["Rules are quick and the same for every input, but their sizes are our choice. People know more about a special case, yet nobody can judge a hundred inputs well.","Pravidla jsou rychlá a stejná pro každý vstup, ale jejich velikost jsme zvolili my. Lidé vědí víc o zvláštním případu, sto vstupů ale nikdo dobře neposoudí."],
 a:[["a","Rules for every input; a named person for the 3 to 5 inputs that move the result most","Pravidla pro každý vstup; jmenovaná osoba pro 3 až 5 vstupů, které výsledkem hýbou nejvíc"],["b","A named person for every input","Jmenovaná osoba pro každý vstup"],["c","Rules only","Jen pravidla"]],
 fo:()=>svg(L("A person's low 80, likely 100, high 150 become a curve","Nízká 80, pravděpodobná 100 a vysoká 150 od člověka se změní v křivku"),`<path d="M50,140 C80,136 90,40 122,40 C160,40 190,128 290,140 Z" fill="${OLD}" opacity=".35"/>`+P("M50,140 C80,136 90,40 122,40 C160,40 190,128 290,140",OLD)+LN(40,140,300,140)+[[50,"80",L("low","nízká")],[122,"100",L("likely","pravděp.")],[290,"150",L("high","vysoká")]].map(([x,v,s])=>LN(x,136,x,146)+T(x,160,v,{a:"middle",b:1})+T(x,176,s,{a:"middle",s:12,f:OLD})).join("")+T(170,22,L("One person's three numbers","Tři čísla od jednoho člověka"),{a:"middle",b:1})),
 fn:()=>svg(L("The range widens with each rule: own error, older number, another area, not confirmed","Rozsah se rozšiřuje s každým pravidlem: vlastní chyba, starší číslo, jiné území, nepotvrzeno"),T(170,22,L("Each rule widens the range","Každé pravidlo rozsah rozšíří"),{a:"middle",b:1})+[[L("own error","vlastní chyba"),22],[L("+ older number","+ starší číslo"),38],[L("+ other area","+ jiné území"),62],[L("+ not confirmed","+ nepotvrzeno"),88]].map(([s,w],i)=>{const y=52+i*32;return T(8,y+4,s,{s:12})+P(`M${228-w},${y} H${228+w}`,NEW,8,'stroke-linecap="round"')+C(228,y,5,"var(--ink)")}).join("")+LN(228,38,228,164,"var(--ink)",DASH)+T(228,184,"100",{a:"middle",b:1}))},

{id:"Q-AR11",st:"data",
 q:["May a study use numbers from 2026?","Smí studie použít čísla z roku 2026?"],
 c:["Aram's models keep 2026 aside to test themselves on it. A client study wants today's prices. The comparison model is not yet part of the app.","Aramovy modely si rok 2026 nechávají stranou na zkoušku. Studie pro klienta chce dnešní ceny. Srovnávací model ještě není součástí aplikace."],
 o:["The newest figure is used, for example a price from October 2026. The study answers with today's situation.","Použije se nejnovější údaj, například cena z října 2026. Studie odpovídá podle dnešní situace."],
 n:["Nothing after 31 Dec 2025 goes in. The comparison model refuses a 2026 number, so that 2026 stays unread for the one test.","Nic po 31. 12. 2025 nevstoupí. Srovnávací model číslo z roku 2026 odmítne, aby rok 2026 zůstal nepřečtený pro jedinou zkoušku."],
 w:["The test is spoiled only if the model sees the 2026 outcomes it will be tested on. A public price is not such an outcome, unless the model forecasts that very price.","Zkoušku zkazí jen to, když model uvidí výsledky roku 2026, na kterých se bude zkoušet. Veřejná cena takovým výsledkem není, pokud model nepředpovídá právě ji."],
 a:[["a","Split: public 2026 prices may enter a client study; the outcomes kept for the test stay locked","Rozdělit: veřejné ceny z roku 2026 smějí do studie; výsledky odložené na zkoušku zůstanou zamčené"],["b","Everything up to today may enter","Smí vstoupit vše do dneška"],["c","Nothing from 2026 until the tests are done","Nic z roku 2026, dokud neproběhnou zkoušky"]],
 fo:()=>svg(L("Timeline: data used up to October 2026","Časová osa: data použitá do října 2026"),timeline(false)),
 fn:()=>svg(L("Timeline: data used up to 31 December 2025, 2026 locked","Časová osa: data použitá do 31. prosince 2025, rok 2026 zamčený"),timeline(true))},

{id:"Q-AR12",st:"model",
 q:["How do we compute an investment that pays back over years?","Jak počítáme investici, která se vrací několik let?"],
 c:["Here the gap is on Aram's side: the quick comparison model has no time in it. Decision W17 already plans a cash-flow model. The comparison model is not yet part of the app.","Tady chybí část na Aramově straně: rychlý srovnávací model nemá v sobě čas. Rozhodnutí W17 už počítá s modelem peněžních toků. Srovnávací model ještě není součástí aplikace."],
 o:["A cash-flow model: money out and in for every year, delays, and later money worth less than money today (NPV). It also gives the payback time.","Model peněžních toků: výdaje a příjmy v každém roce, zpoždění a pozdější peníze s nižší hodnotou než dnešní (NPV). Dá i dobu návratnosti."],
 n:["One formula for one number, with plus, minus, times and divide only. Quick and easy to check, but it does not know when the money comes.","Jeden vzorec pro jedno číslo, jen plus, minus, krát a děleno. Rychlé a snadno ověřitelné, ale neví, kdy peníze přijdou."],
 w:["For “where do we reach the most people” one formula is enough. For building a plant it is not: the same total can pay back in 3 years or in 10.","Na otázku „kde oslovíme nejvíc lidí“ jeden vzorec stačí. Na stavbu závodu ne: stejný součet se může vrátit za 3 roky, nebo za 10."],
 a:[["a","By question: cash-flow model for investments, one formula for simple comparisons; same futures and same tie rule in both","Podle otázky: peněžní toky pro investice, jeden vzorec pro jednoduchá srovnání; stejné budoucnosti i pravidlo remízy"],["b","Cash-flow model for everything","Model peněžních toků na všechno"]],
 fo:()=>svg(L("Yearly cash flows: minus 100, then plus 20 to 40 a year; paid back in year 4","Roční toky: minus 100, pak plus 20 až 40 ročně; návrat ve 4. roce"),LN(20,110,325,110)+[-100,20,30,40,40,40].map((v,i)=>R(30+i*50,v>0?110-v*.6:110,34,Math.abs(v)*.6,v>0?OLD:HOT)+T(47+i*50,v>0?104-v*.6:186,(v>0?"+":"−")+Math.abs(v),{a:"middle",b:1})).join("")+[1,2,3,4,5].map(y=>T(47+y*50,126,String(y),{a:"middle",s:12,f:OLD})).join("")+T(215,144,L("years","roky"),{a:"middle",s:12,f:OLD})+T(205,172,L("Paid back in year 4","Vrátí se ve 4. roce"),{a:"middle",b:1})+T(180,24,L("Money year by year","Peníze rok po roce"),{a:"middle",b:1})),
 fn:()=>svg(L("One formula: income 170 minus cost 100 equals 70","Jeden vzorec: příjem 170 minus náklad 100 je 70"),T(170,24,L("One sum, no time","Jeden součet, bez času"),{a:"middle",b:1})+[[14,L("income","příjem"),"170"],[128,L("cost","náklad"),"100"],[242,L("result","výsledek"),"+70"]].map(([x,s,v],i)=>R(x,64,84,60,i===2?"var(--signal-wash)":"var(--sunken)",`stroke="${i===2?NEW:"var(--border)"}"`)+T(x+42,90,v,{a:"middle",s:18,b:1})+T(x+42,112,s,{a:"middle",s:12})).join("")+T(113,100,"−",{a:"middle",s:20,b:1})+T(227,100,"=",{a:"middle",s:20,b:1})+T(170,172,L("Paid back when? Not known","Kdy se vrátí? Neví se"),{a:"middle",b:1}))}
];
function cells(keep){const X=[8,80,204],W=[68,120,128];let s="";
  const rows=[["",L("Price","Cena"),L("Customers","Zákazníci")],["A","120","4 200"],["B","135",null],["C","110","3 900"]];
  rows.forEach((r,i)=>r.forEach((v,j)=>{const y=14+i*38,hot=v===null;
    s+=R(X[j],y,W[j],34,hot?(keep?"var(--you-wash)":"none"):i?"var(--sunken)":"none",hot?`stroke="${HOT}" ${DASH}`:"")+(hot?(keep?T(X[j]+46,y+22,"5 100",{a:"middle",b:1})+T(X[j]+100,y+22,"?",{a:"middle",b:1,f:HOT,s:17}):""):T(X[j]+W[j]/2,y+22,v,{a:"middle",b:!i||!j}))}));
  return s+T(170,190,keep?L("Kept, marked, wider range","Zůstane, označené, širší rozsah"):L("Left out until confirmed","Vynechané do potvrzení"),{a:"middle",b:1})}
function timeline(cut){const y=100,x=[20,90,160,230,320];
  return R(20,y-14,cut?210:276,28,cut?NEW:OLD)+(cut?R(230,y-14,90,28,"var(--sunken)",`stroke="${HOT}" ${DASH}`)+T(275,y+5,L("locked","zamčeno"),{a:"middle",b:1,f:HOT}):"")+LN(20,y+26,320,y+26)
   +x.slice(0,4).map((v,i)=>LN(v,y+21,v,y+31)+T(v+35+(i===3?10:0),y+46,String(2023+i),{a:"middle",s:12})).join("")
   +LN(cut?230:296,y-34,cut?230:296,y+20,"var(--ink)",DASH)+T(cut?230:310,y-42,cut?"31. 12. 2025":L("Oct 2026","říjen 2026"),{a:cut?"middle":"end",b:1})
   +T(170,184,cut?L("Data used until the end of 2025","Data použitá do konce roku 2025"):L("Data used until today","Data použitá do dneška"),{a:"middle",b:1})}

/* the page reads plain strings from QUESTIONS and QOPT; getters give it the current language each time */
const live=(row,i,pair)=>Object.defineProperty(row,i,{get:()=>pickL(pair),enumerable:true,configurable:true});
const byId={};
const rows=ITEMS.filter(it=>!QUESTIONS.some(q=>q[0]===it.id)).map(it=>{byId[it.id]=it;
  const row=[it.id,it.st,"","","aram"];live(row,2,it.q);live(row,3,it.c);
  QOPT[it.id]={o:it.a.map(([k,en,cs])=>live([k,""],1,[en,cs])),rec:"a"};
  return row});
const at=QUESTIONS.findIndex(q=>q[4]==="aram");
QUESTIONS.splice(at<0?QUESTIONS.length:at,0,...rows);

const side=(k,title,text,fig)=>`<div class="am-side am-${k}"><h4>${esc(title)}</h4><figure>${fig}</figure><p>${esc(pickL(text))}</p></div>`;
function compareHtml(it){return `<div class="am" data-notr><div class="am-two">${side("old",L("Old method","Stará metoda"),it.o,it.fo())}${side("new",L("Aram's method","Aramova metoda"),it.n,it.fn())}</div>
  <p class="am-why"><b>${L("Why it matters","Proč na tom záleží")}:</b> ${esc(pickL(it.w))}</p></div>`}
const introHtml=()=>`<div class="am-intro" data-notr><h3>${L("Where Aram's method differs from the old one","Kde se Aramova metoda liší od staré")}</h3>
  <p>${L(`${ITEMS.length} points on the model, the map, the data and the statistics. Each shows the old method on the left and Aram's on the right. ★ is a suggestion for Aram to confirm or change, not a decision. All numbers in the pictures are invented.`,
    `${ITEMS.length} bodů k modelu, mapě, datům a statistice. Vlevo je vždy stará metoda, vpravo Aramova. ★ je návrh, který Aram potvrdí nebo změní, ne rozhodnutí. Všechna čísla v obrázcích jsou vymyšlená.`)}</p></div>`;
const plainCard=qCard;
let introDone=false;
qCard=function(q,sname){
  const html=plainCard(q,sname), it=byId[q[0]];
  if(!it)return html;
  let intro="";
  if(!introDone){introDone=true;intro=introHtml();queueMicrotask(()=>{introDone=false})}   // once per drawing of the list
  const answered=!html.includes('class="qa-ctx');
  const block=answered?`<details class="am-more" data-notr><summary>${L("Show the comparison","Ukázat srovnání")}</summary>${compareHtml(it)}</details>`:compareHtml(it);
  const mark=answered?"</h3>":"</p>", from=answered?0:html.indexOf('class="qa-ctx'), cut=html.indexOf(mark,from)+mark.length;
  return intro+html.slice(0,cut)+block+html.slice(cut)};

const css=document.createElement("style");
css.textContent=`.am-intro{padding:18px 20px;border-radius:14px;background:var(--signal-wash);scroll-margin-top:140px}.am-intro h3{font:600 23px/1.3 var(--serif);margin:0 0 6px}.am-intro p{margin:0;max-width:80ch;line-height:1.5}
.am-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.am-side{border:1px solid var(--border);border-top:4px solid var(--muted);border-radius:10px;padding:12px 14px;background:var(--raised);min-width:0}
.am-new{border-top-color:var(--signal)}
.am-side h4{margin:0 0 6px;font:600 16px/1.3 var(--sans);color:var(--muted)}.am-new h4{color:var(--signal)}
.am-side figure{margin:0 0 8px}.am-side svg{display:block;width:100%;max-width:460px;height:auto;margin:0 auto;font-family:var(--sans)}
.am-side p,.am-why{margin:0;font-size:16px;line-height:1.5}.am-why{margin-top:12px;max-width:80ch}
.am-more summary{cursor:pointer;color:var(--signal);font-size:15px;min-height:30px}
@media (max-width:700px){.am-two{grid-template-columns:minmax(0,1fr)}}`;
document.head.appendChild(css);
if((location.hash||"").slice(1).split(/[/?]/)[0]==="decisions")rerender();
})();

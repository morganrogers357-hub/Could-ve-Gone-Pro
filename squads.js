// Every club starts with its real 2026-27 squad (players.js). Real players grow, fade and retire; invented
// youngsters take their places. Nothing is stored: the same career always works out the same people.
const PN={
en:['Tom|Harvey|Callum|Lewis|Elliot|Nathan|Connor|Joel|Archie|Toby|Ryan|Kieran|Jamal|Isaac|Dominic|Reuben|Aaron|Charlie|Tyrone|Miles','Hadley|Prescott|Thornley|Okafor|Beckwith|Lockyer|Fairhurst|Pemberton|Radcliffe|Ashdown|Rowntree|Winstanley|Holroyd|Garside|Osei|Merriman|Kershaw|Tanswell|Adebayo|Birtles|Cartledge|Stannard|Ellery|Whitcombe|Dunmore'],
sc:['Fraser|Hamish|Ross|Euan|Blair|Struan|Cameron|Rory|Finlay|Lachlan','Kinnaird|Drummond|Galbraith|Buchan|Laidlaw|Rennie|Carmichael|Ogilvie|Dalgleish|Moncrieff|Lockhart|Abercrombie|Kilbride|Tulloch'],
ie:['Cian|Oisín|Darragh|Eoin|Cathal|Ronan|Fionn|Tadhg','Kinsella|Mulcahy|Tierney|Fogarty|Devane|Hanrahan|Costigan|Rafferty|Lenihan|Corrigan|Breslin'],
es:['Álvaro|Iker|Rubén|Adrián|Hugo|Marcos|Unai|Gonzalo|Jaime|Aitor|Nicolás|Víctor','Olmedo|Carrizo|Benavente|Escudero|Lizarraga|Montalvo|Arrieta|Pedraza|Quintanilla|Valcárcel|Zubiri|Barragán|Cifuentes|Del Pozo|Urrutia|Salcedo|Tejada|Robledo'],
la:['Matías|Facundo|Santiago|Thiago|Joaquín|Agustín|Emiliano|Lautaro|Bruno|Nahuel|Ramiro|Tomás','Peralta|Ledesma|Quiroga|Villalba|Lezcano|Ojeda|Zárate|Galarza|Maidana|Figueroa|Barrios|Escalante|Arce|Bustamante|Coronel|Sandoval|Iturralde'],
br:['Caio|Vitor|Renan|Igor|Luan|Matheus|Wesley|Davi|Rafael|Everton|Murilo|Breno','Nogueira|Teixeira|Barreto|Cavalcanti|Moura|Rezende|Pacheco|Siqueira|Brandão|Falcão|Peixoto|Vasconcelos|Lacerda|Queiroz|Bittencourt|Amaral'],
pt:['Diogo|Tiago|Gonçalo|Duarte|Rodrigo|Afonso|Martim|Nuno|André|Salvador','Figueiredo|Marques|Cardoso|Sequeira|Magalhães|Azevedo|Vilela|Baptista|Carvalhal|Freitas|Lobo|Meireles|Pinheiro|Valadares'],
de:['Lukas|Jonas|Felix|Moritz|Niklas|Fabian|Tobias|Jannik|Leon|Maximilian|Emre|Marvin','Reinhardt|Vogler|Krause|Lindemann|Steinbach|Hartwig|Dietrich|Ohlendorf|Brinkmann|Kessler|Aydın|Falkner|Wiegand|Scholten|Baumgarten|Riedel|Eberhardt|Pohl'],
it:['Lorenzo|Davide|Matteo|Riccardo|Simone|Gabriele|Nicolò|Tommaso|Edoardo|Pietro|Samuele|Alessio','Moretti|Gallo|Santoro|Ferrante|Bellini|Caruso|Marchesi|Rinaldi|Fontana|Bernardi|De Rosa|Battaglia|Guerra|Sartori|Pellegrino|Vitale|Mazza|Orsini'],
fr:['Antoine|Théo|Maxime|Bastien|Clément|Yanis|Quentin|Rayan|Hugo|Enzo|Mathis|Corentin','Lefort|Marchand|Delacroix|Perrin|Chevalier|Benhamou|Garnier|Rousselot|Fontaine|Lacombe|Vasseur|Montagnier|Belkacem|Tessier|Aubry|Caron|Delorme|Haddad'],
wa:['Moussa|Ibrahima|Cheikh|Kwabena|Kofi|Chidi|Emeka|Abdoulaye|Mamadou|Tunde|Yaw|Souleymane','Dramey|Kouassi|Sarpong|Nwosu|Sidibou|Agyemang|Balogun|Cissokho|Ndour|Okonkwo|Sagna|Acheampong|Tchindé|Oyelaran|Doumbé|Mensah|Fofanah|Ugwu'],
nl:['Daan|Sem|Bram|Thijs|Jesse|Ruben|Lars|Stijn|Jurre|Milan','Van der Meer|De Groot|Verhoeven|Hoekstra|Willems|Van Dongen|Smeets|Kuiper|Dekker|Van Leeuwen|Brouwer|Postma|Peeters|Claes|Goossens|Janssens'],
nd:['Emil|Mikkel|Oskar|Sander|Viktor|Anton|Rasmus|Kristian|Magnus|Elias','Lindqvist|Halvorsen|Nygaard|Bergström|Solheim|Dahl|Kjeldsen|Wikström|Hagen|Thorsen|Ekman|Skov|Aasen|Lund'],
sl:['Luka|Ivan|Marko|Filip|Jakub|Dominik|Petar|Kacper|Stefan|Andriy|Nikola|Tomáš','Radovan|Horvat|Nowicki|Babić|Majewicz|Marković|Kolar|Wójcik|Petrenko|Vidaković|Novotný|Bondar|Stanić|Kravets|Dvořák|Lisowski'],
tr:['Mert|Kerem|Burak|Emirhan|Ozan|Yusuf|Efe|Deniz|Arda|Kaan','Yıldırım|Karataş|Aslan|Özdemir|Korkmaz|Şahin|Tekin|Polat|Doğan|Bulut|Erdem|Koç|Çetin|Aksoy'],
ar:['Fahad|Khalid|Nasser|Omar|Sultan|Yazeed|Karim|Youssef|Bilal|Tariq|Hassan|Abdullah','Al-Harbi|Al-Otaibi|Al-Zahrani|Al-Mutairi|Al-Shammari|Mansouri|Belhaj|Fathi|El Amrani|Al-Qahtani|Chaoui|Al-Ghamdi|Ziani|Mahrous'],
us:['Tyler|Brandon|Mason|Cole|Hunter|Jalen|Diego|Logan|Austin|Darius|Chase|Trevor','Whitaker|Delgado|Brooks|Hensley|Ramirez|Caldwell|Jennings|Vance|Mercer|Holloway|Castillo|Sutton|Keller|Lawson|Ortega|Pruitt'],
as:['Haruto|Ren|Sota|Yuto|Min-jun|Ji-ho|Seung-woo|Takumi|Riku|Kaito|Hyun-woo|Daichi','Morishita|Fujimoto|Hayakawa|Seo|Nishida|Baek|Ishiguro|Kwon|Shiraishi|Noh|Takeda|Yoon|Uehara|Shim|Kurosawa|Ahn']};
for(const k in PN)PN[k]=PN[k].map(x=>x.split('|'));
// combinations that belong to well-known real players
const PNO=new Set('Diogo Marques|Tiago Pinheiro|Matheus Cavalcanti|Caio Teixeira|Rafael Falcão|Bruno Peralta|Lorenzo Gallo|Simone Guerra|Antoine Garnier|Lukas Reinhardt|Jonas Dahl|Ivan Horvat|Filip Horvat|Emil Dahl|Yusuf Şahin|Burak Yıldırım|Youssef Fathi|Mamadou Sagna|Cheikh Ndour|Lars Dekker|Sem De Groot'.split('|'));
const PNC={England:'en',Scotland:'sc',Spain:'es',Germany:'de',Italy:'it',France:'fr',Portugal:'pt',Netherlands:'nl',Belgium:'nl',Turkey:'tr','Saudi Arabia':'ar',USA:'us',Brazil:'br',Argentina:'la'};
const PNA={England:'en en ie sc wa wa fr es pt br nl nd sl as us',Spain:'la la la fr pt wa br',Germany:'nd nl sl sl fr tr wa as',Italy:'la la sl sl fr wa br nd',France:'wa wa wa pt br ar fr'};
const PSL=['GK','GK','DEF','DEF','DEF','DEF','DEF','DEF','MID','MID','MID','MID','MID','WNG','WNG','WNG','ST','ST','ST'],POFF=[1,-6,2,1,0,0,-4,-6,3,1,0,-4,-6,2,0,-5,3,-2,-6];
const hsh=(...a)=>{let h=2166136261;for(const c of a.join('|')){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;h=Math.imul(h,3266489909);return(h^h>>>16)>>>0};
function made(s,c,yr){const L=lgInfo(s,s.lg[c]),st=clubStr(s,c),sd=s.name+s.boyName,used={[s.name.trim().split(' ').at(-1)]:1},hm=PNC[L.c]||'en',ab=(PNA[L.c]||'wa br la nd sl fr pt').split(' '),home=L.tier===1?.5:L.tier===2?.68:.9;
 return PSL.map((pos,j)=>{const q=hsh(sd,c,j),len=3+q%4,t=yr+q%7,gen=Math.floor(t/len),h=hsh(sd,c,j,gen),age=clamp(18+h%11+(POFF[j]<-3?-1:2)+t%len,17,36);let n,ln,z=0;do{const k=hsh(h,z++),p=PN[(k%1000)/1000<home?hm:ab[(k>>>10)%ab.length]];ln=p[1][(k>>>14)%p[1].length];n=p[0][(k>>>3)%p[0].length]+' '+ln}while((used[ln]||PNO.has(n))&&z<40);used[ln]=1;
  const o=Math.round(clamp(st+POFF[j]+(h>>>8)%5-2-(age>32?(age-32)*1.2:0)-(age<20?2:0),25,94));return{n,pos,age,o}})}
const PK=['GK','DEF','MID','WNG','ST'],PMIN=[2,6,5,3,3],PCACHE={};
function realAt(s,c,yr){const o=CLUBS[c]?.o,raw=REALP[o];if(!raw)return[];const L=PCACHE[o]||(PCACHE[o]=raw.split('|').map(x=>{const[n,p,b,r]=x.split(':');return{n,p:+p,b:+b+(+b>30?1900:2000),r:+r}})),df=(clubStr(s,c)-CLUBS[c].st)*.5;
 return L.filter(p=>{const h=hsh(s.name,p.n),end=p.b+Math.max(34+h%4+(p.p?0:2),yr<2027?99:0);return yr<=2026||yr<end&&yr<2030+h%9}).map(p=>{const a=yr-p.b,a0=2026-p.b,up=Math.max(0,Math.min(a,25)-Math.min(a0,25))*1.4,dn=Math.max(0,a-Math.max(a0,p.p?30:33))*1.3;return{n:p.n,pos:PK[p.p],age:a,o:Math.round(clamp(p.r+up-dn+df,25,95))}})}
function squad(s,c,yr=s.year){const g=made(s,c,yr),r=realAt(s,c,yr);if(!r.length)return g;const out=[...r];
 PK.forEach((p,i)=>{const have=r.filter(x=>x.pos===p).length,want=(yr<=2026&&r.length>13?1:PMIN[i])-have;if(want>0)out.push(...g.filter(x=>x.pos===p).sort((a,b)=>b.o-a.o).slice(-want))});return out}
// the player whose shirt you would have to take
const upAgainst=(s,c)=>squad(s,c).filter(p=>p.pos===s.pos).sort((a,b)=>b.o-a.o)[0];
const PSC={ST:.5,WNG:.3,MID:.15};
function topScorers(s,g,won){const L=leagueOf(s),t=inLg(s,L.id),avg=t.reduce((a,i)=>a+s.st[i],0)/t.length,n=L.id==='L0'?16:(t.length-1)*2;let a=[];
 for(const c of t)for(const p of squad(s,c))if(PSC[p.pos]&&p.o>s.st[c]-3){const h=hsh(p.n,s.year,c)%1000/1000;a.push({n:p.n,c,g:Math.round(n*PSC[p.pos]*clamp(1+(p.o-avg)/22,.4,1.6)*(.55+h*.6))})}
 a.sort((x,y)=>y.g-x.g);a=a.slice(0,8);if(won)a.forEach(x=>x.g=Math.min(x.g,g-1));else if(a[0]&&a[0].g<=g&&g>9)a[0].g=g+1;if(g)a.push({n:s.name,c:s.club,g,me:1});return a.sort((x,y)=>y.g-x.g||(y.me?1:-1)).slice(0,5)}
function worldBest(s){let b=null;for(let c=0;c<LEN;c++)if(s.st[c]>=82)for(const p of squad(s,c)){const v=p.o+hsh(p.n,s.year)%50/12+(p.pos==='ST'||p.pos==='WNG'?1.5:0);if(!b||v>b.v)b={n:p.n,c,v}}return b}
const finish0=finish;
finish=function(s){const c=s.club,sq=squad(s,c),lgs=topScorers(s,0,0),snap={lg:[...s.lg],st:[...s.st]};finish0(s);const l=s.last;if(!l)return;
 const now={lg:s.lg,st:s.st};s.lg=snap.lg;s.st=snap.st;const pos=s.pos;l.ts=pos==='GK'?lgs:topScorers(s,l.g,l.aw.some(x=>x.includes('Golden Boot')));s.lg=now.lg;s.st=now.st;
 const best=[...sq].sort((a,b)=>b.o-a.o)[0];l.tm={n:best.n,o:best.o,p:best.pos};
 if(l.wprize!=='you')l.wb=l.wprize==='rival'?s.rival.n:worldBest(s)?.n}

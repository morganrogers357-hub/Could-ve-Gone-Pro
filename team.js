// Which squad you are in, and what that squad pays.
// 0 under-18s, 1 under-21s, 2 under-21s training with the first team, 3 first-team squad, 4 rotation, 5 starter, 6 star player
const SQN=['Under-18s','Under-21s','Under-21s, training with the first team','First-team squad','First-team rotation','First-team starter','Star player'];
const SQS=['Under-18s','Under-21s','Training with the first team','First-team squad','First-team rotation','First-team starter','Star player'];
function lvAt(s,c,mgr=50){const x=shareAt(s,c,mgr),d=s.ovr-clubStr(s,c)+(has(s,'wonder')&&s.age<=19?8:0),low=clubLg(s,c)==='L0'||lgInfo(s,clubLg(s,c)).tier>=4;
 if(d>4&&s.age>18)return 6;if(x>.6)return 5;if(x>.38)return 4;if(x>.18)return 3;if(s.age>21)return 3;if(x>.07||low&&d>-14)return 2;return s.age<=18&&(d<-24||s.age<=17&&d<-19)?0:1}
const sqName=(s,c,l=lvAt(s,c))=>clubLg(s,c)==='L0'?(l>2?'First team':'Reserves'):s.age>21&&shareAt(s,c,50)<=.18?'Fringe of the first team':SQN[l];
roleAt=sqName;
// the squad you are in at your own club: your manager's opinion counts, and so does being pulled up mid-season
const lvNow=s=>Math.min(6,Math.max(lvAt(s,s.club,s.mgr),s.pull===s.club+':'+s.age&&s.age<=21?Math.min(3,(s.last?.sq?.b??0)):0));
const sqNow=s=>s.kid?`Under-${s.age+1}s`:sqName(s,s.club,lvNow(s));
// typical first-team pay a week in each league, in pounds
const LWG={E1:60e3,E2:13e3,E3:4500,E4:2200,E5:1100,S1:32e3,S2:5e3,G1:32e3,G2:8e3,I1:28e3,I2:5e3,F1:22e3,F2:4e3,P1:8e3,N1:6e3,C1:5e3,B1:8e3,T1:18e3,A1:38e3,U1:9e3,Z1:12e3,R1:4e3};
const nice=w=>+w.toPrecision(2);
wageFor=function(s,c){const lg=clubLg(s,c);if(lg==='L0')return s.age<18?20:60;const L=lgInfo(s,lg),st=clubStr(s,c),tm=inLg(s,lg),avg=tm.reduce((a,i)=>a+s.st[i],0)/tm.length;
 const club=LWG[lg]*Math.exp(clamp(st-avg,-9,12)*.135),l=lvAt(s,c),d=s.ovr-st,won=has(s,'wonder')&&s.age<=20;let w;
 if(s.age<=16)w=L.tier===1?330:L.tier===2?290:L.tier===3?240:190;
 else{const full=club*Math.exp(d>0?Math.min(d,12)*.17:Math.max(d,-14)*.1);
  if(l<=2){w=club*[.012,.04,.09][l]*(won?2:1);if(s.age===17)w=Math.min(w,won?6000:1100)}
  else w=full*({17:.12,18:.25,19:.4,20:.55,21:.7,22:.85}[s.age]||1)*(won?1.5:1);
  if(s.age===17&&l>2)w=Math.min(w,won?40e3:15e3);if(s.age>32)w*=Math.max(.5,1-(s.age-32)*.08);w=Math.max(w,L.tier>=5?(s.age<18?130:300):s.age<18?220:430)}
 if(s.age>16){if(s.fl.ag_shark)w*=1.15;if(has(s,'merc'))w*=1.2;if(s.fl.ag_fam)w*=.95}
 return nice(Math.min(w*(s.age<=16?1:rnd(.93,1.07)),lg==='A1'?15e5:55e4))};
// a promise of games means a real place in the squad
const yPerk0=youngPerk;youngPerk=function(s,o){const r=yPerk0(s,o);if(r.yp==='mins'&&lvAt(s,r.c)<4)r.role=SQN[4];return r};
// training with the first team is better coaching than youth football
const growAmt0=growAmt;growAmt=function(s,c,sh){return growAmt0(s,c,sh)*(s.age<=21&&lvAt(s,c)===2?1.06:1)};
// youth football fills the weeks when you are not in the first team, and the manager can pull you up
const simS0=simSeason;simSeason=function(s){let a=s.age<=21?lvAt(s,s.club,s.mgr):9;const up=s.age<=21?lvNow(s):9;if(a<3&&up>=3&&!s.kick)s.kick=.12;a=Math.max(a,up);s.sq0=a;s.pulled=0;
 if(a<3&&!s.kick&&s.inj<.3&&clubLg(s,s.club)!=='L0'&&R()<clamp(.16+(s.mgr-50)/160+(s.pot-s.ovr-22)/90+(a===2?.12:0),.06,.6)){s.pulled=1;if(a===2)s.kick=.12;
  news(s,a===0?'The under-21s coach moves you up from the under-18s.':a===1?'The manager calls you over to train with the first team from now on.':'You are in the first-team squad now. Your name is on a peg in the dressing room.',true,'January')}
 simS0(s)};
const finishT=finish;finish=function(s){const a=s.sq0??9;finishT(s);const l=s.last;if(!l||a>2)return;const b=Math.min(3,a+(s.pulled||0)),n=clubLg(s,l.club)==='L0';l.sq={a,b,c:l.club};s.pull=l.club+':'+s.age;if(n)return;
 const q=clamp(1+(s.ovr-(clubStr(s,l.club)-24+a*5))/22,.5,2),gp=Math.max(0,Math.round((26-l.apps*.6)*(1-s.inj)*(a===2?.75:1)*rnd(.8,1)));l.yg={t:a===0?'under-18s':'under-21s',m:gp,g:s.pos==='GK'?0:Math.round(gp*POS[s.pos].g*q*1.25*rnd(.7,1.3)),a:Math.round(gp*POS[s.pos].a*q*1.2*rnd(.7,1.3))}};
const summerT=summer;summer=function(s){const c=s.club,b=s.last?.sq&&s.last.sq.c===c?s.last.sq:null;summerT(s);s.moved='';if(b&&!s.over&&s.club===c&&s.age<=21&&!s.loan){s.pull=c+':'+s.age;const l=lvNow(s);if(l>b.a&&clubLg(s,c)!=='L0')s.moved=l===0?'':`You have moved up. This season you are ${l<3?'with the '+(l===1?'under-21s':'under-21s and training with the first team'):l===3?'in the first-team squad':l===4?'a rotation player in the first team':'starting for the first team'}.`}};
// what overall would get you to the next squad?
function nextSq(s){const now=lvNow(s);if(now>=5)return null;const o=s.ovr;let r=null;for(let k=Math.ceil(o+.01);k<=94;k++){s.ovr=k;const l=lvAt(s,s.club,s.mgr);if(l>now){r={l,o:k};break}}s.ovr=o;return r}
// ---------- harder: slower growth, fewer favours, and clubs that let you go
const growAmt1=growAmt;growAmt=function(s,c,sh){return growAmt1(s,c,sh)*(has(s,'wonder')?.95:(s.mor>58&&s.fit>50?.84:.64))*(gulf(s,c)?.8:1)};
const agent0=agentCall;agentCall=function(s){if(s.age<=18&&lvNow(s)<=1)return;agent0(s)};
const renew0=renewOffer;renewOffer=function(s){const r=renew0(s);if(!r||clubLg(s,s.club)==='L0')return r;const gap=clubStr(s,s.club)-s.ovr,ok={17:27,18:23,19:20,20:16,21:12,22:9,23:7}[s.age];return ok&&gap>ok&&!has(s,'wonder')&&!(s.mgr>72&&gap<ok+3)?null:r};
const pHome0=proHome;proHome=function(s){pHome0(s);if(s.years<=0&&!s.view.renew&&s.last&&!s.loan&&s.club!==s.boy){const n=clubName(s,s.club);s.note=`${n} have let you go. You need a new club.`;s.mor=clamp(s.mor-12,5,100);if(s.age<=23){s.log.push({a:s.age,t:`Released by ${n}`,c:'',big:1});if(!s.relBy)s.relBy=n,s.relA=s.age}}};
// ---------- your country: youth teams first, then the real thing
// the Gulf: money you cannot get anywhere else, and a long way from everybody who used to watch you
const lgAt=(s,c)=>clubLg(s,c),gulf=(s,c=s.club)=>lgAt(s,c)==='A1'&&s.nat!=='Saudi Arabia',states=(s,c=s.club)=>lgAt(s,c)==='U1'&&!['USA','Canada','Mexico','Jamaica'].includes(s.nat);
const wageE=wageFor;wageFor=function(s,c){const w=wageE(s,c);if(clubLg(s,c)!=='A1'||s.age<21||s.ovr<73)return w;return nice(Math.max(w,Math.min(25e5,60e3*Math.exp((s.ovr-80)*.17)*3*(1+s.fame/130)*(clubStr(s,c)>76?1.15:.85)*(s.age>34?.75:1)*rnd(.92,1.1))))};
const outlook0=outlook;outlook=function(s,o){const r=outlook0(s,o);if(o.c!==s.club&&!s.kid){if(gulf(s,o.c)&&s.age>=21)r.push(['up','Life-changing money'],['dn','Fame drops'],['dn',`Harder to play for ${s.nat}`]);else if(states(s,o.c))r.push(['dn','Fame dips'])}return r};
const natStr=s=>NATIONS[s.nat][0],yAge=a=>a<=17?17:a<=19?19:21;
const natNeed=s=>natStr(s)-4.5+(s.fl.natcold?4:0)-(s.fl.natwarm?3:0)+(gulf(s)?s.fl.gulfok?2.5:6:states(s)?2:0),yNeed=s=>natStr(s)-({16:32,17:29,18:25,19:21,20:17}[s.age]||14);
const natSt=s=>s.fl.natquit?'quit':s.ovr>=natNeed(s)?'full':s.age<=21&&s.ovr>=yNeed(s)?'youth':'none';
const NATEV={id:'n_call',a:[17,35],w:99,when:s=>!s.caps&&!s.fl.natquit&&s.ovr>=natNeed(s),t:s=>`${s.nat} want you`,x:s=>`The national team manager rings while you are in the supermarket. You are in the next ${s.nat} squad.`,o:[
 {t:'Give it everything in training',h:'Show him you belong',fx:{mor:14,men:2,fit:-6,fl:'natwarm'},r:'You train like it is a final. He writes something down.'},
 {t:'Learn from the senior players',h:'Watch how the best do it',fx:{mor:10,tec:2,men:1},r:'You sit next to the captain at every meal. You ask him everything.'},
 {t:'Pull out to rest an injury',h:'Your club will be pleased',fx:{fit:14,mgr:9,mor:-6,fl:'natcold'},r:'Your club manager is delighted. The national one is not.'}]};
EV.push(NATEV);EVM.n_call=NATEV;
const finishN=finish;finish=function(s){const g0=s.ig,st=natSt(s);finishN(s);const l=s.last;if(!l)return;l.ig=s.ig-g0;
 if(l.caps)news(s,`You play ${l.caps} games for ${s.nat}${l.ig?` and score ${l.ig}`:''}.`,true,'November');
 else if(st==='youth'&&s.inj<.5){const u=yAge(l.age),n=ri(2,5),g=Math.min(n+2,Math.round(n*POS[s.pos].g*rnd(.6,1.9)));l.yn={u,n,g};s.yc=(s.yc||0)+n;s.yig=(s.yig||0)+g;if(s.ynu!==u){s.log.push({a:l.age,t:`Picked for ${s.nat} under-${u}s`,c:'',big:1});s.ynu=u}s.mor=clamp(s.mor+3,0,100);s.fame=clamp(s.fame+1.5,0,100);news(s,`${s.nat} pick you for the under-${u}s. You play ${n} games${g?` and score ${g}`:''}.`,true,'November')}};

const GULFEV={id:'g_nat',a:[21,37],w:99,when:s=>gulf(s)&&s.caps>0&&!s.fl.natquit,t:'Out of sight',x:s=>`The ${s.nat} manager rings. He says he cannot judge you in that league, and he has younger players starting in Europe every week.`,o:[
 {t:'"Come and watch me. I am still the best you have."',h:'Make him fly out',odds:s=>.2+(s.ovr-natStr(s))/25+s.men/400,win:{r:'He flies out. You score twice in 38 degrees. You stay in his plans.',fx:{fl:'gulfok',mor:12,men:2}},lose:{r:'He watches forty minutes and leaves before the traffic.',fx:{mor:-9,men:-1}}},
 {t:'Tell him you will come back to Europe',h:'Clubs will hear about it',fx:{fl:'scout',mgr:-10,mor:3},r:'Your agent starts making calls. Your club finds out from one of them.'},
 {t:'"I understand. Good luck."',h:'You made your choice',fx:{mor:-4,fit:8,men:1},r:'You watch the next squad announcement by the pool.'}]};
EV.push(GULFEV);EVM.g_nat=GULFEV;
const finishG=finish;finish=function(s){const g=gulf(s),u=states(s);finishG(s);if(!s.last||!g&&!u)return;const d=Math.round(g?6+s.fame*.13:3+s.fame*.04);s.fame=clamp(s.fame-d,0,100);if(g&&!s.fl.gulfn){s.fl.gulfn=1;news(s,'Incredible money, a beautiful house and nobody at home watching. Your fame is slipping.',false,'February')}
 if(g&&!s.last.caps&&s.caps>0&&!s.fl.natquit&&s.ovr>=natStr(s)-4.5)news(s,`${s.nat} leave you out. The manager says the league is not strong enough.`,false,'March')};

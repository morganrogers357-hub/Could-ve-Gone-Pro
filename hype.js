// What the internet thinks you are, next to what you really are. And what happens when clubs fight over you.
const gapOf=s=>Math.round(s.gap||0),netOvr=s=>Math.min(99,Math.round(s.ovr)+gapOf(s)),netOn=s=>!!s&&!s.over&&(s.kid||s.age<=20);
const addGap=(s,n)=>{s.gap=clamp((s.gap||0)+n,0,16)};
const netLine=s=>{const g=gapOf(s);return g>=9?'You are famous for being better than you are. Sooner or later a coach will see you in person.':g>=5?'Big clubs are calling about a player who does not exist yet.':g>=2?'The videos are kind to you. Nobody has noticed.':'What people see online is what you really are.'};
// ---------- posts that bend the truth, and one that does not
const GP={'The highlights edit':7,'The whole match, no cuts':-4};
const PEDIT=['The highlights edit','Only the good bits. You will look better than you are',.75,.45,{mor:5,hy:3},['sign him up NOW','how is this kid not famous','every touch is perfect??'],['where is the rest of the match','cut, cut, cut','so he had four good touches']],
 PFULL=['The whole match, no cuts','Coaches love it. The internet gets bored',.85,.05,{mgr:6,men:2},['finally, a real one','look at the running off the ball','this is how you get signed'],['skipped to the end','nothing happened','is it finished']];
PO.mum.unshift(PEDIT);PO.mum.push(PFULL);PO.kid.unshift(PEDIT);PO.kid.push(PFULL);
const doPostH=doPost;doPost=function(s,n){const b=soc(s).done,hy=s.hype||0;doPostH(s,n);if(s.kid)s.hype=Math.min(s.hype||0,Math.max(hy,62));const m=s.soc.mine;if(!netOn(s)||b===s.soc.done||!m||m.ok==null)return;const g=m.ok?GP[m.t]??2:-1,o=gapOf(s);addGap(s,g);const d=gapOf(s)-o;if(d)m.note+=`${m.note?', ':''}${d>0?'+':'−'}${Math.abs(d)} online rating`};
const postOptsH=postOpts;postOpts=function(s){const r=postOptsH(s);if(s.kid&&!r.some(x=>x.i===0))r[2]={i:0,t:PEDIT[0],h:PEDIT[1],p:PEDIT[2]};return r};
SP.push([s=>s.kid&&gapOf(s)>=5,'hate',s=>`went to see ${nmS(s)} play in real life. the video had better lighting`,1.6,0],[s=>s.kid&&gapOf(s)>=5,'wkw',s=>`${s.name}, ${s.age}. We rate this kid ${netOvr(s)} already. We have watched one minute and eleven seconds.`,3,1],[s=>s.kid&&gapOf(s)>=7,'edit',s=>`they don't make them like ${nmS(s)} anymore 😤 (i removed the bit with the own goal)`,3,1],[s=>s.kid&&gapOf(s)>=5,'scout',s=>`Drove three hours to watch the kid from the video. I would like to talk to whoever made the video.`,1.5,0]);
// ---------- clubs who have only seen the videos
const kidOff0=kidOffers;kidOffers=function(s){const g=gapOf(s),h=s.hype;if(g<4)return kidOff0(s);const real=h>40||(s.sq||0)>=1.15;s.hype=Math.max(h||0,26+g*4);const r=kidOff0(s);s.hype=h;if(!real)for(const o of r)if(lgInfo(s,s.lg[o.c]).tier<=2)o.net=1;return r};
// ---------- everyday decisions about all this
const mark=(e)=>{for(const o of e.o)if(o.gp){const g=o.gp;o.also=s=>addGap(s,g)}return e};
const HEV=[
{id:'h_edit',a:[9,15],w:16,t:'The lad with the editing app',x:'A boy in the year above makes football videos. He says he can turn your worst match into your best one. He wants a fiver and a mention.',o:[
 {t:'Let him loose',h:'You will look unreal',gp:6,fx:{mor:6,mgr:-3},r:'He has put lightning on your left foot. You lost that match 5–0.'},
 {t:'Real goals only, no tricks',h:'Honest, and still quite good',gp:2,fx:{men:2,mor:3},r:'It is thirty seconds long. It is a good thirty seconds.'},
 {t:'Spend the fiver on a ball',h:'Old school',fx:{tec:2,mgr:3},r:'You wear the ball out by Easter.'}]},
{id:'h_rank',a:[10,14],w:15,t:'Number one in the country',x:s=>`A website that nobody has heard of has ranked every under-${s.age+1} player in ${s.nat}. You are first. They have spelled your name wrong.`,o:[
 {t:'Share it everywhere',h:'Number one is number one',gp:6,fx:{mor:8,fan:-6},r:'Your mates change your name in the group chat to "Number One". It is not kind.'},
 {t:'Ask how they worked it out',h:'You are curious',fx:{men:3,mgr:3},r:'"Followers, mostly." You close the website.'},
 {t:'Print it for your nan',h:'And tell nobody else',fx:{mor:7,fan:3},r:'It goes on her fridge. She has corrected the spelling in pen.'}]},
{id:'h_real',a:[10,15],w:60,when:s=>gapOf(s)>=5,t:'They came to see the kid from the video',x:'There are sixty strangers on the touchline. After ten minutes you hear one of them say, "Is that him? He looked bigger on my phone."',o:[
 {t:'Give them the trick from the video',h:'In a real match, at real speed',odds:s=>clamp(.5+(s.tec-kexp(s.age))/26-gapOf(s)*.02,.15,.8),win:{r:'It works. Sixty phones go up. Forty-nine of them missed it.',fx:{mor:12,fan:6}},lose:{r:'You fall over. All sixty of them got it.',fx:{mor:-11,men:2}}},
 {t:'Play it simple and play it well',h:'Let the coaches see the real you',gp:-4,fx:{mgr:9,men:3},r:'The phones leave at half-time. The two men with notebooks stay.'},
 {t:'Pass to your mate all match',h:'He deserves the crowd',gp:-2,fx:{fan:13,mor:4},r:'He scores three. There is a video of him now. It has lightning on it.'}]},
{id:'h_boot',a:[12,15],w:14,when:s=>s.soc?.f>900,t:'Free boots',x:'A boot company has sent you a pair. All you have to do is post about them. They are bright pink, and half a size too small.',o:[
 {t:'Squeeze in and post it',h:'Free is free',gp:4,fx:{money:400,fit:-7,mor:4},r:'You look magnificent. You cannot feel your toes.'},
 {t:'Send them back',h:'Your old ones fit',fx:{men:2,mgr:4},r:'They send a bigger pair, and a note: "Nobody has ever sent them back before."'},
 {t:'Give them to your little teammate',h:'They fit him perfectly',fx:{fan:12,mor:5},r:'He sleeps in them.'}]}].map(mark);
KEV.push(...HEV);for(const e of HEV)EVM[e.id]=e;
const tagsH=tags;tags=function(s,o){const r=tagsH(s,o);if(o.gp)r.push([o.gp>0?'mid':'up',o.gp>0?`Online rating +${o.gp}`:'Less hype, more truth']);return r};
// ---------- the first day at a club that signed the video
const xpP=(s,k,b)=>clamp(.58+b-s.view.g0*.022+(s.kid?(s[k]-kexp(s.age)-1)/26:(s[k]-s.ovr)/40)+(s.mor-60)/500,.15,.88);
SCN.expo={len:2,x:[[s=>({t:'They have all seen the video',x:`First session at ${clubName(s,s.view.c)}. Online, you are a ${netOvr(s)}. In real life you are ${Math.round(s.ovr)}. The captain throws you a ball. "Go on, then. Do the thing."`,o:[
  {t:'Do the thing',h:'Skill. In front of everybody',p:xpP(s,'tec',-.06),w:'You do the thing. It goes quiet. Then eleven of them try it, and two fall over.',l:'The thing does not happen. The ball rolls into a bush. Somebody gets it for you, which is worse.'},
  {t:'"It took me sixty-one tries"',h:'Mind. Tell the truth',p:xpP(s,'men',.16),w:'They laugh, and it is a good laugh. You have a seat at lunch.',l:'Nobody laughs. Somebody says "sixty-one?" quite quietly.'},
  {t:'Outwork every one of them',h:'Body. Let your legs talk',p:xpP(s,'phy',.04),w:'You win every race there is, and some that were not races.',l:'These kids have been doing this four nights a week for years. You are sick behind a goalpost.'}]})],
 [s=>({t:'A word with the coach',x:'He has your video paused on his tablet. "I have got the internet\'s player here," he says, "and I have got mine out there. Which one turns up on Tuesdays?"',o:[
  {t:'Delete the app for a year',h:'Lose the hype. He will love you for it',w:'He puts the tablet in a drawer. "Good. Left foot. Every night. Off you go."',calm:1,fx:{men:3,mgr:8}},
  {t:'"Both. Watch me."',h:'Mind. Keep the followers and back it up',p:xpP(s,'men',-.04),w:'He tries not to smile. "All right. Tuesday, then."',l:'"We will see," he says. In football that means no.',lfx:{mor:-7}},
  {t:'Ask him what the video got wrong',h:'Then go and fix it',w:'He has a list. It is two pages long. By Christmas it is one.',fx:{tec:2,men:2}}]})]],
 after(s,v,o,ok){v.n+=ok?1:0;if(o.calm)v.calm=1;return v.i===1},
 end(s,v){const good=v.n>=2;if(v.calm){s.gap=(s.gap||0)*.25;soc(s).f=Math.round(soc(s).f*.9)}else if(!good){s.gap=(s.gap||0)*.3;s.hype=(s.hype||0)*.75;applyFx(s,{mor:-8})}
  s.xpr=good?1:-1;s.log.push({a:s.age,t:`First day at ${clubName(s,v.c)}`,c:good?'As good as the video':'Not quite the kid in the video',big:1});
  return good?{t:'The real thing',x:'By the end of the week nobody mentions the video. You will start the first match.',ok:1}:{t:'Found out',x:'The video comes down a fortnight later. You have a year to become the player in it.',ok:0}}};
const kidMoveH=kidMove;kidMove=function(s,o){kidMoveH(s,o);if(o.net)news(s,'They signed you from a video. Your coach had never seen you play.',undefined,'August');if(s.xpr){s.mgr=clamp(s.mgr+(s.xpr>0?16:-14),0,100);if(s.xpr>0)s.kprom=s.age}s.xpr=null};
const playKidH=playKid;playKid=function(s){const v=s.view,c=String(v.pick?.club||'');if(v.kid&&c.startsWith('ko:')&&gapOf(s)>=4&&!v.xp&&(s.xpA==null||s.age-s.xpA>=3)){v.xp=1;s.xpA=s.age;return scene(s,'expo','home',{home:v,c:v.ko[+c.slice(3)].c,g0:gapOf(s),go:1})}
 playKidH(s);const f=soc(s).f;s.gap=clamp((s.gap||0)*.62+clamp(Math.log10(f/1500)*1.5,0,3.5),0,16)};
const proEndH=proEnd;proEnd=function(s){proEndH(s);s.gap=s.age<=20?(s.gap||0)*.6:0};
// ---------- the clubs fight over you
const warUp=(o,f,v)=>{if(v.kd)o.m=Math.round(o.m*f/10)*10;else{o.bonus=nice((o.bonus||o.w*8)*f);o.w=nice(o.w*(1+(f-1)*.4))}};
const warIn=v=>v.cl.filter(o=>!o.out),warV=(v,o)=>v.kd?o.m:o.bonus||o.w*8,warLow=v=>warIn(v).sort((a,b)=>warV(v,a)-warV(v,b))[0],warTop=v=>warIn(v).sort((a,b)=>warV(v,b)-warV(v,a))[0];
const wN=(s,i)=>{const a=warIn(s.view);return clubName(s,a[i%a.length].c)},wL=s=>clubName(s,warLow(s.view).c);
const W_UP=s=>({t:'Let them fight',h:'Every bid goes up. One club might walk away',p:.68,w:'Nobody wants to be the one who lost you. Every bid goes up.',l:`${wL(s)} say they "do not do auctions", and go home.`,up:1.5,lup:1.08,walk:1});
const W_DAVE=s=>({t:'Leak it to Done Deal Dave',h:'More followers, more noise, more money',p:.6,w:'🚨 "Understand it is a THREE-HORSE RACE." He has used six sirens. The bids jump.',l:`He posts the wrong club. ${wL(s)} are so insulted that they pull out.`,up:1.4,lup:1,walk:1,fo:1.5,gp:2});
const W_SHOW=s=>({t:'Invite them all to watch you train',h:gapOf(s)>=5?'Skill. They have only ever seen the videos':'Skill. Show them what they are paying for',p:clamp(.74-gapOf(s)*.035+(s.mor-60)/400,.25,.85),w:'You have never trained better. One of them rings his chairman before you have finished.',l:'You have a shocker. You can see three men quietly changing a number.',up:1.6,lup:.75});
SCN.war={len:3,x:[
 [s=>({t:'Three cars outside your house',x:`${wN(s,0)}, ${wN(s,1)} and ${wN(s,2)} have all turned up on the same evening. Your mum has run out of mugs. Nobody will leave first.`,o:[W_UP(s),W_SHOW(s),W_DAVE(s)]}),
  s=>({t:s.kid?'They are at the school gates':'They are all in the same hotel',x:s.kid?`A man from ${wN(s,0)} is pretending to read a newspaper. A man from ${wN(s,1)} is in a hedge. ${wN(s,2)} have sent the mascot.`:`${wN(s,0)} are in the bar. ${wN(s,1)} are in the lift. ${wN(s,2)} have been sitting in the wrong meeting room for an hour.`,o:[W_UP(s),W_SHOW(s),W_DAVE(s)]})],
 [s=>({t:'It is getting silly',x:`${wN(s,0)} have put your face on a billboard. ${wN(s,1)} answer by sending a helicopter for your dad. It lands on next door's shed.`,o:[W_DAVE(s),W_UP(s),{t:'Tell them to calm down',h:'Nobody walks away. Bids go up a little',w:'They apologise. They have also brought cake.',up:1.15,fx:{men:3,mor:4}}]}),
  s=>({t:'The mascots are fighting',x:`${wN(s,0)} sent their mascot to your garden. So did ${wN(s,1)}. There is a seven-foot fox rolling about in your nan's roses, and it is losing.`,o:[W_UP(s),{t:'Film it and post it',h:'Everybody is going to see this',w:'Nine million views. The fox has been spoken to.',up:1.2,fo:2,gp:3,fx:{mor:9}},{t:'Go and help your nan',h:'Nobody walks away. Bids go up a little',w:'Two chairmen see you do it. Both of them write it down.',up:1.15,fx:{men:3,fan:5}}]})],
 [s=>{const k=s.view.kd;return{t:'Last call',x:`It closes at six. They all ask the same question: what would make you say yes?`,o:[
  {t:'Football. I want to play',h:k?'They all promise you a starting place':'They all promise you first-team football',w:'Every one of them writes it into the deal. One of them underlines it.',want:'play',fx:{mgr:2}},
  {t:k?'My family and my mates':'My family',h:k?'They all find room for your best friend':'They all offer a house for your family',w:k?'Your best friend finds out in double maths. He screams.':'Your mum picks the curtains before you have picked the club.',want:'fam',fx:{mor:6}},
  {t:'The biggest number',h:'Every bid goes up again',w:'Somebody\'s pen runs out of ink.',up:1.45,want:'cash'}]}}]],
 after(s,v,o,ok){const f=ok?o.up:o.lup;if(f)for(const c of warIn(v))warUp(c,f,v);if(!ok&&o.walk&&warIn(v).length>2)warLow(v).out=1;if(ok&&o.fo)soc(s).f=Math.round(soc(s).f*o.fo);if(ok&&o.gp)addGap(s,o.gp);
  if(o.want&&o.want!=='cash')for(const c of v.cl){if(v.kd)c.pk=o.want==='play'?'play':'mate';else c.perk=o.want==='play'?'first':'fam';delete c.yp}return v.i===2},
 end(s,v){const a=warIn(v),t=warTop(v);soc(s).f=Math.round(soc(s).f*1.35+200);if(v.kd)v.home.ko=a;else v.home.offers=[...a,...v.home.offers.filter(o=>!v.cl.some(c=>c.c===o.c))].slice(0,4);v.home.war=1;s.log.push({a:s.age,t:`${v.cl.length} clubs fought over you`,c:`${clubName(s,t.c)} bid the most`,big:1});
  return{t:`${a.length} clubs left. Your move.`,x:`${clubName(s,t.c)} have bid the most: ${warTx(v,t)}. The most money is not always the most football.`,ok:1}}};
const warTx=(v,o)=>v.kd?`${money(o.m)} for your family`:`${money(o.bonus||o.w*8)} to sign, ${money(o.w)} a week`;
const scPickH=scPick;scPick=function(s,i){scPickH(s,i);const v=s.view;if(!v.fin||v.rx)return;if(v.id==='war')v.rx=[mkPost(s,'trans',`🚨 ${warIn(v).length} clubs. One ${s.kid?'child':'teenager'}. ${s.name} decides TODAY. I am outside the house. I have been asked to leave the house.`,6,1),mkPost(s,s.kid?'mate':'pun',s.kid?'mate can you still come to mine on saturday':`${s.name} has more offers this week than we have had replies, ever`,1,1)];if(v.id==='expo')v.rx=[v.fin.ok?mkPost(s,'mate','told them you were actually good. nobody listens to me',.5,1):mkPost(s,'hate','called it. CALLED IT. i said it was the editing',2,0)]};
const scGoH=scGo;scGo=function(s){const v=s.view;if(v.cont!=='home'||!v.fin)return scGoH(s);s.view=v.home;if(v.go)(v.home.kid?playKid:playPro)(s)};
const warStart=(s,cl,kd)=>{const h=s.view;scene(s,'war','home',{home:h,cl:JSON.parse(JSON.stringify(cl)),kd})};
const warKid=s=>{const a=s.lg.map((l,i)=>i).filter(i=>i!==s.club&&s.lg[i]!=='L0'&&lgInfo(s,s.lg[i]).c===s.home&&lgInfo(s,s.lg[i]).tier<=2).sort((x,y)=>s.st[y]-s.st[x]).slice(0,wk(s)?7:14),out=[],ks=['house','coach','tour','kitx','school'].sort(()=>R()-.5);
 while(out.length<3&&a.length){const c=a.splice(ri(0,a.length-1),1)[0],pk=ks[out.length],o={c,pk,m:Math.round(rnd(1800,4200)*(wk(s)?2.2:1)/10)*10};if(pk==='coach')o.yk=pick([...'PSADFH']);if(!wk(s)&&gapOf(s)>=5)o.net=1;out.push(o)}return out};
// when: as soon as you are a wonderkid, or when the internet has decided that you are one
const kNextH=kNext;kNext=function(s){if(s.kid&&s.age>=9&&s.age<=15&&(wk(s)||(s.hype||0)+gapOf(s)*3>=64)&&(s.warA==null||s.age-s.warA>=2)){const cl=warKid(s);if(cl.length>2){s.warA=s.scA=s.age;kNextS(s);if(s.view.k==='home')return warStart(s,cl,1);return}}kNextH(s)};
const kGoH=kGo;kGo=function(s){const k=s.kid;kGoH(s);if(k&&!s.kid&&s.view.first&&s.view.wonder){const cl=s.view.offers.filter(o=>o.c!==s.boy);if(cl.length>2){s.warA=s.age;warStart(s,cl.slice(0,3),0)}}};
const pHomeH=proHome;proHome=function(s){pHomeH(s);const v=s.view;if(v.k==='home'&&wk(s)&&s.age>=17&&s.age<=21&&!s.loan&&(s.warA==null||s.age-s.warA>=2)){const cl=v.offers.slice(0,3);if(cl.length<3)for(const o of deluxe(s,3))if(cl.length<3&&!cl.some(x=>x.c===o.c))cl.push(o);if(cl.length>2){s.warA=s.age;warStart(s,cl,0)}}};
// ---------- pictures
const warBoard=(s,v,sh)=>{const t=warTop(v);return`<ul class="war">${v.cl.map(o=>`<li class="${o.out?'out':o===t?'top':''}">${sh(clubDef(s,o.c))}<b>${clubName(s,o.c).replace(/&/g,'&amp;')}</b><span>${o.out?'Gone home':warTx(v,o)}</span>${!o.out&&o===t?'<em>Top bid</em>':''}</li>`).join('')}</ul>`};
const netBox=s=>{if(!netOn(s)||s.view.start)return'';const a=Math.round(s.ovr),b=netOvr(s),w=x=>clamp(x/Math.max(40,b+12)*100,6,100);return`<section class="net"><h3>Online you, real you</h3><div class="nb on"><span>Online</span><i style="width:${w(b)}%"></i><b>${b}</b></div><div class="nb"><span>In real life</span><i style="width:${w(a)}%"></i><b>${a}</b></div><p>${netLine(s)}</p></section>`};
const mags=n=>`<span class="vh">${n.replace(/[&<>]/g,'')}</span>`+n.split(/\s+/).map((w,j)=>`<span class="mgw" aria-hidden="true">${[...w].map((c,i)=>`<i class="m${(i*3+j*2)%5}" style="--r:${((i*37+j*11)%5-2)*3}deg">${c.replace(/[&<>]/g,'')}</i>`).join('')}</span>`).join(' ');

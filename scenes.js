// Short scenes: two or three quick taps, one after another, between one season and the next.
// S.view={k:'scene',id,i:step,n:score,vr:[variant per step],past,fin,cont}. All of it is plain data, so it saves.
const sP=(s,k,b)=>s.kid?clamp(.56+b+(s[k]-kexp(s.age)-1)/24+(s.mor-60)/500,.12,.9):clamp(.5+b+(s[k]-clubStr(s,s.club))/60,.12,.9);
const nm1=s=>s.name.trim().split(/\s+/)[0],crowdNo=n=>n.toLocaleString('en-GB');
const SCN={
trial:{len:3,
 x:[[s=>({t:'Trial day',x:`Forty kids in numbered bibs on a cold Sunday. You are number 27. ${clubName(s,s.view.c)} have one place, and four coaches with clipboards.`,o:[
   {t:'Show them your best skills',h:'Skill',p:sP(s,'tec',0),w:'A coach writes something and shows it to the coach next to him.',l:'The ball gets stuck under your foot. Twice.'},
   {t:'Win every single sprint',h:'Body',p:sP(s,'phy',0),w:'You win six out of six. Somebody asks how old you are.',l:'Number 14 has legs like a giraffe. You come second every time.'},
   {t:'Talk, point, organise',h:'Mind',p:sP(s,'men',0),w:'"Who is that shouting?" says a coach. He is smiling.',l:'Nobody can hear you over thirty-nine other kids.'}]}),
  s=>({t:'Trial day',x:`${clubName(s,s.view.c)} are looking for one player. The car park is full by nine. Your bib comes down to your knees.`,o:[
   {t:'Volunteer to go first',h:'Mind',p:sP(s,'men',.02),w:'Everyone remembers the first one. You make it a good one.',l:'You get the drill wrong and thirty-nine kids learn from it.'},
   {t:'Take your man on, straight away',h:'Skill',p:sP(s,'tec',-.03),w:'He falls over. His dad looks at the floor.',l:'He takes it off you and says "unlucky", which is worse.'},
   {t:'Get stuck in',h:'Body',p:sP(s,'phy',.02),w:'You win the ball so hard that the drill stops.',l:'A whistle. "It is a warm-up, son."'}]})],
 [s=>({t:'Sixteen left',x:'Small-sided games now. Nobody on your team is passing to you. They are all here for the same place.',o:[
   {t:'Demand the ball',h:'Mind',p:sP(s,'men',-.02),w:'You get it, and you keep getting it.',l:'You shout for twelve minutes. You touch it three times.'},
   {t:'Go and win it yourself',h:'Body',p:sP(s,'phy',.02),w:'You take it off a kid on your own team. A coach laughs out loud.',l:'You run everywhere and arrive nowhere.'},
   {t:'One touch, pass, move',h:'Skill',p:sP(s,'tec',.02),w:'It looks easy. The coaches know that it is not.',l:'Your best pass goes to a man walking his dog.'}]}),
  s=>({t:'Sixteen left',x:'They put you in a position you have never played in your life.',o:[
   {t:'Work it out as you go',h:'Mind',p:sP(s,'men',.02),w:'After five minutes you look like you have always played there.',l:'You spend most of it asking where to stand.'},
   {t:'Play your own game anyway',h:'Skill',p:sP(s,'tec',-.05),w:'You drift back to where you belong and light it up.',l:'"I said right back." He says it three times.'},
   {t:'Just outrun everybody',h:'Body',p:sP(s,'phy',.02),w:'You are in every photo anybody took.',l:'Your legs go before the half-time oranges.'}]})],
 [s=>s.pos==='GK'?({t:'Six left',x:'Last five minutes, nil-nil. Their best kid is through on you, on his own.',o:[
   {t:'Rush out',h:'Body',p:sP(s,'phy',-.02),w:'You smother it at his feet. You both lie there for a second.',l:'He goes round you like a lamp post.'},
   {t:'Stand up and wait',h:'Mind',p:sP(s,'men',.02),w:'He blinks first and hits you with it.',l:'He waits longer than you do.'},
   {t:'Show him one side, dive the other',h:'Skill',p:sP(s,'tec',-.04),w:'Fingertips. The coaches actually clap.',l:'He goes the side you showed him.'}]})
  :({t:'Six left',x:'Last five minutes, nil-nil. You are through. A teammate is free to your left, and he wants this place as well.',o:[
   {t:'Shoot',h:'Skill',p:sP(s,'tec',-.04),w:'Bottom corner. You run to nobody in particular.',l:'Over the bar, over the fence, onto the A road.'},
   {t:'Square it to him',h:'Mind',p:sP(s,'men',.04),w:'He taps it in. The coaches write down your number, not his.',l:'He misses. Nobody writes anything.'},
   {t:'Go round the keeper',h:'Body',p:sP(s,'phy',-.02),w:'He dives. You are not there any more.',l:'He gets a hand on it. He is number 14, naturally.'}]})],
 [s=>({t:'One left',x:`"Number 27. Stay behind, please." ${clubName(s,s.view.c)} want you. There are forty kids in that car park and it is you.`,o:[
   {t:`Join the ${clubName(s,s.view.c)} academy`,h:'New kit, better coaching, no guarantees',join:1,w:'Your dad says nothing until you are on the motorway. Then he beeps the horn for about a mile.'},
   {t:`Stay with your mates at ${s.path==='sun'?s.boyName:clubName(s,s.club)}`,h:'You know you could have',w:'"You said no?" says your mum. Then she makes you a bacon sandwich.',fx:{mor:14,fan:12,men:2}}]})]],
 after(s,v,o,ok){if(o.join)v.join=1;const f=v.i+1-v.n;if(v.i<2&&f>=2)return 1;if(v.i===2)return v.n>=2?0:1;return v.i===3},
 end(s,v){s.tryA=s.age;if(v.i<3||v.n<2){applyFx(s,{mor:-9,men:2});s.log.push({a:s.age,t:`Trial at ${clubName(s,v.c)}`,c:'Not picked',big:0});return{t:v.i<2?'Sent home early':'So close',x:v.i<2?'They read out the numbers of the kids who are staying. You listen for 27 for longer than you need to.':'"We are going with number 14." He is nice about it. That is the annoying thing.',ok:0}}
  if(v.join){const f=s.fan;kJoin(s,'acad',v.c);s.fan=clamp(f-8,10,60);s.mgr=62;s.mor=clamp(s.mor+14,0,100);s.boot=1;s.log.push({a:s.age,t:`Won a trial at ${clubName(s,v.c)}`,c:'One of forty',big:1});return{t:'You got it',x:`You join the ${clubName(s,v.c)} academy. Training is on Tuesday.`,ok:1}}
  s.log.push({a:s.age,t:`Won a trial at ${clubName(s,v.c)}`,c:'Stayed with your mates',big:1});return{t:'Same time next week',x:'You go back to your mates. They have heard, obviously. Everybody has heard.',ok:1}}},
viral:{len:2,
 x:[[s=>({t:'Your clip has gone everywhere',x:s.pos==='GK'?'Somebody\'s dad filmed your triple save on Saturday. By Monday four million people have seen it. A man in Peru has put music on it.':'Somebody\'s dad filmed your goal on Saturday. By Monday four million people have seen it. A man in Peru has put music on it.',o:[
   {t:'Post more of them',h:'Hype up. Your coach will hate it',w:'You are recognised in a chip shop.',hy:12,fx:{fan:-3,mgr:-7,mor:6}},
   {t:'Do the breakfast TV interview',h:'Mind',p:sP(s,'men',.02),w:'You are funny. The presenter falls off the sofa.',hy:10,fx:{mor:9,fan:4},l:'You say "um" thirty-one times. Somebody counts.',lhy:4,lfx:{mor:-6,men:1}},
   {t:'Give your phone to your mum',h:'Let it pass',w:'She answers the comments herself. She is brutal.',hy:3,fx:{men:3,mgr:7}}]})],
 [s=>({t:'The next Saturday',x:'There are usually eleven parents and a dog. Today there are three hundred people round the pitch, all holding phones, all waiting for you to do it again.',o:[
   {t:'Try to do it again',h:'Skill',p:sP(s,'tec',-.12),w:'You do it again. The noise is ridiculous. The dog runs on.',hy:16,fx:{mor:14,fan:6,fl:'clip'},l:'You fall over the ball. That one gets nine million.',lhy:-8,lfx:{mor:-14,men:3,fl:'clip'}},
   {t:'Play your normal game',h:'Mind',p:sP(s,'men',.08),w:'You are the best player on the pitch and you do nothing silly. The scouts stay longer than the phones.',hy:7,fx:{men:2,mgr:6},l:'You can hear every single one of them. You hide a bit.',lhy:-3,lfx:{mor:-7,men:2}},
   {t:'Set up your mates instead',h:'They deserve a bit of it',w:'You make three goals. They carry you off, badly.',hy:2,fx:{fan:14,mor:8}}]})]],
 after:(s,v)=>v.i===1,
 end(s,v){const old=s.hype||0;s.hype=clamp(old+v.hy,0,Math.max(old,40));s.seen.viral=1;s.echo.push({id:'a_clip',y:ri(3,7),a:s.age,why:'Four million views'});s.log.push({a:s.age,t:'Your clip went viral',c:v.hy>18?'And you backed it up':v.hy<4?'It did not last':'Four million views',big:1});
  return v.hy>18?{t:'They will be back',x:'More scouts than parents by the end of the month. People expect something every week now.',ok:1}:v.hy<4?{t:'Yesterday\'s news',x:'By Wednesday it is a cat on a trampoline. Your coach looks relieved.',ok:0}:{t:'It calms down',x:'The phones go. A couple of scouts do not.',ok:1}}},
saga:{len:3,meter:1,
 x:[[s=>({t:`${clubName(s,s.view.c)} want you`,x:`They bid ${money(s.view.fee)}. ${clubName(s,s.club)} said no before anybody told you. Your phone has ninety-one messages.`,o:[
   {t:'Hand in a transfer request',h:'In writing. The fans will find out',dn:.22,w:'It is on the news before you get back to your car.',fx:{fan:-15,mgr:-8}},
   {t:'Knock on the manager\'s door',h:'Ask him quietly',p:clamp(.35+(s.mgr-40)/120,.15,.85),w:'"If the money is right, I will not stand in your way."',dn:.17,l:'"You have a contract." He goes back to his sandwich.',ldn:0,lfx:{mgr:-7}},
   {t:'Tell everyone you are staying',h:'Better pay, and the fans will love you',stop:1,w:'You kiss the badge. They give you a rise.',stay:1,fx:{fan:18,mgr:10,mor:5}}]})],
 [s=>({t:'Pre-season',x:`The plane to the training camp leaves at noon. ${clubName(s,s.view.c)} say they will bid again, if they think you are pushing.`,o:[
   {t:'Do not get on the plane',h:'A strike, basically. Two weeks\' wages fined',dn:.24,w:'There is an empty seat with your name on it. Somebody takes a photo.',fx:{fan:-17,mgr:-15,wk:-2,fit:-8}},
   {t:'Train harder than anyone',h:'Leave through the front door',dn:.07,w:'The manager cannot fault you, and he does try.',fx:{mgr:6,fit:7,fan:4}},
   {t:'Let your agent talk to the papers',h:'It could go either way',p:.55,dn:.18,w:'"Dream move." Your price drops overnight.',fx:{fan:-6,fame:3},l:'He gets the name of the club wrong.',ldn:-.05,lfx:{fan:-8,mor:-4}}]})],
 [s=>({t:'Deadline day, 9 p.m.',x:`A second bid. The two chairmen are £2m apart and not speaking. There are two hours left.`,o:[
   {t:'Give up money you are owed',h:`Costs you ${money(s.view.owe)}`,dn:.2,w:'You sign it away on the bonnet of a car.',cost:1},
   {t:'Drive to their training ground',h:'You might look very silly',p:.5,dn:.26,w:'They let you in. That usually means something.',fx:{fame:4},l:'You sit in the car park with a petrol station pasty. It is on television.',ldn:-.08,lfx:{fame:5,fan:-5,mor:-5}},
   {t:'Call it off',h:'Say sorry and mean it',stop:1,w:'You ring the manager. "Good lad," he says. "Bring your boots."',fx:{mgr:9,fan:6}}]})]],
 after:(s,v,o)=>o.stop||v.i===2,
 end(s,v){s.sagaS=s.season;const X=clubName(s,v.c),me=clubName(s,s.club);if(v.stay){s.wage=nice(s.wage*1.15);s.log.push({a:s.age,t:`${X} came for you`,c:`You stayed at ${me}`,big:1});if(!has(s,'loyal')&&!has(s,'merc'))applyFx(s,{tr:'loyal'});return{t:'Going nowhere',x:`${X} buy somebody else. The fans at ${me} have a new song, and it is about you.`,ok:1}}
  if(v.stop){s.log.push({a:s.age,t:`${X} came for you`,c:'You called it off',big:1});return{t:'You are staying',x:'It is awkward for a week. Then you score, and it is not awkward.',ok:1}}
  if(R()<clamp(v.n,.05,.92)){s.sagaO={c:v.c};s.log.push({a:s.age,t:`Forced a move to ${X}`,c:money(v.fee),big:1});return{t:'10.58 p.m. It is done',x:`The papers go through with two minutes left. ${X} have your contract ready. All you have to do is sign it.`,ok:1}}
  s.mor=clamp(s.mor-14,0,100);s.log.push({a:s.age,t:`The move to ${X} fell through`,c:'',big:1});return{t:'Eleven o\'clock',x:`The window shuts. You are a ${me} player. Tomorrow you have to walk into that dressing room.`,ok:0}}},
testi:{len:3,
 x:[[s=>({t:'Your testimonial',x:`${clubName(s,s.view.c)} want to give you a proper goodbye. One last match, your name on the programme, all the money to charity. Who do you want to play?`,o:[
   {t:'The old enemy',h:'It will sell out. It will also get lively',m:1.15,w:'There are eleven bookings in a friendly.',lg:4},
   {t:'A team of legends',h:'Old friends, bad knees',m:1.05,w:'Two of them need a lie-down after the warm-up.',lg:6},
   {t:s.boyName,h:'Your old Sunday league team',m:.85,w:'They come in a minibus. Their goalkeeper asks everyone for a selfie.',lg:12}]})],
 [s=>({t:'Sixty minutes',x:'You can bring one person on to play next to you.',o:[
   ...(s.kids?[{t:'Your kid',h:'In a shirt that comes down to the knees',g:'your kid',w:'The whole ground stands up. You pretend that you have something in your eye.',lg:8}]:[{t:'Your dad',h:'He has had his boots on since breakfast',g:'your dad',w:'He gives the ball away and blames the pitch. You have waited thirty years for this.',lg:8}]),
   {t:'The kit man',h:'Thirty years at the club, never once on the pitch',g:'the kit man',w:'He plays in his own trainers. He gets the biggest cheer of the day.',lg:9},
   {t:`${s.rival.n}`,h:'All those years against each other',g:s.rival.n.split(' ')[0],w:'You pass to each other all afternoon. It turns out you would have been brilliant.',lg:7}]})],
 [s=>({t:'The last minute',x:'Penalty. The referee is not even pretending that it was a foul. Everybody in the ground is standing.',o:[
   {t:'Take it properly',h:'Low and hard',p:.78,w:'It goes in off the post. The keeper dives out of politeness.',lg:8,l:'Saved. The keeper looks like he wants to apologise.',llg:4},
   {t:'Chip it down the middle',h:'One last bit of cheek',p:.5,w:'It takes about a week to come down. It goes in.',lg:16,l:'He just stands there and catches it. You are laughing before he is.',llg:6},
   {t:`Give the ball to ${s.view.g}`,h:'It was never about you',p:.65,w:'It goes in, and you are the first one there.',lg:14,l:'It hits the corner flag. It gets an ovation anyway.',llg:9}]})]],
 after:(s,v)=>v.i===2,
 end(s,v){s.legacy+=v.lg;s.testi={n:v.att,c:clubName(s,v.c)};s.log.push({a:s.age,t:`Testimonial at ${s.testi.c}`,c:`${crowdNo(v.att)} came to say goodbye`,big:1});return{t:`${crowdNo(v.att)} people`,x:'They stay long after the whistle. You walk round the pitch once, slowly, and then once more because nobody wants to be the one to turn the lights off.',ok:1}}}};
const scStep=(s)=>{const v=s.view;return SCN[v.id].x[v.i][v.vr[v.i]||0](s)};
const scene=(s,id,cont,d)=>{s.view={k:'scene',id,i:0,n:0,hy:0,lg:0,vr:SCN[id].x.map(a=>ri(0,a.length-1)),cont,...d}};
function scPick(s,i){const v=s.view,S0=SCN[v.id],o=scStep(s).o[i];if(!o||v.fin)return;const ok=o.p==null||R()<o.p;
 if(v.id==='trial'&&v.i<3)v.n+=ok?1:0;else if(S0.meter)v.n+=(ok?o.dn:o.ldn)||0;v.hy+=(ok?o.hy:o.lhy)||0;v.lg+=(ok?o.lg:o.llg)||0;if(o.m)v.att=Math.round(v.att*o.m);if(o.g)v.g=o.g;if(o.stay)v.stay=1;if(o.stop)v.stop=1;if(o.cost)s.money-=v.owe;
 const fx=ok?o.fx:o.lfx;if(fx)applyFx(s,fx);v.past={t:o.t,r:ok?o.w:o.l,ok:o.p==null?null:ok};if(S0.after(s,v,o,ok))v.fin=S0.end(s,v);else v.i++}
function scGo(s){const v=s.view;if(!v.fin)return;if(v.cont==='kid')kNext(s);else if(v.cont==='pro')proHome(s);else retire(s,v.why)}
// ---------- when they happen: at most one every other season
const quiet=s=>s.scA==null||s.age-s.scA>=2;
const kNextS=kNext;kNext=function(s){if(s.kid&&s.age>=8&&s.age<=14&&quiet(s)){
  if((s.sq||0)>=.95&&!s.seen.viral&&s.age>=10&&R()<.16){s.scA=s.age;return scene(s,'viral','kid')}
  if(s.path==='sun'&&(s.tryA==null||s.age-s.tryA>=2)&&R()<(s.tryA==null&&s.age>=10?.55:.3)){const lead=s.ovr-kexp(s.age),a=s.lg.map((l,i)=>i).filter(i=>s.lg[i]!=='L0'&&lgInfo(s,s.lg[i]).c===s.home),T=i=>lgInfo(s,s.lg[i]).tier,w=a.filter(i=>lead>1.5?T(i)<=2:T(i)>=2&&T(i)<=4);s.scA=s.age;return scene(s,'trial','kid',{c:pick(w.length?w:a)})}}
 kNextS(s)};
const pHomeS=proHome;proHome=function(s){const l=s.last;
 if(l&&!s.loan&&!l.loan&&s.years>=1&&s.age>=20&&s.age<=31&&l.apps>15&&l.rat>=6.75&&l.club===s.club&&(s.sagaS==null||s.season-s.sagaS>=5)&&!s.sagaO&&R()<.38){const st=clubStr(s,s.club),a=s.st.map((x,i)=>i).filter(i=>i!==s.club&&i!==s.boy&&s.lg[i]!=='L0'&&s.lg[i]!=='A1'&&lgInfo(s,s.lg[i]).tier<=2&&s.st[i]>=st+4&&s.st[i]<=s.ovr+3&&(R()<.4||lgInfo(s,s.lg[i]).c===leagueOf(s).c));
  if(a.length){s.sagaS=s.season;return scene(s,'saga','pro',{c:pick(a),n:.18,fee:+(valueOf(s)*1.1).toPrecision(2),owe:nice(s.wage*8)})}}
 pHomeS(s);if(s.sagaO&&s.view.k==='home'){const o=mkOffer(s,s.sagaO.c,4);o.w=nice(o.w*1.1);s.view.offers=[o,...s.view.offers.filter(x=>x.c!==o.c)].slice(0,3);s.view.pick.club='move:0'}s.sagaO=null};
const retS=retire;retire=function(s,why){if(why!=='banned'&&!s.testi&&s.hist.length&&s.age>=30){const m={};for(const h of s.hist){const x=m[h.c]=m[h.c]||[0,0];x[0]+=h.m;x[1]++}const[c,x]=Object.entries(m).sort((a,b)=>b[1][0]-a[1][0])[0];
  if(x[0]>=250&&x[1]>=7||s.legacy>=320&&x[0]>=130){const st=s.st[c],cap=st<48?900:st<56?4500:st<64?11e3:st<71?22e3:st<78?32e3:st<84?46e3:62e3;return scene(s,'testi','end',{c:+c,why,g:'',att:Math.round(cap*rnd(.72,.96))})}}
 retS(s,why)};
// the old single card said the same thing as the new scene
for(let i=KEV.length-1;i>=0;i--)if(KEV[i].id==='h_clip')KEV.splice(i,1);
const CLIPEV={id:'a_clip',e:1,t:'That clip again',x:'You have a quiet game on live television. At full time they play the video of you as a kid, with the music from Peru.',o:[
 {t:'Laugh along with it',h:'You were good, to be fair',fx:{mor:6,fame:4,men:1},r:'You do the commentary yourself. It gets more views than the first one.'},
 {t:'Recreate it for charity',h:'In front of everybody',odds:s=>clamp(.35+s.tec/250,.3,.75),win:{r:'First take. The internet falls over.',fx:{fame:9,fan:9,mor:9}},lose:{r:'Forty-one takes. They use all of them.',fx:{fame:6,mor:-5}}},
 {t:'Ask them never to play it again',h:'You are not that kid any more',fx:{men:2,fan:-5,mgr:4},r:'They play it the next week. You have gone up in the dressing room, though.'}]};
EV.push(CLIPEV);EVM.a_clip=CLIPEV;

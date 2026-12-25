const $=id=>document.getElementById(id);
function el(tag,text,cls){const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e}
function btn(text,fn,cls='chip'){const b=el('button',text,cls);b.type='button';b.onclick=()=>fn(b);return b}
function say(id,...lines){$(id).replaceChildren(...lines.map(l=>typeof l==='string'?el('div',l):l))}
function conf(p,label='Confidence'){p=Math.round(p);const w=el('div',null,'conf'),m=el('div',null,'meter'),f=el('div');f.style.width=p+'%';m.append(f);m.setAttribute('aria-hidden','true');w.append(el('span',`${label}: ${p}% (${p>=80?'High':p>=60?'Medium':'Low'})`),m);return w}
const press=(b,on)=>b.setAttribute('aria-pressed',on);
/* tabs */
const tabs=[...document.querySelectorAll('[role=tab]')];
function show(t){tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;$(x.getAttribute('aria-controls')).hidden=!on});stopBeat();window.scrollTo(0,0)}
tabs.forEach((t,i)=>{t.onclick=()=>show(t);t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=tabs[(i+d+tabs.length)%tabs.length];show(n);n.focus()}}});
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const t=$('t-'+b.dataset.go);show(t);t.focus()});
/* next word */
const stems=[['If I want adults to respect my decisions, I',[['need',62,[['to',85,[['follow through',45],['explain my plan',35],['listen too',20]]],['more practice',15]]],['should',38,[['show them',55,[['I keep my word',60],['my plan',40]]],['ask for a chance',45]]]]],
['I have a craving for',[['mango',46,[['with chili and lime',55],['with sticky rice',30],['in a smoothie',15]]],['chips',30,[['and salsa',60],['with extra spice',40]]],['noodles',24,[['that are really hot',65],['in warm broth',35]]]]]];
let stem=0,path=[];
function lm(){let o=stems[stem][1];path.forEach(p=>o=p[2]||[]);const done=!o.length;
say('lm',[stems[stem][0],...path.map(p=>p[0])].join(' ')+(done?'.':' ___'),...(done?[]:[conf(Math.max(...o.map(x=>x[1])),'Confidence in top next piece')]));
$('lmBtns').replaceChildren(...o.map(x=>btn(`${x[0]} ${x[1]}%`,()=>{path.push(x);lm()})));
$('lmSurprise').disabled=done;[...$('stems').children].forEach((b,i)=>press(b,i===stem))}
stems.forEach(([s],i)=>$('stems').append(btn(s+' …',()=>{stem=i;path=[];lm()})));
$('lmSurprise').onclick=()=>{let o=stems[stem][1];path.forEach(p=>o=p[2]||[]);let r=Math.random()*o.reduce((s,x)=>s+x[1],0);path.push(o.find(x=>(r-=x[1])<0)||o[0]);lm()};
$('lmReset').onclick=()=>{path=[];lm()};lm();
/* tokens */
function tok(){const out=[];($('tokIn').value.match(/['’]\w+|\w+|[^\w\s]/g)||[]).forEach(w=>{let m=w.match(/^(.*?(\w))(\2{2,})$/i);if(m)return out.push(m[1],m[3]);m=w.match(/^(un|re|pre)?(.+?)(ing|ly|ably|ed|ness|y|s)?$/i);(w.length>5&&m?m.slice(1).filter(Boolean):[w]).forEach(p=>out.push(p))});
$('toks').replaceChildren(...out.slice(0,60).map(p=>el('span',`${p} · ${[...p.toLowerCase()].reduce((s,c)=>(s*31+c.charCodeAt(0))%9973,7)}`,'tok')),el('b',`${out.length} tokens`))}
$('tokIn').oninput=tok;tok();
say('san','The city of San ___');
[['Francisco',55],['Diego',22],['Jose',15],['Antonio',8]].forEach(([n,p])=>{const w=el('div',null,'opt'),m=el('div',null,'meter'),f=el('div');f.style.width=p+'%';m.append(f);w.append(btn(`${n} ${p}%`,()=>say('san',`The city of San ${n}`)),m);$('sanBtns').append(w)});
/* question sets */
function quiz(box,list){list.forEach(([q,opts,c])=>{const d=el('div',null,'item'),fb=el('p'),r=el('div',null,'row');fb.setAttribute('aria-live','polite');opts.forEach(([a,msg])=>r.append(btn(a,b=>{[...r.children].forEach(x=>press(x,x===b));fb.textContent=msg})));d.append(el('p',q),...(c?[conf(c,'Phone’s confidence')]:[]),r,fb);$(box).append(d)})}
const check='Good move. Find the place’s own page or call them.',trust='Risky. It sounds sure, but that does not prove it.';
quiz('hall',[['Phone: “Moonbeam Skate Park is open until midnight every day.”',[['Trust it',trust],['Check it',check]],97],['Phone: “The Olivia Dean concert is free for students. I read it on their site.”',[['Trust it',trust+' AI can even make up where it found something.'],['Check it',check]],92],['Phone: “Wear layers. Evenings can be cool.”',[['Use as a tip','Fine for a small choice. Still check the weather.'],['Check the forecast','Smart. A forecast has today’s facts.']],64]]);
/* know it to catch it */
[['Fact check: WNBA','AI says: “A made free throw is worth 2 points.”','The claim is wrong. A made free throw is worth 1 point. If you know basketball, you catch it fast.','Check it in the WNBA rule book','https://cdn.wnba.com/sites/4/2025/04/2025-WNBA-Official-Rule-Book.pdf'],
['Debug: math in code','You want the average of 90, 60 and 90. AI writes: 90 + 60 + 90 / 3','The code is wrong. It gives 180, which is higher than every score. Code divides before it adds. The fix is (90 + 60 + 90) / 3, which gives 80. Knowing what an average is helps you spot it.'],
['Flag bias: scholarships','AI says: “Scholarships are only for straight-A students and star athletes. Do not bother to apply.”','This is an unfair tilt. It decides who belongs before you even look. Scholarships can be based on grades, talent, interests, money needs or background. Read who can apply, and ask your school counselor.','See the kinds of scholarships (Federal Student Aid)','https://studentaid.gov/understand-aid/types/scholarships']].forEach(([title,claim,why,link,url])=>{
const d=el('div',null,'item'),fb=el('div'),r=el('div',null,'row');fb.setAttribute('aria-live','polite');
[['Looks right','Look again. '],['Something is off','You caught it. '],['I’m not sure','Good call to say so. Look it up or ask. ']].forEach(([a,start])=>r.append(btn(a,b=>{[...r.children].forEach(x=>press(x,x===b));fb.replaceChildren(el('p',start+why));if(url){const l=el('a',link);l.href=url;l.target='_blank';l.rel='noopener';fb.append(l)}})));
d.append(el('h4',title),el('p',claim),r,fb);$('know').append(d)});
[['Ask today','One step is confusing. A classmate or teacher shows you in 5 minutes. Problem stays small.'],['Ask next week','The next lessons use that step. Now you have 3 things to catch up on. Help still works. It takes longer.'],['Wait a month','There is a test, and you feel lost. You may start to think “I’m not a math person.” That is not true. It is still not too late. Ask now, and take it one step at a time.']].forEach(([a,msg])=>$('when').append(btn(a,b=>{[...$('when').children].forEach(x=>press(x,x===b));say('whenOut',msg)})));
/* post-it examples */
[['“Steph Curry grew up in the Bay Area.”','It sounds true, but it is wrong. He plays for the Golden State Warriors. But he was born in Akron, Ohio. He mostly grew up in Charlotte, North Carolina.','https://en.wikipedia.org/wiki/Stephen_Curry','Wikipedia'],
['“Glizzies grow on trees.”','Clearly false. “Glizzy” is slang for a hot dog.'],
['“Bad Bunny grew up in Puerto Rico.”','True. He was born in Bayamón and raised in Vega Baja.','https://www.britannica.com/biography/Bad-Bunny','Britannica']].forEach(([q,a,url,name])=>{const d=el('div',null,'item'),ans=el('p',a);ans.hidden=true;if(url){const l=el('a',name);l.href=url;ans.append(' Source: ',l)}d.append(el('p',q),btn('Guess, then tap to check',b=>{ans.hidden=!ans.hidden;press(b,!ans.hidden)}),ans);$('postit').append(d)});
/* pixels */
const bits=Array(36).fill(0),hues=[0,30,55,130,215,280];
function paintPix(){bits.forEach((v,i)=>{const h=hues[i/6|0],bg=v?`hsl(${h} 70% 30%)`:`hsl(${h} 80% 90%)`,b=$('pix').children[i],n=$('nums').children[i];b.style.background=n.style.background=bg;n.style.color=v?'#fff':'#201c2e';n.textContent=v;press(b,!!v)})}
bits.forEach((_,i)=>{const b=btn('',()=>{bits[i]^=1;paintPix()},'');b.setAttribute('aria-label',`Square row ${(i/6|0)+1}, column ${i%6+1}`);$('pix').append(b);$('nums').append(el('span'))});paintPix();
$('pixClear').onclick=()=>{bits.fill(0);paintPix()};
/* drip sorter: [comfy, shine, structure] */
const A='Chill',B='Dressed up';
const fits=[['Gray hoodie',[9,1,1]],['Satin shirt',[4,9,5]],['Joggers',[9,2,2]],['Blazer',[3,2,9]],['Beat-up sneakers',[8,1,3]],['Shiny loafers',[3,8,8]]];
const tests=[['Fleece pajama pants',[10,1,1]],['Sequin blazer',[2,10,9]],['Velvet tracksuit (edge case)',[8,7,3]]];
let labels={};
const fitPics=['hoodie','satin','joggers','blazer','sneakers','loafers'],testPics=['pajamas','sequin','velvet'];
const fitPic=(n,alt)=>{const i=el('img',null,'fitpic');i.src=`img/fits/${n}.webp?v=2`;i.alt=alt;i.width=i.height=300;return i};
function drip(){$('train').replaceChildren();labels={};fits.forEach(([n],i)=>{const r=el('div',null,'fit');r.append(fitPic(fitPics[i],n),el('b',n),...[A,B].map(l=>btn(l,b=>{labels[i]=l;[...r.querySelectorAll('button')].forEach(x=>press(x,x===b));say('vis',`Examples labeled: ${Object.keys(labels).length} of ${fits.length}`)})));$('train').append(r)});say('vis','Label some fits to train me.')}
$('visTest').onclick=()=>{const c={};[A,B].forEach(l=>{const g=fits.filter((_,i)=>labels[i]===l);if(g.length)c[l]=[0,1,2].map(k=>g.reduce((s,f)=>s+f[1][k],0)/g.length)});
if(!c[A]||!c[B])return say('vis','I need one example of each group.');
say('vis',...tests.map(([n,f],i)=>{const d=l=>Math.hypot(...f.map((v,k)=>v-c[l][k])),a=d(A),b=d(B),p=Math.round(Math.max(a,b)/(a+b)*100),g=a<b?A:B;const w=el('div',null,'fitres');w.append(fitPic(testPics[i],n),el('div',p<60?`${n}: not sure. You decide.`:`${n}: ${g}`),conf(p));return w}),'Does this match your style? Change your names and test again.')};
$('visReset').onclick=drip;drip();
/* social feed recommender */
const reels=[['🧵 Thrift flip jacket','style'],['👟 Sneaker restock tips','style'],['🏀 Three-point drill','sports'],['⚽ Wild goal replay','sports'],['🍜 Spicy noodle test','food'],['🌭 Glizzy taste ranking','food'],['🎹 Beat from kitchen sounds','music'],['🎤 Fan concert clip','music'],['🐶 Puppy in a tiny hat','pets'],['🐈 Cat vs. cucumber box','pets']];
const ads={style:'Ad: Vintage denim drop',sports:'Ad: Basketball shoes',food:'Ad: Hot sauce 3-pack',music:'Ad: Wireless headphones',pets:'Ad: Silly pet costumes'},friends={style:.1,sports:.45,food:.35,music:.1,pets:0},hearts=new Set();
function rec(){const m=$('mix').value/100;$('mixV').textContent=Math.round(m*100)+'%';
const mine={};hearts.forEach(i=>mine[reels[i][1]]=(mine[reels[i][1]]||0)+1/hearts.size);
const list=Object.keys(ads).map(t=>{const a=(1-m)*(mine[t]||0),f=m*friends[t];return{t,v:a+f,a,f}}).sort((x,y)=>y.v-x.v),top=list[0];
if(!top.v)return say('rec','Like a reel to start. The app has nothing to go on yet.');
say('rec',el('small','Sponsored'),el('b',ads[top.t]),`Why this ad? Your likes added ${Math.round(top.a*100)} points. Friends added ${Math.round(top.f*100)}.`,...list.map(x=>{const w=el('div'),b=el('div',null,'bar');b.style.width=Math.max(x.v*100,0)+'%';if(!x.v)b.style.minWidth='0';w.append(el('span',`${x.t}: ${Math.round(x.v*100)}`),b);return w}))}
reels.forEach(([n],i)=>{const b=btn(n+'  ♡',()=>{hearts.has(i)?hearts.delete(i):hearts.add(i);press(b,hearts.has(i));b.textContent=n+(hearts.has(i)?'  ♥':'  ♡');rec()},'chip reel');press(b,false);$('feed').append(b)});$('mix').oninput=rec;rec();
/* story ranking */
const people=[['Ari','best friend',8],['Jo','teammate',5],['Lee','cousin',2],['Sam','classmate',1],['Shop','a brand',0]],moves=[['Message or reply',5],['Search or visit profile',3],['Like or vote in a poll',2],['Watch all the way',1],['Tagged or Close Friends',2],['Skip',-2]];
let score,pick=0,over=false;
const face=i=>{const m=el('img',null,'av');m.src=`img/who/${people[i][0].toLowerCase()}.webp`;m.alt='';m.width=m.height=56;return m};
function stories(){const order=people.map((p,i)=>i).sort((a,b)=>score[b]-score[a]||people[a][2]-people[b][2]);
[...$('who').children].forEach((b,i)=>press(b,i===pick));
$('tray').replaceChildren(...order.map(i=>{const d=el('div',null,'ring');d.append(face(i),el('b',people[i][0]),el('small',`${score[i]} pts`),el('small',`${people[i][2]} hr ago`));return d}));
/* viewer list: people[i][2] also stands for how long ago they viewed */
const v=people.map((p,i)=>i).filter(i=>i<4).sort((a,b)=>over?score[b]-score[a]:[30,2,11,1][a]-[30,2,11,1][b]);
press($('v1'),!over);press($('v2'),over);
say('viewers',el('b',over?'Theory: closest first':'Newest viewer first'),...v.map(i=>`${people[i][0]}, viewed ${[30,2,11,1][i]} min ago`))}
people.forEach(([n,r],i)=>{const b=btn(`${n} (${r})`,()=>{pick=i;stories()});b.prepend(face(i));$('who').append(b)});
moves.forEach(([n,p])=>$('acts').append(btn(`${n} ${p>0?'+':''}${p}`,()=>{score[pick]=Math.max(0,score[pick]+p);stories()},'btn alt')));
function stReset(){score=[4,3,2,1,0];pick=0;over=false;stories()}
$('v1').onclick=()=>{over=false;stories()};$('v2').onclick=()=>{over=true;stories()};$('stReset').onclick=stReset;stReset();
/* beat lab: 8 bars of 4 beats; each beat splits into 4 (sixteenths) or 3 (triplets) */
const rows=['Kick','Snare','Clap','Hat','Open hat','808 bass','Keys','Vocal','Chops'],stemOf=[0,0,0,0,0,1,2,3,4],STEMS=['Drums','Bass','Melody','Vocals','Chops'],CHOP=8,BARS=8,muted=new Set(),off=new Set(),grids={},own={};
let div=4,grid,ac,timer,step=0,cur=0,nextAt=0,master,noise,queue=[],size=4,looping=false,ls=0,k=0,loopBuf=null,slice=1,chopSrc=null;
[4,3].forEach(d=>{const g=grids[d]=rows.map(()=>Array(BARS*4*d).fill(0));for(let b=0;b<BARS;b++){const o=b*4*d;g[0][o]=g[0][o+2*d]=g[1][o+d]=g[1][o+3*d]=1;for(let q=0;q<4;q++){g[3][o+q*d]=g[3][o+q*d+d-(d===4?2:1)]=1}g[5][o]=g[6][o]=1;if(b%2)g[7][o+2*d]=1}});
const len=()=>BARS*4*div,mod=n=>((n%len())+len())%len();
const sizes=()=>div===4?[1,2,4,8,16,32,64,128]:[1,2,3,6,12,24,48,96,99];
function beats(p){const w=p/div|0,r=p%div,f=r?`${r}/${div}`:'';return `${w||''}${w&&f?' ':''}${f} ${p>div?'beats':'beat'}`}
function paint(){grid.forEach((r,i)=>r.forEach((v,j)=>{const b=$(`s${i}-${j}`);press(b,!!v);if(i===CHOP)b.textContent=v||''}))}
function mark(){document.querySelectorAll('.seq .in').forEach(x=>x.classList.remove('in'));if(looping)for(let n=0;n<Math.min(size,len());n++){const h=$(`h${mod(ls+n)}`);if(h)h.classList.add('in')}}
function loopUI(){const s=sizes();[...$('sizes').children].forEach((b,i)=>press(b,s[i]===size));press($('loopBtn'),looping);$('loopBtn').textContent=looping?'Loop is on':'Loop is off';
$('jumpB').textContent=`◀ Jump back ${beats(size)}`;$('jumpF').textContent=`Jump ahead ${beats(size)} ▶`;
$('loopMsg').textContent=`Length: ${beats(size)}.`+(looping?` Looping from bar ${(ls/(4*div)|0)+1}, beat ${(ls/div|0)%4+1}.`:'')+(size>len()?' This goes one beat past the end and wraps to the start.':'');mark()}
function setSize(p){size=Math.max(1,Math.min(sizes().at(-1),p));k%=size;loopUI()}
function sizeButtons(){$('sizes').replaceChildren(...sizes().map(p=>btn(beats(p),()=>setSize(p),'chip')))}
function build(d){div=d;grid=grids[d];press($('div4'),d===4);press($('div3'),d===3);
const head=(label,span,text,cls)=>{const r=el('div',null,'r head');r.append(el('span',label));for(let j=0;j<len();j+=span){const c=el('i',text(j),cls(j));c.style.gridColumn=`span ${span}`;if(span===1)c.id=`h${j}`;r.append(c)}return r};
const edge=j=>j%(4*d)===0?'bl':j%d===0?'bt':'',counts=d===4?['e','&','a']:['trip','let'];
const heads=[head('Bar',4*d,j=>`Bar ${j/(4*d)+1}`,()=>'bl'),head('Beat ♩',d,j=>`♩ ${(j/d)%4+1}`,edge),head('Count',1,j=>j%d?counts[j%d-1]:String((j/d)%4+1),edge)];
$('seq').replaceChildren(...heads,...rows.map((n,i)=>{const r=el('div',null,'r'+(off.has(stemOf[i])?' dim':'')),name=btn(own[i]?n+' ★':n,b=>{muted.has(i)?muted.delete(i):muted.add(i);press(b,muted.has(i));b.classList.toggle('off',muted.has(i))},'name');name.setAttribute('aria-label',`Mute ${n}`);press(name,muted.has(i));if(muted.has(i))name.classList.add('off');r.append(name);
for(let j=0;j<len();j++){const b=btn('',()=>{if(i===CHOP)grid[i][j]=grid[i][j]===slice?0:slice;else grid[i][j]^=1;paint()},[edge(j),(j/d|0)%2?'alt2':''].join(' '));b.id=`s${i}-${j}`;b.setAttribute('aria-label',`${n}, bar ${(j/(4*d)|0)+1}, beat ${(j/d|0)%4+1}, part ${j%d+1}`);r.append(b)}return r}));
$('seq').querySelectorAll('.r').forEach(r=>r.style.gridTemplateColumns=`76px repeat(${len()},40px)`);$('seq').scrollLeft=0;paint()}
function reset(d){stopBeat();step=cur=ls=k=0;looping=false;size=d;build(d);sizeButtons();loopUI()}
function initAudio(){if(ac)return ac.resume();ac=new(window.AudioContext||window.webkitAudioContext)();
const comp=ac.createDynamicsCompressor();comp.connect(ac.destination);master=ac.createGain();master.gain.value=.55;master.connect(comp);
noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let n=0;n<d.length;n++)d[n]=Math.random()*2-1;ac.resume()}
function env(t,peak,dur){const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+.004);g.gain.exponentialRampToValueAtTime(.001,t+dur);g.connect(master);return g}
function osc(t,type,f,dur,out,to){const o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+Math.min(dur,.12));o.connect(out);o.start(t);o.stop(t+dur)}
function hiss(t,type,f,dur,out){const s=ac.createBufferSource(),b=ac.createBiquadFilter();s.buffer=noise;b.type=type;b.frequency.value=f;s.connect(b).connect(out);s.start(t,Math.random()*.5);s.stop(t+dur)}
const hz=m=>440*Math.pow(2,(m-69)/12),fold=(m,low)=>low+((m-low)%12+12)%12;
/* four chords per key, one per bar. [steps above the home note, is it major] */
const PROG={minor:[[0,0],[8,1],[3,1],[10,1]],major:[[0,1],[7,1],[9,0],[5,1]]};
function chord(bar){const [up,maj]=PROG[$('keyMode').value][bar%4],r=+$('keyRoot').value+up;return {bass:hz(fold(r,29)),notes:[0,maj?4:3,7].map(n=>hz(fold(r,53)+n))}}
function sing(t,f){const out=env(t,.9,.6),o=ac.createOscillator(),v=ac.createOscillator(),depth=ac.createGain();o.type='sawtooth';o.frequency.value=f;v.frequency.value=5.5;depth.gain.value=f*.012;v.connect(depth).connect(o.frequency);
[[400,8],[800,10]].forEach(([freq,q])=>{const b=ac.createBiquadFilter();b.type='bandpass';b.frequency.value=freq;b.Q.value=q;o.connect(b).connect(out)});[o,v].forEach(x=>{x.start(t);x.stop(t+.6)})}
function hit(i,t,bar){const c=chord(bar);
if(own[i])return playOwn(i,t);
if(i===0){osc(t,'sine',160,.4,env(t,1,.4),45);hiss(t,'highpass',3000,.02,env(t,.2,.02))}
else if(i===1){hiss(t,'highpass',1500,.2,env(t,.5,.18));osc(t,'triangle',220,.12,env(t,.5,.11),150)}
else if(i===2)[0,.012,.025].forEach((d,n)=>hiss(t+d,'bandpass',1300,.2,env(t+d,.6,n===2?.18:.012)));
else if(i===3)hiss(t,'highpass',8000,.05,env(t,.22,.045));
else if(i===4)hiss(t,'highpass',7000,.3,env(t,.2,.28));
else if(i===5){osc(t,'sine',c.bass*1.5,.7,env(t,.8,.7),c.bass);osc(t,'triangle',c.bass*2,.3,env(t,.15,.3))}
else if(i===6)c.notes.forEach(f=>{osc(t,'triangle',f,.9,env(t,.14,.9));osc(t,'sine',f*2.003,.5,env(t,.05,.5))});
else sing(t,c.notes[2])}
function playOwn(i,t){const s=ac.createBufferSource(),g=ac.createGain(),d=Math.min(own[i].duration,4);s.buffer=own[i];g.gain.setValueAtTime(.9,t);g.gain.setValueAtTime(.9,t+Math.max(0,d-.03));g.gain.linearRampToValueAtTime(0,t+d);s.connect(g).connect(master);s.start(t);s.stop(t+d)}
/* loop chop: one slice per beat, stretched to the tempo */
const slices=()=>+$('loopBars').value*4;
function stopChop(t){if(chopSrc){try{chopSrc.stop(t)}catch(e){}chopSrc=null}}
function chop(n,t){if(!loopBuf||n>slices())return;const beat=60/$('bpm').value,part=loopBuf.duration/slices(),s=ac.createBufferSource(),g=ac.createGain();stopChop(t);s.buffer=loopBuf;s.playbackRate.value=part/beat;
g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.9,t+.005);g.gain.setValueAtTime(.9,t+beat-.01);g.gain.linearRampToValueAtTime(0,t+beat);s.connect(g).connect(master);s.start(t,(n-1)*part);s.stop(t+beat);chopSrc=s}
function sliceButtons(){slice=Math.min(slice,slices());$('slices').replaceChildren(...Array.from({length:slices()},(_,n)=>{const b=btn(String(n+1),()=>{slice=n+1;[...$('slices').children].forEach((x,m)=>press(x,m===n));if(loopBuf){initAudio();chop(slice,ac.currentTime+.02)}},'chip');press(b,n+1===slice);return b}))}
function layOut(){[4,3].forEach(d=>{const r=grids[d][CHOP];r.fill(0);for(let beat=0;beat<BARS*4;beat++)r[beat*d]=beat%slices()+1});paint()}
const chopSay=m=>$('chopMsg').textContent=m;
$('loopBars').onchange=()=>{const n=slices();Object.values(grids).forEach(g=>g[CHOP].forEach((v,j)=>{if(v>n)g[CHOP][j]=0}));sliceButtons();if(loopBuf)layOut();else paint()};
$('loopFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;if(f.size>10e6){chopSay('That file is too big. Pick one under 10 MB.');e.target.value='';return}
try{initAudio();const buf=await ac.decodeAudioData(await f.arrayBuffer());if(buf.duration>30){chopSay('That loop is longer than 30 seconds. Trim it first.')}else{loopBuf=buf;layOut();chopSay(`Chopped into ${slices()} slices and laid out in order on the Chops row.`)}}catch(err){chopSay('This browser could not read that file. Try a WAV or MP3.')}e.target.value=''};
$('layOut').onclick=()=>{if(!loopBuf)return chopSay('Pick a loop file first.');layOut();chopSay('Slices are back in order.')};
rows.slice(0,CHOP).forEach((n,i)=>{const o=el('option',n);o.value=i;$('ownRow').append(o)});
const ownSay=m=>$('ownMsg').textContent=m,pickRow=()=>+$('ownRow').value,redraw=()=>{const x=$('seq').scrollLeft;build(div);$('seq').scrollLeft=x;mark()};
$('ownFile').onchange=async e=>{const f=e.target.files[0],i=pickRow();if(!f)return;if(f.size>10e6){ownSay('That file is too big. Pick one under 10 MB.');e.target.value='';return}
try{initAudio();const data=await f.arrayBuffer();own[i]=await ac.decodeAudioData(data);redraw();playOwn(i,ac.currentTime+.05);ownSay(`${rows[i]} now plays your sound (★).`)}catch(err){ownSay('This browser could not read that file. Try a WAV or MP3.')}e.target.value=''};
$('ownHear').onclick=()=>{initAudio();hit(pickRow(),ac.currentTime+.05,0)};
$('ownReset').onclick=()=>{const i=pickRow();delete own[i];redraw();ownSay(`${rows[i]} is back to the page’s sound.`)};
function show1(j){cur=j;document.querySelectorAll('.now').forEach(x=>x.classList.remove('now'));$(`h${j}`).classList.add('now');grid.forEach((r,i)=>$(`s${i}-${j}`).classList.add('now'));
const s=$('seq'),x=j*43;if(x<s.scrollLeft||x>s.scrollLeft+s.clientWidth-122)s.scrollLeft=x}
function sched(){while(nextAt<ac.currentTime+.12){const j=step;grid.forEach((r,i)=>{if(r[j]&&!muted.has(i)&&!off.has(stemOf[i]))i===CHOP?chop(r[j],nextAt):hit(i,nextAt,j/(4*div)|0)});queue.push([j,nextAt]);nextAt+=60/$('bpm').value/div;
if(looping){k=(k+1)%size;step=mod(ls+k)}else step=mod(step+1)}
while(queue.length&&queue[0][1]<=ac.currentTime)show1(queue.shift()[0])}
function stopBeat(){if(timer){stopChop();clearInterval(timer);timer=null;queue=[];if(!looping)step=cur}if($('play'))$('play').textContent='Play'}
$('play').onclick=()=>{if(timer)return stopBeat();initAudio();if(looping){k=0;step=ls}queue=[];nextAt=ac.currentTime+.06;timer=setInterval(sched,25);$('play').textContent='Pause'};
$('toStart').onclick=()=>{step=ls=k=0;queue=[];show1(0);loopUI()};
function jump(n){if(looping){ls=mod(ls+n);step=mod(ls+k)}else step=mod(step+n);if(!timer)show1(looping?ls:step);else{queue=[];stopChop()}loopUI()}
$('jumpB').onclick=()=>jump(-size);$('jumpF').onclick=()=>jump(size);
$('loopBtn').onclick=()=>{looping=!looping;if(looping){const snap=Math.min(size,div),at=timer?cur:step;ls=at-at%snap;k=0;step=ls}loopUI()};
$('less').onclick=()=>setSize(size-1);$('more').onclick=()=>setSize(size+1);
STEMS.forEach((n,s)=>{const b=btn(n,x=>{off.has(s)?off.delete(s):off.add(s);press(x,!off.has(s));x.textContent=`${n}: ${off.has(s)?'off':'on'}`;stemOf.forEach((v,i)=>{if(v===s)$(`s${i}-0`).parentNode.classList.toggle('dim',off.has(s))})},'chip');b.textContent=`${n}: on`;press(b,true);$('stemBtns').append(b)});
['C','C♯/D♭','D','D♯/E♭','E','F','F♯/G♭','G','G♯/A♭','A','A♯/B♭','B'].forEach((n,i)=>{const o=el('option',n);o.value=i;$('keyRoot').append(o)});$('keyRoot').value=9;
[4,3].forEach(d=>$('div'+d).onclick=()=>reset(d));
$('bpm').oninput=()=>{const v=+$('bpm').value;$('bpmV').textContent=`${v} BPM`;$('bpmNote').textContent=`At ${v} BPM, one beat lasts ${(60/v).toFixed(2)} seconds and one bar lasts ${(240/v).toFixed(1)} seconds.`};$('bpm').oninput();
$('copyBar').onclick=()=>{const n=4*div;grid.forEach(r=>r.forEach((v,j)=>r[j]=r[j%n]));paint()};
$('remix').onclick=()=>{grid.forEach((r,i)=>r.forEach((v,j)=>{if(i===CHOP){if(v&&Math.random()<.2)r[j]=1+(Math.random()*slices()|0);return}if(Math.random()<(v?.15:i>4?.02:.06))r[j]=v^1}));paint()};
$('wipe').onclick=()=>{grid.forEach(r=>r.fill(0));paint()};/* save a beat as an MP3 that carries its own pattern, and open it again */
const TAG='TML-BEAT1:',RATE=44100,saveSay=m=>$('saveMsg').textContent=m;
function pack(b,secs){const d=b.getChannelData(0).subarray(0,Math.floor(b.sampleRate*secs)),p=new Int16Array(d.length);for(let n=0;n<d.length;n++)p[n]=Math.max(-1,Math.min(1,d[n]))*32767;const u=new Uint8Array(p.buffer);let s='';for(let n=0;n<u.length;n+=32768)s+=String.fromCharCode(...u.subarray(n,n+32768));return {r:b.sampleRate,d:btoa(s)}}
function unpack(o){const s=atob(o.d),u=new Uint8Array(s.length);for(let n=0;n<s.length;n++)u[n]=s.charCodeAt(n);const p=new Int16Array(u.buffer),b=ac.createBuffer(1,p.length,o.r),d=b.getChannelData(0);for(let n=0;n<p.length;n++)d[n]=p[n]/32767;return b}
async function renderBeat(){initAudio();stopBeat();const beat=60/$('bpm').value,off8=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,Math.ceil(RATE*(BARS*4*beat+1.5)),RATE),live=[ac,master,noise,chopSrc];
try{ac=off8;chopSrc=null;const comp=ac.createDynamicsCompressor();comp.connect(ac.destination);master=ac.createGain();master.gain.value=.55;master.connect(comp);noise=ac.createBuffer(1,RATE,RATE);const nd=noise.getChannelData(0);for(let n=0;n<nd.length;n++)nd[n]=Math.random()*2-1;
for(let j=0;j<len();j++){const t=j*beat/div;grid.forEach((r,i)=>{if(r[j]&&!muted.has(i)&&!off.has(stemOf[i]))i===CHOP?chop(r[j],t):hit(i,t,j/(4*div)|0)})}}finally{[ac,master,noise,chopSrc]=live}
return off8.startRendering()}
function tag(json){const body=new TextEncoder().encode(TAG+json),frame=body.length+3,all=new Uint8Array(10+10+frame),safe=(n,at)=>[21,14,7,0].forEach((s,i)=>all[at+i]=n>>s&127);
all.set([73,68,51,4,0,0]);safe(frame+10,6);all.set([84,88,88,88],10);safe(frame,14);all[20]=3;all.set([66,0],21);all.set(body,23);return all.subarray(0,23+body.length)}
function readTag(u){if(u[0]!==73||u[1]!==68||u[2]!==51)return null;const size=at=>u[at]<<21|u[at+1]<<14|u[at+2]<<7|u[at+3],text=new TextDecoder().decode(u.subarray(10,10+size(6))),at=text.indexOf(TAG);return at<0?null:JSON.parse(text.slice(at+TAG.length).replace(/\0+$/,''))}
$('saveMp3').onclick=async()=>{const button=$('saveMp3');button.disabled=true;saveSay('Making your MP3. This can take a few seconds.');
try{const data={div,bpm:+$('bpm').value,root:+$('keyRoot').value,mode:$('keyMode').value,bars:+$('loopBars').value,grid,muted:[...muted],off:[...off],own:Object.fromEntries(Object.entries(own).map(([i,b])=>[i,pack(b,4)])),loop:loopBuf&&grid[CHOP].some(v=>v)?pack(loopBuf,30):null};
const audio=(await renderBeat()).getChannelData(0),pcm=new Int16Array(audio.length);for(let n=0;n<audio.length;n++)pcm[n]=Math.max(-1,Math.min(1,audio[n]))*32767;
const enc=new lamejs.Mp3Encoder(1,RATE,128),parts=[tag(JSON.stringify(data))];for(let n=0;n<pcm.length;n+=1152){const out=enc.encodeBuffer(pcm.subarray(n,n+1152));if(out.length)parts.push(new Uint8Array(out));if(n%(1152*200)===0)await new Promise(ok=>setTimeout(ok))}parts.push(new Uint8Array(enc.flush()));
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(parts,{type:'audio/mpeg'}));a.download='my-beat.mp3';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);saveSay('Saved my-beat.mp3. Look in your downloads.')}
catch(err){saveSay('The MP3 could not be made on this device.')}button.disabled=false};
$('openMp3').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(f.size>20e6)return saveSay('That file is too big to be a beat saved here.');
try{const d=readTag(new Uint8Array(await f.arrayBuffer()));if(!d)return saveSay('This MP3 has no saved pattern. To use it as a loop, open “Chop your own loop.”');
const parts=4*BARS*d.div,int=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max;
if(![3,4].includes(d.div)||!['minor','major'].includes(d.mode)||!int(d.root,11)||![1,2,4].includes(d.bars)||!Array.isArray(d.grid)||d.grid.length!==rows.length||!d.grid.every((r,i)=>Array.isArray(r)&&r.length===parts&&r.every(v=>int(v,i===CHOP?d.bars*4:1))))throw 0;
initAudio();stopBeat();const sounds=Object.entries(d.own).filter(([i])=>int(+i,CHOP-1)).map(([i,o])=>[i,unpack(o)]),loop=d.loop?unpack(d.loop):null;
Object.keys(own).forEach(i=>delete own[i]);sounds.forEach(([i,b])=>own[i]=b);loopBuf=loop;muted.clear();d.muted.forEach(i=>muted.add(i));off.clear();d.off.forEach(i=>off.add(i));
$('bpm').value=d.bpm;$('bpm').oninput();$('keyRoot').value=d.root;$('keyMode').value=d.mode;$('loopBars').value=d.bars;d.grid.forEach((r,i)=>grids[d.div][i]=r.slice());sliceButtons();reset(d.div);
[...$('stemBtns').children].forEach((b,s)=>{press(b,!off.has(s));b.textContent=`${STEMS[s]}: ${off.has(s)?'off':'on'}`});saveSay('Your beat is back. Keep building.')}
catch(err){saveSay('This saved beat could not be opened.')}};
sliceButtons();reset(4);
/* edge case test: drinks. Pretend ratings. */
const drinkList=[['soda','Orange soda','#f39a1f',1],['still','Still water','#d8eefc',0],['fizz','Clear sparkling water','#d8eefc',1]];
const before={soda:{soda:97,water:3},still:{water:98,soda:2},fizz:{water:52,soda:48}};
const after={soda:{soda:97,water:1,'sparkling water':2},still:{water:95,'sparkling water':4,soda:1},fizz:{'sparkling water':91,water:5,soda:4}};
let drink='soda',fizzAdded=false;
function cup([id,name,color,fizz]){const dots=fizz?[[42,100],[58,82],[47,62],[62,108],[55,45]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="#fff" stroke="#3b6f9a"/>`).join(''):'';
return `<svg viewBox="0 0 100 140" width="100" height="140" role="img" aria-label="${name}"><path d="M20 20 L80 20 L72 132 L28 132 Z" fill="#fff" stroke="#221b3a" stroke-width="3"/><path d="M23 36 L77 36 L71 129 L29 129 Z" fill="${color}"/>${dots}</svg>`}
function drinkShow(){const d=drinkList.find(x=>x[0]===drink),scores=Object.entries((fizzAdded?after:before)[drink]).sort((a,b)=>b[1]-a[1]),[label,top]=scores[0];
$('drinkCup').innerHTML=cup(d);[...$('drinkPick').children].forEach((b,i)=>press(b,drinkList[i][0]===drink));
const out=$('drinkOut');out.replaceChildren(el('p',top<60?`Unsure. Best guess: ${label}, ${top}%.`:`Label: ${label}, ${top}% confidence.`,'big'),...scores.filter(s=>s[1]>0).map(([n,v])=>{const r=el('div'),bar=el('div',null,'bar');bar.style.width=v+'%';r.append(el('span',`${n} ${v}%`),bar);return r}),el('p',drink==='fizz'&&!fizzAdded?'The model never saw sparkling water. It is clear like water and bubbly like soda. It does not fully match either one. This is an edge case.':drink==='fizz'?'Now the model has seen sparkling water, so it has a group that fits.':'This drink looks like what the model learned.','small'))}
drinkList.forEach(([id,name])=>$('drinkPick').append(btn(name,()=>{drink=id;drinkShow()},'chip')));
$('drinkTrain').onclick=()=>{fizzAdded=!fizzAdded;$('drinkTrain').textContent=fizzAdded?'Take out the sparkling water examples':'Add sparkling water examples';drinkShow()};drinkShow();
/* gan */
let real,fake,round;
function gan(reset){if(reset){real=Math.random()*360|0;fake=(real+180)%360;round=0}
$('real').style.filter=`hue-rotate(${real}deg)`;$('fake').style.filter=`hue-rotate(${Math.round(fake)}deg)`;
const gap=Math.abs(((fake-real+540)%360)-180);
say('gan',round?`Round ${round}. Color gap: ${Math.round(gap)}.`:'The maker has not learned yet.',gap>40?'Detective: “Easy. That is fake.”':gap>8?'Detective: “Hmm. Close, but I still see it.”':'Detective: “I can’t tell. It is a coin flip.”',conf(50+Math.min(gap,90)/90*49,'Detective’s confidence in its call'))}
$('ganGo').onclick=()=>{fake=(fake+(((real-fake+540)%360)-180)*.45+360)%360;round++;gan()};$('ganReset').onclick=()=>gan(true);gan(true);
/* neuron */
const inp=[['Friends are going',4,1],['Homework is done',3,0],['I slept badly',-4,0]].map(([n,w,on])=>({n,w,on}));
const out=()=>inp.reduce((s,x)=>s+x.w*x.on,0);
function neuron(){const s=out();say('nout',`Total: ${s}. ${s>2?'Neuron says: GO.':'Neuron says: STAY.'} (It says go when the total is over 2.)`,conf(100/(1+Math.exp(-Math.abs(s-2.5)*.7))));
$('net').innerHTML=inp.map((x,i)=>`<line x1="40" y1="${25+i*50}" x2="240" y2="75" stroke="${x.w<0?'#b3261e':'#5b3fb8'}" stroke-width="${1+Math.abs(x.w)*1.5}" opacity="${x.on?1:.3}"/><circle cx="40" cy="${25+i*50}" r="16" fill="${x.on?'#ffb570':'#eee'}" stroke="#333"/><text x="62" y="${18+i*50}" font-size="12">${x.n} (${x.w})</text>`).join('')+`<circle cx="250" cy="75" r="24" fill="${s>2?'#1f7a5a':'#eee'}" stroke="#333"/>`}
inp.forEach(x=>{const d=el('div',null,'item'),l=el('label'),c=el('input'),r=el('input');c.type='checkbox';c.checked=!!x.on;c.onchange=()=>{x.on=+c.checked;neuron()};l.append(c,x.n);r.type='range';r.min=-6;r.max=6;r.value=x.w;r.setAttribute('aria-label','Weight for '+x.n);r.oninput=()=>{x.w=+r.value;neuron()};x.r=r;d.append(l,r);$('neuron').append(d)});
$('learn').onclick=()=>{const dir=out()>2?-1:1;inp.forEach(x=>{if(x.on){x.w=Math.max(-6,Math.min(6,x.w+dir));x.r.value=x.w}});neuron()};neuron();
/* reinforcement */
const acts=[['Short walk',8,2],['Snack and water',7,3],['Scroll videos',3,9]];let q,n,last;
const avg=i=>q[i]/n[i];
function rlShow(){const t=n[0]+n[1]+n[2];if(!t)return say('rl','The coach knows nothing yet. Tap “Try 1 break.”');
const fav=[0,1,2].filter(i=>n[i]).sort((a,b)=>avg(b)-avg(a))[0];
say('rl',el('b',last),...acts.map(([a],i)=>{const w=el('div'),bar=el('div',null,'bar');bar.style.width=(n[i]?avg(i)*10:0)+'%';if(!n[i])bar.style.minWidth='0';w.append(el('span',n[i]?`${a}: ${avg(i).toFixed(1)} points on average, tried ${n[i]} ${n[i]>1?'times':'time'}`:`${a}: not tried yet`),bar);return w}),
el('b',`Favorite so far: ${acts[fav][0]}`),conf(n.every(Boolean)?Math.min(95,40+t*2):20+t*10,'Coach’s confidence in its favorite'))}
function rlTry(){let i=n.indexOf(0),how='tried something new';if(i<0){if(Math.random()<.2){i=Math.random()*3|0;how='explored'}else{i=[0,1,2].sort((a,b)=>avg(b)-avg(a))[0];how='picked its best so far'}}
const p=Math.round(acts[i][$('goal').value==='rest'?1:2]+Math.random()*2-1);q[i]+=p;n[i]++;return `The coach ${how}: ${acts[i][0]}. It got ${p} points.`}
function rlReset(){q=[0,0,0];n=[0,0,0];rlShow()}
$('rlOne').onclick=()=>{last=rlTry();rlShow()};
$('rlGo').onclick=()=>{for(let k=0;k<10;k++)rlTry();last='The coach took 10 more breaks.';rlShow()};
$('rlReset').onclick=rlReset;$('goal').onchange=()=>{rlReset();say('rl','New goal. The coach forgot the old points. Try again.')};rlReset();
/* yarn game */
[['Nova','a 3 year old cat','mango','7:00','swimming',3],['Remy','a 15 year old cat','popcorn','6:45','chess; sand is hard for my wheelchair',-2],['Kai','a dog','noodles','8:00','playing drums',2],['Sol','no pet','toast','5:30','drawing sunsets',1],['Tavi','a fish','grapes','6:00','surfing',3],['Indy','a rabbit','pickles','9:00','gaming; glare hides my screen',-1],['Zuri','a lizard','plantains','7:15','making shell jewelry',1],['Oak','two dogs','trail mix','6:15','bird watching; crowds are loud for me',-2]].forEach(([n,pet,food,wake,fun,w])=>{const d=el('div',null,'role');d.append(el('b',n),el('div',`Pet: ${pet}`),el('div',`Craves: ${food}`),el('div',`Wakes at: ${wake}`),el('div',`Likes: ${fun}`),el('b',`Beach weight: ${w>0?'+':''}${w}`));$('personas').append(d)});
const clues=['wakes up the earliest','plays the drums','is craving mango','has a pet lizard','watches birds','loves to surf','craves pickles'];let cl=0;
function clueShow(){say('clue',cl?el('b',`Pass to a person who ${clues[cl-1]}.`):'Start: the person with the oldest cat holds the yarn. Tap “Next clue.”',...(cl===clues.length?['Everyone is in the web. Now make up your own: “Pass to a person who ___.”']:[]));$('clueGo').disabled=cl===clues.length}
$('clueGo').onclick=()=>{cl++;clueShow()};$('clueReset').onclick=()=>{cl=0;clueShow()};clueShow();
/* agent */
const ag=(q,good,msg)=>[q,['Allow','Ask me first','Block'].map(a=>[a,(good.includes(a)?'Sounds safe. ':'Think again. ')+msg])];
quiz('agent',[ag('Look up tomorrow’s weather',['Allow'],'It uses facts anyone can see. It changes nothing.'),ag('Spend $40 on snacks with a saved card',['Ask me first','Block'],'The card owner should say yes before money is spent.'),ag('Read all your private messages to guess who to invite',['Block'],'Your friends did not agree. Give it a short guest list instead.'),ag('Post a photo of your friends online',['Ask me first','Block'],'The people in the photo get a say.')]);
/* bias */
quiz('bias',[['Data: A face filter learned mostly from lighter skin. It breaks on darker skin.',[['Add and test many skin tones and lights','Yes. Fix the examples. Check how it does for each group.'],['Tell people to use brighter lamps','That makes the people left out do the work.']]],['Training: A music model got points only for clicks. Loud drama wins.',[['Change what gets rewarded','Yes. Also count what people say they care about.'],['Train longer on clicks','That can make the lean worse.']]],['Agents: A planning agent only suggests places with stairs.',[['Make step-free entry a rule it must check','Yes. Then a person makes sure it is true.'],['Let wheelchair users skip the trip','No. The plan is broken, not the person.']]],['Screens: A signup has two boxes, “Girl” or “Boy,” and you must pick one to go on. What is the best fix?',[['Ask only if needed. Offer girl, boy, nonbinary, “I describe myself as ___” and “prefer not to say.” Allow more than one, and changes later.','Yes. Trans girls are girls and trans boys are boys. You do not need a separate “trans” box to say who you are. Keep answers private and easy to change.'],['Add one more box called “Other”','“Other” can feel like being left outside. Name choices and let people use their own words.'],['Keep two boxes and match them to school records','Records can be old. This can share private things about someone or use the wrong name.']]]]);
/* sneaky screens: [screen text, big button, tiny choice, trick, fair fix] */
[['Keep your 40 day streak?','YES!! KEEP MY STREAK','no, I like missing out','Shaming the “no”','Two equal buttons: “Turn on reminders” and “No thanks.”'],
['Only 2 left. Offer ends in 0:59.','BUY NOW','maybe lose it forever','Fake hurry','Show a real end date, or no timer at all.'],
['☑ Also send me ads and share my info with partners','CONTINUE','change settings','Box already checked','Leave the box empty. You choose to turn it on.'],
['Cancel your plan? First answer 5 questions and view 3 offers.','STAY AND SAVE','continue to cancel (step 1 of 6)','Easy to join, hard to leave','One clear “Cancel plan” button, as easy as signing up.'],
['Find your friends.','ALLOW CONTACTS','later','Taking other people’s facts','Say what gets sent and why. Let people type one name instead.'],
['▶ Next video starts in 3… 2… 1…','KEEP WATCHING','stop','No stopping point','Autoplay off until you turn it on, with a clear place to stop.'],
['Your phone may be slow. Tap to clean it.','CLEAN NOW','Ad','Ad dressed up as a warning','Label it “Advertisement” in big, clear words. No fake alarms.'],
['Game coins: 500 for $4.99. Skin costs 550.','GET 500 COINS','see prices','Hidden real cost','Show the price in real money and let people buy the exact amount.']].forEach(([text,big,tiny,trick,fix],i)=>{const d=el('div',null,'item'),screen=el('div',null,'fold'),row=el('div',null,'row'),ans=el('div');ans.hidden=true;
row.append(el('span',big,'btn'),el('small',tiny));screen.append(el('b',text),row);ans.append(el('b',`Trick: ${trick}.`),el('div',`Fair version: ${fix}`));
d.append(el('p',`Screen ${i+1}`),screen,btn('Name the trick, then tap',b=>{ans.hidden=!ans.hidden;press(b,!ans.hidden)}),ans);press(d.querySelector('button'),false);$('ui').append(d)});
/* signs */
const signs={'Overwhelm':[['Everything feels like too much','I snap or shut down','Hard to start anything'],'Shrink it. Pick one small task. Tell someone “I’m at my limit. Can you help me sort this?”'],'Doing too much for everyone':[['I fix everyone’s problems','I can’t say no','Resting makes me feel guilty'],'Hand one thing back. Ask who else can help. Try: “I can do this part, not all of it.”'],'Self-neglect':[['Skipping meals or water','Very little sleep','Dropping hygiene or things I enjoy'],'Start with one basic: food, water, sleep, or washing up. Ask an adult to do it with you. If it keeps going, see a doctor or counselor.']},picked={};
/* one step you can do today for each thing tapped */
const nextSteps={'Everything feels like too much':['Hydrate','Drink a glass of water. Take 3 slow breaths. Write it all down and circle just one thing.'],
'I snap or shut down':['Snack time','Step away. Have a snack and some water. Come back and say, “I needed a minute.”'],
'Hard to start anything':['Start small','Set a timer for 5 minutes. Do only the first tiny step. You may stop when it rings.'],
'I fix everyone’s problems':['Ask first','Ask, “Do you want help, or do you want me to listen?”'],
'I can’t say no':['Buy time','Practice this line: “Let me think about it and tell you later.”'],
'Resting makes me feel guilty':['Rest time','Put a 15 minute break on your plan, like any other job. Stretch, sit outside or play one song.'],
'Skipping meals or water':['Snack time and hydrate','Eat something now, like fruit, yogurt, crackers or a sandwich. Fill a water bottle and keep it by you. If food is hard to get, tell a school counselor.'],
'Very little sleep':['Nap time','Set an alarm and nap for 15 to 20 minutes in the early afternoon. Tonight, charge your phone away from your bed. Teens need 8 to 10 hours of sleep.'],
'Dropping hygiene or things I enjoy':['Reset time','Wash your face, brush your teeth or shower. Then spend 10 minutes on something you like.']};
Object.entries(signs).forEach(([k,[list,tip]])=>{const r=el('div',null,'row');list.forEach(s=>{const b=btn(s,()=>{picked[s]=picked[s]?0:k;press(b,!!picked[s]);const ks=[...new Set(Object.values(picked).filter(Boolean))];say('plan',...(ks.length?[el('b','Try this today'),...Object.keys(picked).filter(x=>picked[x]).map(x=>{const d=el('div',null,'item');d.append(el('b',`${nextSteps[x][0]}: `),el('span',nextSteps[x][1]),el('small',` (You tapped “${x}.”)`));return d}),el('b','Next'),...ks.map(x=>el('div',`${x}: ${signs[x][1]}`)),'You deserve support. Share this with a trusted adult.']:['Nothing picked. Checking in still counts.']))});press(b,false);r.append(b)});$('signs').append(el('b',k),r)});say('plan','Tap anything that fits.');
/* bid */
const parts=[['Timing',['Do you have 10 minutes today?','Can we talk after dinner?','I need you now.']],['Feeling',['I feel overwhelmed.','I feel lonely.','I’m scared about something.']],['Need',['Please just listen first.','Please help me make a plan.','Please help me find someone to talk to.']]];
const sel=parts.map(([n,o])=>{const l=el('label',n),s=el('select');o.forEach(v=>s.append(el('option',v)));s.onchange=bid;l.append(s);$('bid').append(l);return s});
function bid(){say('bidOut',sel.map(s=>s.value).join(' '))}bid();
$('bidCopy').onclick=()=>{const t=sel.map(s=>s.value).join(' '),fail=()=>say('bidOut',t,'Press and hold the words to copy.');navigator.clipboard?navigator.clipboard.writeText(t).then(()=>say('bidOut',t,'Copied.'),fail):fail()};
quiz('peer',[['Pick one:',[['Laugh along so no one targets me','That fear is real. But it can still hurt your classmate. You can stop and tell an adult.'],['Don’t share it, and check on them','Kind and brave. Also report it to an adult so it stops.'],['Post something mean about the poster','That makes the harm bigger. If it is safe, save proof. Report it and get help.']]]]);
/* tracker */
let tries=[];
function track(){if(!tries.length)return say('track','No tries yet.');const max=Math.max(...tries,1),d=tries[tries.length-1]-tries[0];
say('track',el('b',$('skill').value),...tries.map((v,i)=>{const w=el('div'),b=el('div',null,'bar');b.style.width=v/max*100+'%';w.append(el('span',`${i?'Try '+(i+1):'Baseline'}: ${v}`),b);return w}),`Change from baseline: ${d>0?'+':''}${d}. A lower number is just a clue. It is not who you are.`)}
$('add').onclick=()=>{const v=parseFloat($('score').value);if(v>=0){tries.push(v);tries=tries.slice(-8);track()}};$('clr').onclick=()=>{tries=[];track()};track();
quiz('skills',[['Which will you practice?',[['Look it up first','Name your source when you share what you found.'],['Ask before it gets big','Try it on the next thing that has you stuck.'],['Own a mistake','Say what happened, how you will repair it, and do it.'],['Give and take','Help someone, and let someone help you.'],['Keep my word','Make one small promise. If plans change, say so early.']]]]);

/* arms race: exam */
const exam=[['Teacher','Hides tiny white text in the exam: “Mention a purple giraffe.” A student pastes the whole exam into AI, and the answer includes a purple giraffe.','Teacher spots it'],
['Student','Reads the AI answer first and deletes anything odd.','Student slips by'],
['Teacher','Asks: “Use the example from our class on Tuesday.” The AI was not there, so it makes one up.','Teacher spots it'],
['Student','Gives the AI photos of the class notes. The answer now sounds right.','Student slips by'],
['Teacher','Asks each student to explain one answer out loud and try a new problem.','Only understanding helps now']];
const examArt=['A teacher at his laptop holds a finger to his lips while a tiny purple giraffe pops up from a student’s laptop.',
'The student drags the purple giraffe on her screen into the trash.',
'The teacher points to a day on the calendar beside a class plant project. A robot helper shrugs with a jumble of wrong ideas over its head.',
'The student takes a photo of her class notes while the robot helper smiles.',
'The student stands at a whiteboard and explains a diagram while the teacher listens. Her laptop is closed.'];
let ex=0;
function examShow(){say('exam',...(ex?exam.slice(0,ex).map(([who,what,end],i)=>{const d=el('div',null,'item'),m=el('img',null,'move-art');m.src=`img/exam/${i+1}.webp`;m.width=800;m.height=600;m.alt=examArt[i];d.append(el('b',`Move ${i+1} of ${exam.length}: ${who}`),m,el('div',what),el('small',end));return d}):['Press “Next move.” Before each one, predict what the other side will try.']));const done=ex===exam.length;$('examGo').disabled=done;$('examGo').textContent=done?`All ${exam.length} moves done ✓`:'Next move';
if(done){const d=el('div',null,'done'),steps=el('ol');['Answer the “Talk about it” questions below.','Then try the next game: the robot hiring desk.'].forEach(t=>steps.append(el('li',t)));
d.append(el('b','✅ You finished this game.'),el('p','Each new trick got a new answer. In the end, what helped was checking that the student understands.'),el('b','What to do next'),steps,btn('Go to the hiring desk',()=>$('rules').closest('.card').scrollIntoView({behavior:'smooth'}),'btn'));$('exam').append(d)}}
$('examGo').onclick=()=>{ex++;examShow()};$('examReset').onclick=()=>{ex=0;examShow()};examShow();
/* arms race: hiring */
const seekers=[['Maya','writes her own resume and can code',[0,0,1,1]],['Dev','uses an AI resume, vibe codes, cannot explain the code',[1,1,0,0]],['Rio','uses an AI resume, uses AI to code, checks and explains it',[1,1,1,1]]];
[['Only reads AI-style resumes','Writing style got people in. Skill was never checked.'],['AI interview that counts keywords','Saying the right words beat knowing the work.'],['Live task: fix a bug and explain it','This checks the job itself. It still needs extra time and other formats for people who need them.'],['A person reads every resume, then a live task','Slower and costs more, and people can be biased too. Use a shared checklist.']].forEach(([rule,lesson],k)=>{$('rules').append(btn(rule,b=>{[...$('rules').children].forEach(x=>press(x,x===b));say('hire',...seekers.map(([n,d,r])=>{const w=el('div',null,'item');w.append(el('b',`${n}: ${r[k]?'moves on':'rejected'}`),el('small',` ${d}`));return w}),el('b',lesson))}));press($('rules').lastChild,false)});
say('hire','Pick a company rule to screen Maya, Dev and Rio.');
/* chatbot cast party */
const asks=['What should I eat for lunch?','How do I ask a teacher for more time?','Is a hot dog a sandwich?','What shoes go with this outfit?','How do I get better at free throws?','Should I text my friend back right now?'];
let ask=-1;say('cast','Draw a question, then stay in character.');
$('castGo').onclick=()=>{ask=(ask+1+Math.random()*(asks.length-1)|0)%asks.length;say('cast',el('b',asks[ask]))};
/* pretend camera classifier */
const things=[['Mug','Bowl'],['Sneaker','Loaf of bread'],['Plant','Broccoli'],['Water bottle','Candle']];
const tones=['#f6d3b8','#e8b48f','#c98e62','#a5683f','#7a4a2b','#4a2c1b'];
const camOpts=[['obj','Object',things.map(t=>t[0])],['light','Light',['Bright','Dim','Glare']],['view','View',['Side','Top','Far away']],['bg','Background',['Plain','Busy']],['hand','Hand holding it',['No hand','Tone 1','Tone 2','Tone 3','Tone 4','Tone 5','Tone 6']]];
const packs=[['light','Dim and glare photos'],['view','Top and far photos'],['bg','Busy room photos'],['hand','Many skin tones']];
let cam,taught;
function camScore(c){let p=96;const hit=(k,n)=>p-=taught.has(k)?3:n;
if(c.light)hit('light',c.light===1?44:26);if(c.view)hit('view',c.view===1?72:34);if(c.bg)hit('bg',24);
if(c.hand)hit('hand',[8,12,28,40,48,54][c.hand-1]);return Math.max(8,p)}
function camGuess(c){const p=camScore(c),[name,other]=things[c.obj];return p>=60?{label:name,p,ok:true}:p>=40?{label:'Not sure',p,ok:false}:{label:other,p:92-p,ok:false}}
function camDraw(){const x=$('cam').getContext('2d'),g=camGuess(cam),far=cam.view===2,top=cam.view===1;
const dot=(a,b,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(a,b,r,0,7);x.fill()},box=(a,b,w,h,f,r=8)=>{x.fillStyle=f;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()};
box(0,0,320,240,'#dfe8f2',0);box(0,170,320,70,'#c9a47a',0);
if(cam.bg)for(let i=0;i<40;i++)box(i*83%310-10,i*47%225,18+i%4*9,14+i%3*11,`hsl(${i*67%360} 55% 60%)`,i%2*9);
x.save();x.translate(160,130);if(far)x.scale(.45,.45);x.lineCap='round';
if(cam.obj===0){x.strokeStyle='#c4453c';x.lineWidth=12;x.beginPath();x.arc(48,top?0:5,24,-1.6,1.6);x.stroke();
 if(top){dot(0,0,52,'#c4453c');dot(0,0,40,'#5b3522')}else box(-45,-45,90,100,'#c4453c',14)}
if(cam.obj===1){if(top){box(-32,-72,64,144,'#3f6fb5',32);box(-18,-22,36,70,'#223a63',18);for(let i=0;i<4;i++)box(-14,-55+i*11,28,5,'#fff',2)}
 else{box(-70,-20,75,55,'#3f6fb5',14);box(-20,2,95,33,'#3f6fb5',16);box(-74,30,154,18,'#fff',9);for(let i=0;i<3;i++)box(-8+i*17,4+i*4,6,18,'#fff',2)}}
if(cam.obj===2){const leaf='#2f8a4c';if(top){dot(0,0,50,'#b5653b');[0,1,2,3,4,5].forEach(i=>dot(36*Math.cos(i),36*Math.sin(i),27,i%2?leaf:'#49a862'));dot(0,0,24,'#2f8a4c')}
 else{box(-34,15,68,55,'#b5653b',8);[[-30,-12],[30,-12],[0,-48],[-14,-24],[16,-28],[0,2]].forEach(([a,b],i)=>dot(a,b,24,i%2?leaf:'#49a862'))}}
if(cam.obj===3){if(top){dot(0,0,46,'#2a9d9a');dot(0,0,20,'#173f46')}else{box(-32,-45,64,115,'#2a9d9a',20);box(-16,-68,32,28,'#173f46',6);box(-32,-5,64,30,'#e9f6f5',0)}}
if(cam.hand){const t=tones[cam.hand-1];box(22,32,95,48,t,22);for(let i=0;i<4;i++)box(-30,8+i*17,70,15,t,8);x.strokeStyle='#0004';x.lineWidth=2;for(let i=0;i<4;i++)x.strokeRect(-24,9+i*17,8,12)}
x.restore();
if(cam.light===1)box(0,0,320,240,'rgba(8,10,35,.68)',0);
if(cam.light===2){const r=x.createRadialGradient(175,100,5,175,100,150);r.addColorStop(0,'rgba(255,255,255,.95)');r.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=r;x.fillRect(0,0,320,240)}
const w=far?90:200,h=far?88:178;x.strokeStyle=g.ok?'#0b7a4b':'#c0261c';x.lineWidth=4;x.strokeRect(160-w/2,132-h/2,w,h);
x.font='bold 15px sans-serif';const t=`${g.label} ${g.p}%`;box(160-w/2-2,132-h/2-22,x.measureText(t).width+14,22,x.strokeStyle,3);x.fillStyle='#fff';x.fillText(t,160-w/2+5,132-h/2-6);
const truth=things[cam.obj][0],msg=g.ok?'Correct.':g.label==='Not sure'?`The camera says “Not sure.” It is really a ${truth.toLowerCase()}. Asking a person is a good move.`:`Wrong. It is really a ${truth.toLowerCase()}.${g.p>=60?' The camera sounds sure anyway.':''}`;
say('camOut',conf(g.p,`Guess: ${g.label}`),msg);$('cam').setAttribute('aria-label',`Pretend camera view of a ${truth}. The camera guesses ${g.label}, ${g.p} percent.`)}
function camPaint(){camOpts.forEach(([k])=>[...$('cam-'+k).children].forEach((b,i)=>press(b,cam[k]===i)));[...$('camTrain').children].forEach((b,i)=>press(b,taught.has(packs[i][0])));camDraw()}
function camReset(){cam={obj:0,light:0,view:0,bg:0,hand:0};taught=new Set();$('camScore').replaceChildren();camPaint()}
camOpts.forEach(([k,label,list])=>{const r=el('div',null,'row');r.id='cam-'+k;r.setAttribute('role','group');r.setAttribute('aria-label',label);
list.forEach((n,i)=>{const b=btn(n,()=>{cam[k]=i;camPaint()});if(k==='hand'&&i){b.textContent='';const s=el('span',null,'tone');s.style.background=tones[i-1];b.append(s,String(i));b.setAttribute('aria-label',`Hand, skin tone ${i} of 6`)}r.append(b)});
$('camPick').append(el('b',label),r)});
packs.forEach(([k,n])=>$('camTrain').append(btn(n,()=>{taught.has(k)?taught.delete(k):taught.add(k);camPaint()})));
$('camTest').onclick=()=>{const base={light:0,view:0,bg:0,hand:0},sets=[['Like the starter photos',{}],['Dim light',{light:1}],['Seen from the top',{view:1}],['Busy room',{bg:1}],['Darkest skin tone hand',{hand:6}]];
let n=0;const lines=sets.map(([name,ch])=>{const k=[0,1,2,3].filter(o=>camGuess({...base,...ch,obj:o}).ok).length;n+=k;return `${name}: ${k} of 4`});
say('camScore',el('b',`Test score: ${n} of 20`),...lines)};
$('camReset').onclick=camReset;camReset();
/* your brain tab */
quiz('pause',[['A video says, “Try this dare right now.”',[['Do it now','Slow down. “Right now” is a push. A dare can hurt you.'],['Pause','Good brake. Ask who could get hurt. Skip it and tell an adult if it looks unsafe.']]],['You are mad and typing a mean reply.',[['Send it','It may feel good for a moment. It is hard to take back.'],['Pause','Good brake. Save it, breathe or walk, then decide.']]],['It is 11 pm and the next video starts by itself.',[['One more','One more can turn into many. Sleep helps your brain learn.'],['Pause','Good brake. Stop autoplay and put the phone away from your bed.']]]]);
const rcSel=[['My body',['eat a snack','fill my water bottle','take a short nap']],['My mind',['walk for 10 minutes','stretch to one song','draw or make music']],['My people',['text a friend','talk to an adult at home','see a school counselor']]].map(([n,o])=>{const l=el('label',n),s=el('select');o.forEach(v=>s.append(el('option',v)));s.onchange=rcShow;l.append(s);$('rc').append(l);return s});
function rcText(){const [a,b,c]=rcSel.map(s=>s.value);return `Today I will ${a}, ${b} and ${c}.`}
function rcShow(){say('rcOut',rcText())}rcShow();
$('rcCopy').onclick=()=>{const t=rcText(),fail=()=>say('rcOut',t,'Press and hold the words to copy.');navigator.clipboard?navigator.clipboard.writeText(t).then(()=>say('rcOut',t,'Copied.'),fail):fail()};

/* footer cards */
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{const d=$(b.dataset.open);d.showModal();d.scrollTop=0});
document.querySelectorAll('dialog').forEach(d=>{d.onclick=e=>{if(e.target===d||e.target.closest('.close'))d.close()}});
document.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{const [tab,title]=b.dataset.jump.split('|');b.closest('dialog')?.close();show($('t-'+tab));
const h=[...$('p-'+tab).querySelectorAll('h3')].find(x=>x.textContent===title);h.tabIndex=-1;h.focus({preventScroll:true});h.scrollIntoView()});

/* word bank filter */
{let topic='';
const cards=[...document.querySelectorAll('.word')],chips=[...document.querySelectorAll('#topics .chip')],
plain=s=>s.replace(/\u00ad/g,'').toLowerCase(),
run=()=>{const q=plain($('find').value.trim());let n=0;
cards.forEach(c=>{const text=plain([...c.querySelectorAll('b,em,span')].map(e=>e.textContent).join(' '));
c.hidden=!!(topic&&c.dataset.go!==topic)||!text.includes(q);if(!c.hidden)n++});
chips.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===topic));
$('found').textContent=n?`Showing ${n} of ${cards.length} words.`:'No words match. Try fewer letters, or tap Show all words.'};
chips.forEach(b=>b.onclick=()=>{topic=b.dataset.f;run()});
$('find').oninput=run;
$('findAll').onclick=()=>{topic='';$('find').value='';run()};
run()}

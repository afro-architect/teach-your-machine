const all=s=>[...document.querySelectorAll(s)];
function show(k){all('section').forEach(x=>x.hidden=x.id!=='p-'+k);all('[data-tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===k));scrollTo(0,0)}
all('[data-tab]').forEach(b=>b.onclick=()=>show(b.dataset.tab));all('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));
function find(){const q=document.getElementById('find').value.trim().toLowerCase(),c=all('.word');let n=0;c.forEach(w=>{w.hidden=!w.textContent.toLowerCase().includes(q);if(!w.hidden)n++});document.getElementById('found').textContent=n?`Showing ${n} of ${c.length} words.`:'No word found. Tap Show all words.'}
document.getElementById('find').oninput=find;document.getElementById('findAll').onclick=()=>{document.getElementById('find').value='';find()};find();
(()=>{const $=id=>document.getElementById(id),mk=(t,x)=>{const e=document.createElement(t);if(x)e.textContent=x;return e},press=(all,one)=>all.forEach(b=>b.setAttribute('aria-pressed',b===one));
let job='chain',t=0,timer=null;
const jobs=[...document.querySelectorAll('#jobs .chip')];
/* pretend time: a CPU baker takes 1 tick per cupcake, a GPU baker takes 3. A cake step needs the one before it. */
const size=()=>job==='paint'?64:5;
/* a small drawing and a word for each cake step */
const icon=(d)=>`<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const steps=[['Mix',icon('<path d="M4 17h24c0 7-5 11-12 11S4 24 4 17z"/><path d="M17 17l9-13M12 17c0-5 3-7 7-6"/>')],
 ['Pour',icon('<path d="M6 5l13 3-4 11-11-4zM19 8l4 1"/><path d="M21 12c3 3 2 6 1 9M14 24h15l-2 5H16z"/>')],
 ['Bake',icon('<rect x="4" y="4" width="24" height="24" rx="3"/><path d="M4 11h24M10 7.5h.1M16 7.5h.1"/><rect x="9" y="15" width="14" height="9" rx="1"/>')],
 ['Cool',icon('<path d="M16 3v26M5 9.500l22 13M27 9.500l-22 13M12 5l4 3 4-3M12 27l4-3 4 3"/>')],
 ['Frost',icon('<path d="M8 18h16l-2 11H10z"/><path d="M6 18c-1-4 3-5 5-5 0-4 3-4 5-9 2 3 6 5 5 9 3 0 6 2 5 5z"/>')]];
const team={cpu:{n:4,ticks:1,name:'CPU'},gpu:{n:32,ticks:3,name:'GPU'}};
const per=k=>job==='chain'?1:team[k].n;
const done=(k,at)=>Math.min(size(),Math.floor(at/team[k].ticks)*per(k));
const end=k=>Math.ceil(size()/per(k))*team[k].ticks;
const last=()=>Math.max(end('cpu'),end('gpu'));
/* a cupcake drawing; no color means not frosted yet */
const frosting=['#ff8ab5','#6fe3b0','#ffd84a','#7fa8ff','#c39bff','#ff8f5e'];
const cupcake=color=>{const top=color?`<path fill='${color}' d='M1.5 12C0 9 3 7 5 7.2C4.5 4.5 7 3 9 3.6C9 1.8 10.5 .6 11.5 .5C11.300 2 14.5 2.6 14.5 5C17.5 4.8 18.5 7.500 17 8.5C19.5 9 20 11 18.500 12Z'/>`:`<path fill='#c99a5b' d='M2.5 12C3 7.5 17 7.500 17.500 12Z'/>`;
 return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 23'>${top}<path fill='${color?'#6b4030':'#4f5e55'}' d='M2 12H18L16 22.500H4Z'/></svg>`)}")`};
function stop(){clearInterval(timer);timer=null;$('play').textContent='Play slowly'}
function draw(){for(const k of ['cpu','gpu']){const d=done(k,t),before=done(k,Math.max(0,t-1)),g=$(k+'G');
 [...g.children].forEach((c,i)=>{const on=i<d;c.className=on?(i>=before?'on new':'on'):'';const round=Math.floor(i/per(k));if(job==='paint')c.textContent=on?(round+1)*team[k].ticks:'';else c.innerHTML=`${steps[i][1]}<b>${steps[i][0]}</b><em>${on?'tick '+(round+1)*team[k].ticks:''}</em>`;c.style.backgroundImage=job==='paint'?cupcake(on?frosting[((round+1)*team[k].ticks-1)%frosting.length]:null):''});
 $(k+'T').textContent=d===size()?`Done at tick ${end(k)}`:t===0?`0 of ${size()}`:d>before?`+${d-before} now: ${d} of ${size()}`:`Working: ${d} of ${size()}`}
 $('tick').textContent=`Tick ${t}`;
 $('raceOut').textContent=t<last()?'':job==='paint'?`The GPU wins: ${end('gpu')} ticks to ${end('cpu')}. Each cupcake is its own job, so many bakers can work at once. Nia has her cupcakes and can leave the bakery.`:`The CPU wins: ${end('cpu')} ticks to ${end('gpu')}. Each step waits for the one before, so only 1 baker can work. So the faster baker wins. Nia has her cake. Now try Frost 64 cupcakes.`;
 $('step').disabled=$('play').disabled=t>=last()}
function reset(){stop();t=0;['cpuG','gpuG'].forEach(g=>{$(g).className='board'+(job==='chain'?' cake':'');$(g).replaceChildren(...Array.from({length:size()},()=>mk('i')))});
 $('jobInfo').textContent=job==='paint'?'Each little cupcake is one job. Any baker can frost any cupcake at any time.':'Each square is one step: mix, pour, bake, cool and frost. A step must wait for the step before it.';
 $('boardKey').textContent=job==='paint'?'A number shows the tick when it was finished. Each tick brings a new frosting color. A glowing box means just finished.':'A number shows the tick when that step was finished. Orange means just finished.';draw()}
const tickOnce=()=>{if(t<last()){t++;draw()}if(t>=last())stop()};
jobs.forEach(b=>b.onclick=()=>{job=b.dataset.job;press(jobs,b);reset()});
$('step').onclick=()=>{stop();tickOnce()};$('again').onclick=reset;
$('play').onclick=()=>{if(timer){stop();return}$('play').textContent='Pause';tickOnce();if(t<last())timer=setInterval(tickOnce,1400)};
all('[data-tab],[data-go]').forEach(b=>b.addEventListener('click',stop));reset();
/* the two team clips play by themselves while on screen; a tap pauses one */
const seen=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting&&!v.dataset.off)v.play().catch(()=>{});else v.pause()}),{threshold:.25});
all('video.loop').forEach(v=>{v.muted=true;seen.observe(v);v.onclick=()=>{if(v.paused){delete v.dataset.off;v.play()}else{v.dataset.off=1;v.pause()}}});
if(matchMedia('(prefers-reduced-motion: reduce)').matches)all('video.loop').forEach(v=>{v.dataset.off=1;v.removeAttribute('autoplay');v.pause()});
/* night level: m moon, s sky, t tree, g ground, p path, k key. Numbers are starting brightness. */
const art=['ssssssms','ssssssss','stssssss','tttsssss','ttttssts','ggtgpggg','gggppkkg','ggppgggg'];
const look={s:[25,'225 45%'],x:[25,'225 45%'],m:[120,'48 80%'],t:[18,'140 45%'],g:[30,'110 35%'],p:[45,'30 30%'],k:[34,'30 30%']};
const base=art.join('').split('').map(c=>look[c]);let add=90,now,pick=null;
const px=$('px'),adds=[...document.querySelectorAll('#adds .chip')];
base.forEach((_,i)=>{const c=mk('button');c.type='button';c.onclick=()=>{$('pxOut').textContent=`This pixel’s brightness is ${now[i]}.`};px.append(c)});
function paintPx(){[...px.children].forEach((c,i)=>{c.style.background=`hsl(${base[i][1]} ${Math.round(now[i]/255*100)}%)`;c.className=i===pick?'pick':'';c.setAttribute('aria-label',`Pixel ${i+1}, brightness ${now[i]}${i===53||i===54?', part of the key':''}`)});
 const l=Math.round((now[53]+now[54])/5.1);all('#keyIcon .gold').forEach(g=>g.style.stroke=`hsl(48 95% ${Math.min(88,l+4)}%)`)}
function darken(){now=base.map(b=>b[0]);pick=null;paintPx();$('pxOut').textContent='Too dark. Can you spot the key? Tap a pixel to read its number.'}
let next=0;const order=[53,54,44,6];
const run=i=>now[i]=Math.min(255,base[i][0]+add);
adds.forEach(b=>b.onclick=()=>{add=+b.dataset.add;press(adds,b);$('kern').textContent=`old + ${add}`;next=0;darken()});
$('one').onclick=()=>{const i=order[next%order.length];next++;pick=i;run(i);paintPx();$('pxOut').textContent=`1 pixel changed: ${base[i][0]} + ${add} = ${now[i]}. 63 pixels still wait for their turn.`};
$('bright').onclick=()=>{pick=null;base.forEach((_,i)=>run(i));paintPx();$('pxOut').textContent=add<50?'All 64 changed together. It is still hard to see. Try adding more.':add>150?'All 64 changed together. Now it is washed out and looks like day. Try adding less.':'All 64 changed together. Nia can see the yellow key, and it still looks like night. She opens the gate. Level fixed.'};
$('dark').onclick=()=>{next=0;darken()};darken();
[16,24,31].forEach(v=>{const b=mk('button',v);b.type='button';b.className='chip';b.onclick=()=>{const ok=v===24;$('sb').textContent=ok?'24':'?';$('sc').textContent=ok?'7':'?';
 $('sumOut').textContent=ok?'Yes: 8 + 15 + 1 = 24. The GPU scored Spot C too: 7. Spot B has the top score, so the guide says the key is there. Now light it up.':'Not yet. Multiply each pair, then add.'};$('sum').append(b)});
const boxes=(id,n)=>$(id).replaceChildren(...Array.from({length:n},()=>mk('i')));
boxes('town',64);const town=n=>[...$('town').children].forEach((w,i)=>w.className=i<n?'lit':'');
function design(){const c=+$('cores').value,l=+$('lanes').value,area=c*.6+l*5,power=c*.5+l*6,fed=Math.min(c,l*16);$('coresV').textContent=c;$('lanesV').textContent=l;
 boxes('roads',l);boxes('crew',c);[...$('crew').children].forEach((w,i)=>w.className=i<fed?'busy':'wait');
 $('fed').textContent=fed<c?`${fed} workers are busy. ${c-fed} are waiting for a lane.`:`All ${c} workers are busy.`;
 $('budget').textContent=`Space used: ${Math.round(area)} of 100. Power used: ${Math.round(power)} of 100.`;
 [['mSpace',area],['mPower',power]].forEach(([m,v])=>{$(m).style.width=Math.min(v,100)+'%';$(m).className=v>100?'over':''});return{c,l,area,power}}
$('cores').oninput=$('lanes').oninput=()=>{design();town(0);$('simOut').textContent='Tap Run simulation to try this chip.'};design();town(32);
$('sim').onclick=()=>{const{c,l,area,power}=design(),speed=Math.min(c,l*16);
 if(area>100||power>100){town(0);$('simOut').textContent='Over the limit. This chip cannot be used. Try fewer workers or lanes.';return}
 town(speed);$('simOut').textContent=speed>=64?'All 64 windows light in one tick. Your design works in the simulation. Now check what has been tested.':`${Math.min(speed,64)} of 64 windows in one tick. The game still stutters. ${c>l*16?'Workers are waiting. Add memory lanes.':'Add more workers.'}`};
const claims=[['“Our computer model says the new chip lights the town 2 times faster.”','Simulation','Only a computer model was used.'],['“I timed the finished chip on the lab bench. All 64 windows lit in one tick.”','Built and measured','A real chip was timed.'],['“The game started up on a pretend copy of the chip.”','Simulation','A pretend copy is not a real chip.']],right=new Set();
claims.forEach(([q,a,why],n)=>{const row=mk('div'),out=mk('p');row.className='row';out.setAttribute('aria-live','polite');['Simulation','Built and measured'].forEach(c=>{const b=mk('button',c);b.type='button';b.className='chip';b.setAttribute('aria-pressed','false');b.onclick=()=>{press([...row.children],b);out.textContent=c===a?'Yes. '+why:'Look again. Was a real chip used?';c===a?right.add(n):right.delete(n);$('claimEnd').textContent=right.size===claims.length?'All checked. A team should not say the real chip is fixed until it is built and measured. That is the honest news for Nia.':''};row.append(b)});$('claims').append(mk('p',q),row,out)})})();

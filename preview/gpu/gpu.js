const all=s=>[...document.querySelectorAll(s)];
function show(k){all('section').forEach(x=>x.hidden=x.id!=='p-'+k);all('[data-tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===k));scrollTo(0,0)}
all('[data-tab]').forEach(b=>b.onclick=()=>show(b.dataset.tab));all('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));
function find(){const q=document.getElementById('find').value.trim().toLowerCase(),c=all('.word');let n=0;c.forEach(w=>{w.hidden=!w.textContent.toLowerCase().includes(q);if(!w.hidden)n++});document.getElementById('found').textContent=n?`Showing ${n} of ${c.length} words.`:'No word found. Tap Show all words.'}
document.getElementById('find').oninput=find;document.getElementById('findAll').onclick=()=>{document.getElementById('find').value='';find()};find();
(()=>{const $=id=>document.getElementById(id),mk=(t,x)=>{const e=document.createElement(t);if(x)e.textContent=x;return e},press=(all,one)=>all.forEach(b=>b.setAttribute('aria-pressed',b===one));
let job='paint',timers=[];
const jobs=[...document.querySelectorAll('#jobs .chip')];
function reset(){timers.forEach(clearInterval);const n=job==='paint'?64:16;['cpuG','gpuG'].forEach(g=>$(g).replaceChildren(...Array.from({length:n},()=>mk('i'))));$('cpuT').textContent=$('gpuT').textContent=$('raceOut').textContent=''}
jobs.forEach(b=>b.onclick=()=>{job=b.dataset.job;press(jobs,b);reset()});
/* pretend time: a CPU worker takes 1 tick per square, a GPU worker takes 3. A recipe step needs the one before it. */
function go(grid,label,workers,ticks){const cells=[...$(grid).children],each=job==='chain'?1:workers;let done=0,t=0;
 timers.push(setInterval(()=>{t++;if(t%ticks===0)for(let i=0;i<each&&done<cells.length;i++)cells[done++].className='on';$(label).textContent=`(time: ${t})`;
  if(done===cells.length){clearInterval(this_);$(raceId).textContent=job==='paint'?'The GPU wins. Many squares can be painted at once.':'The CPU wins. Each step waits for the one before, so extra workers just stand around.'}},90));const this_=timers[timers.length-1],raceId='raceOut'}
$('race').onclick=()=>{reset();go('cpuG','cpuT',4,1);go('gpuG','gpuT',32,3)};reset();
const tones=Array.from({length:32},(_, i)=>25+((i*7)%4)*9);let lit=false;
tones.forEach(()=>$('px').append(mk('i')));const paint=()=>[...$('px').children].forEach((c,i)=>c.style.background=`hsl(20 65% ${tones[i]+(lit?28:0)}%)`);paint();
$('bright').onclick=()=>{lit=!lit;paint();$('bright').textContent=lit?'Undo':'Brighten all'};
[13,16,24].forEach(v=>{const b=mk('button',v);b.type='button';b.className='chip';b.onclick=()=>$('sumOut').textContent=v===16?'Yes: 8 + 5 + 3 = 16.':'Not yet. Multiply each pair, then add.';$('sum').append(b)});
function design(){const c=+$('cores').value,l=+$('lanes').value,area=c*.6+l*5,power=c*.5+l*6;$('coresV').textContent=c;$('lanesV').textContent=l;$('budget').textContent=`Space used: ${Math.round(area)} of 100. Power used: ${Math.round(power)} of 100.`;return{c,l,area,power}}
$('cores').oninput=$('lanes').oninput=design;design();
$('sim').onclick=()=>{const{c,l,area,power}=design(),speed=Math.min(c,l*16);
 $('simOut').textContent=area>100||power>100?'Over budget. Use fewer workers or lanes.':`Simulated speed: ${speed}. Starter: 32. ${c>l*16?'Some workers are waiting for data. Try more memory lanes.':c<l*16?'The memory has room to feed more workers.':'Workers and memory are balanced.'}${speed>32?' You beat the starter.':''}`};
[['A computer model says the new chip runs 2 times faster.','Simulation'],['A team timed the finished chip on a lab bench.','Built and measured'],['The design started up its software on a pretend chip.','Simulation']].forEach(([q,a])=>{const row=mk('div'),out=mk('span');row.className='row';['Simulation','Built and measured'].forEach(c=>{const b=mk('button',c);b.type='button';b.className='chip';b.onclick=()=>out.textContent=c===a?'Yes.':'Look again.';row.append(b)});row.append(out);$('claims').append(mk('p',q),row)})})();

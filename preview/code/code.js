const $=id=>document.getElementById(id),all=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(t,text,cls)=>{const e=document.createElement(t);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
const btn=(text,fn,cls='chip')=>{const b=el('button',text,cls);b.type='button';b.onclick=()=>fn(b);return b};
const paint=(node,parts)=>node.replaceChildren(...parts.map(([k,t])=>k==='n'?document.createTextNode('\n'):el('span',t,'c-'+k)));
/* rooms */
const order=['simon','parts','html','css','js','python'];let here='home';
function show(k){here=k;all('main>section').forEach(s=>s.hidden=s.id!=='p-'+k);$('dock').hidden=k==='home';
 const i=order.indexOf(k);$('back').disabled=i<1;$('fwd').disabled=i===order.length-1;scrollTo(0,0);if(k!=='home')document.querySelector(`#p-${k} h2`).focus({preventScroll:true})}
all('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));$('back').onclick=()=>show(order[order.indexOf(here)-1]);$('fwd').onclick=()=>show(order[order.indexOf(here)+1]);
/* 1 selectors */
const CHEST={'red fast':[19.7,24.8,60.7,34.6],'blue tall':[27.9,19.2,44.6,25.9],'red tall':[29.2,17.6,41.6,23.6],'blue fast':[19.7,25,60.8,34.4]};
[['red','fast'],['blue','tall'],['red','tall'],['blue','fast']].forEach(([c,k],i)=>{const name=`${c} ${k} bot`,d=el('div',null,`card ${c} ${k}`),fig=el('div',null,'fig'),img=el('img'),ch=el('span',null,'plate'),[l,t,w,h]=CHEST[`${c} ${k}`];
 img.src=`img/bot-${c}-${k}.webp`;img.alt=name+(i===2?', named gold':'');img.width=420;img.height=504;
 ch.style.cssText=`left:${l}%;top:${t}%;width:${w}%;height:${h}%`;
 ['.'+c,'.'+k].concat(i===2?'#gold':[]).forEach(s=>{const x=el('code',s);x.dataset.s=s;ch.append(x)});
 if(i===2)d.id='gold';fig.append(img,ch);d.append(fig,el('b',name));$('rack').append(d)});
[['.red','Red bots'],['.fast','Fast bots'],['#gold','Gold'],['div','All bot boxes']].forEach(([s,words])=>$('sel').append(btn(s,()=>{all('#rack .card').forEach(x=>{x.classList.remove('jump');void x.offsetWidth;x.classList.toggle('jump',x.matches(s))});all('#rack code').forEach(t=>t.classList.toggle('on',t.dataset.s===s));$('selOut').textContent=`Simon says, “${words}, jump!” In code, the who is ${s}`})));
let started=false;
[['</button>',false],['<button>',true]].forEach(([t,isStart])=>$('tags').append(btn(t,()=>{const o=$('tagOut');
 if(isStart){started=true;o.textContent='<button> Beep … now tap the stop tag.'}
 else if(started){started=false;o.replaceChildren(btn('Beep',b=>{b.classList.remove('jump');void b.offsetWidth;b.classList.add('jump')},'btn'))}
 else o.textContent='Start first. Tap <button>.'})));
/* 2 parts */
const tips={Heading:'a big title',Text:'words to read',Image:'a picture',Button:'tap it to do a task',Link:'tap it to go to a page','Input box':'a place to type'};
all('#shop [data-p]').forEach(x=>{x.tabIndex=0;const f=ev=>{if(x.tagName==='A')ev.preventDefault();const [n,t]=x.dataset.p.split('|');all('#shop [data-p]').forEach(y=>y.classList.toggle('on',y===x));$('partOut').textContent=`${n}: ${tips[n]}. Its tag is <${t}>.`};x.onclick=f;x.onfocus=f});
/* head or body: is it on the page? */
[['A picture',1],['The tab name',0],['A button',1],['A link to the colors file',0],['A title in big words',1],['A note on which letters to use',0]].forEach(([t,onPage])=>{
 const out=el('span'),row=el('div',null,'sortrow');
 const pick=v=>out.textContent=v===onPage?(onPage?'Yes. You see it, so it goes in <body>.':'Yes. It is not on the page, so it goes in <head>.'):'Try again.';
 const r=el('div',null,'row');r.append(btn('head',()=>pick(0)),btn('body',()=>pick(1)));row.append(el('b',t),r,out);$('sort').append(row)});
/* bot parts */
const block=name=>{const d=el('div',null,'block '+name);d.setAttribute('role','img');d.setAttribute('aria-label',name);return d};
const bot=names=>{const d=el('div',null,'bot');let mid;
 names.forEach(n=>{if(n==='arms'){const l=block('arms'),r=block('arms');l.classList.add('arm','left');r.classList.add('arm','right');mid.prepend(l);mid.append(r)}
  else if(n==='chest'){mid=el('div',null,'mid');mid.append(block('chest'));d.append(mid)}else d.append(block(n))});return d};
const FULL=['face','chest','arms','wheels'];
/* 3 html */
let built=[];
function drawHtml(note){const code=[['b','<head>'],['n'],['b','  <title>'],['g','My Bot'],['r','</title>'],['n'],['r','</head>'],['n'],['b','<body>'],['n'],['b','  <div '],['p','class'],['r','='],['o','"bot"'],['b','>'],['n']];
 const div=(pad,n)=>[['b',pad+'<div '],['p','class'],['r','='],['o',`"${n}"`],['b','>']];
 built.filter(n=>n!=='arms').forEach(n=>{if(n==='chest'&&built.includes('arms'))code.push(...div('    ',n),['n'],...div('      ','arms'),['r','</div>'],['n'],['r','    </div>'],['n']);else code.push(...div('    ',n),['r','</div>'],['n'])});
 code.push(['r','  </div>'],['n'],['r','</body>']);paint($('htmlCode'),code);
 $('htmlView').replaceChildren(built.length?bot(built):document.createTextNode('Your bot shows here.'));
 all('#add button').forEach(b=>b.disabled=built.includes(b.dataset.n));
 const order=built.filter(n=>n!=='arms').join(),full=built.length===4;
 $('htmlNote').textContent=note||(full&&order==='face,chest,wheels'?'You built the bot. The order in the code is the order you see.':order&&!'face,chest,wheels'.startsWith(order)?'Look at the order. HTML shows parts in the order you write them. Tap Take it apart to try again.':'')}
[['Face','face'],['Chest','chest'],['Arms','arms'],['Wheels','wheels']].forEach(([label,n])=>{const b=btn('+ '+label,()=>{if(n==='arms'&&!built.includes('chest'))return drawHtml('Arms go inside the chest. Add the chest first.');built.push(n);drawHtml()});b.dataset.n=n;$('add').append(b)});
$('clear').onclick=()=>{built=[];drawHtml()};drawHtml();
/* 4 css */
const css={background:'#e8eef7','border-radius':'40px',width:'110px'};
$('cssView').append(bot(FULL));
function drawCss(){const code=[['b','.block'],['y',' {'],['n']];for(const [p,v] of Object.entries(css)){all('#cssView .block').forEach(x=>x.style.setProperty(p==='background'?'background-color':p,v));code.push(['p','  '+p],['r',': '],['o',v],['y',';'],['n'])}code.push(['y','}']);paint($('cssCode'),code)}
[['background',[['White','#e8eef7'],['Red','#ff6b6b'],['Green','#3ddc84'],['Blue','#6ea8ff'],['Gold','#f0c93b']]],['border-radius',[['Square','6px'],['Round','40px']]],['width',[['Slim','80px'],['Wide','150px']]]].forEach(([p,list])=>list.forEach(([name,v])=>$('paint').append(btn(name,()=>{css[p]=v;drawCss()}))));drawCss();
/* 5 js */
let prog=[],runId=0;
$('jsView').append(bot(FULL.concat()));
function drawJs(){$('prog').replaceChildren(...(prog.length?prog.map((m,i)=>el('span',`${i+1}. ${m==='lightUp'?'light up':m}`,'snap')):[el('span','No blocks yet.')]));
 const code=[['p','start'],['b','.addEventListener('],['o','"click"'],['r',', '],['b','async () => '],['y','{'],['n']];prog.forEach(m=>code.push(['b','  await '],['p',m],['b','()'],['y',';'],['n']));code.push(['y','}'],['b',')'],['y',';']);paint($('jsCode'),code)}
['wave','spin','roll','blink','lightUp'].forEach(m=>$('moves').append(btn(m==='lightUp'?'light up':m,()=>{if(prog.length<6)prog.push(m);drawJs()})));
$('wipe').onclick=()=>{runId++;prog=[];drawJs();$('jsView').firstElementChild.className='bot'};
$('run').onclick=async()=>{const id=++runId,b=$('jsView').firstElementChild;for(const m of prog){b.className='bot';void b.offsetWidth;b.className='bot '+m;await new Promise(r=>setTimeout(r,850));if(id!==runId)return}b.className='bot'};
drawJs();
/* 6 python */
let shelf=[],loopId=0;
const PARTS={face:'face',chest:'chest',arm:'arms arm',wheel:'wheels'};
const pic=n=>{const w=el('span',null,'pic'),b=el('span',null,'block '+PARTS[n]);b.setAttribute('aria-hidden','true');w.append(b);return w};
function draw(hit=-1){
 $('shelf').replaceChildren(...Array.from({length:4},(_,i)=>{const n=shelf[i],row=el('div',null,'pair'+(i===hit?' on':'')),art=el('div',null,'art'),im=el('img'),line=el('div',null,'line');
  im.src='img/bin.png';im.alt=`bin ${i}: ${n||'empty'}`;art.append(im);if(n)art.append(pic(n));art.append(el('b',`${i}`));
  line.append(el('b',`${i}`),el('span',n?`"${n}"`:'empty'));row.append(art,el('i','→'),line);return row}))}
const says=(out,mean)=>{$('pyOut').textContent=out;$('benchSay').textContent=mean};
const cmd=(box,label,code,fn,part)=>{const b=btn('',()=>{loopId++;all('.cmd').forEach(x=>x.classList.toggle('on',x===b));fn()},'cmd');if(part)b.append(pic(part));b.append(el('b',label),el('code',code));$(box).append(b)};
Object.keys(PARTS).forEach(n=>cmd('stash',`Append the ${n}`,`shelf.append("${n}")`,()=>{
 if(shelf.length>3){draw();return $('appendNote').textContent='All 4 spots are full. Tap Start over.'}
 shelf.push(n);draw(shelf.length-1);says('','');$('appendNote').textContent=`"${n}" is now at index ${shelf.length-1}. Nothing printed yet.`},n));
[0,1,2,3].forEach(i=>cmd('gets',`Print index ${i}`,`print(shelf[${i}])`,()=>{draw(i);const n=shelf[i];
 if(!n)return says('IndexError',`The list has nothing at index ${i} yet. Append a part first.`);
 says(n,`Python read index ${i} on the list and showed it. Nothing moved.`)}));
const sheet=(lines,note)=>{const d=$('sheet');d.hidden=!lines;if(!lines)return;d.replaceChildren(el('b','Stock Room inventory'),...lines.map(n=>el('span',n)),el('small',note))};
cmd('every','Print the inventory list','for part in shelf:\n    print(part)',async()=>{const id=loopId;if(!shelf.length){draw();sheet();return says('','The list is empty. Append a part first.')}
 says('','Your inventory list is printing under step 3.');
 for(let i=0;i<shelf.length;i++){draw(i);sheet(shelf.slice(0,i+1),'Printing…');await new Promise(r=>setTimeout(r,800));if(id!==loopId)return}
 draw();sheet(shelf,'End of list. Python showed every part, in order.')});
$('reset').onclick=()=>{loopId++;sheet();all('.cmd').forEach(x=>x.classList.remove('on'));shelf=[];draw();says('','Nothing printed yet.');$('appendNote').textContent=''};$('reset').click();

/* store jobs: kept only while the page is open */
const done=new Set();
all('.jobdone').forEach(b=>b.onclick=()=>{const k=b.dataset.job;done.has(k)?done.delete(k):done.add(k);const on=done.has(k),n=done.size;
 b.setAttribute('aria-pressed',on);b.textContent=on?'Job done':'I did this job';
 all('.jobsay').forEach(p=>p.textContent='');b.nextElementSibling.textContent=n===6?'All 6 jobs are done. The store is open.':`Jobs done: ${n} of 6.`;
 document.querySelector('.r-'+k+' .did').hidden=!on;
 document.getElementById('jobs').innerHTML=n===6?'<b>All 6 jobs are done. The store is open.</b>':`<b>Jobs done: ${n} of 6</b>`});

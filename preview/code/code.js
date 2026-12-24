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
[['red','fast'],['blue','tall'],['red','tall'],['blue','fast']].forEach(([c,k],i)=>{const d=el('div',`${c} ${k} bot${i===2?' #gold':''}`,`card ${c} ${k}`);if(i===2)d.id='gold';$('rack').append(d)});
[['.red','every red bot'],['.fast','every fast bot'],['#gold','just the one named gold'],['div','every bot card']].forEach(([s,words])=>$('sel').append(btn(s,()=>{all('#rack .card').forEach(x=>{x.classList.remove('jump');void x.offsetWidth;x.classList.toggle('jump',x.matches(s))});$('selOut').textContent=`${s} picks ${words}.`})));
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
let shelf=[];
const PARTS={face:'face',chest:'chest',arm:'arms arm',wheel:'wheels'};
const pic=n=>{const w=el('span',null,'pic'),b=el('span',null,'block '+PARTS[n]);b.setAttribute('aria-hidden','true');w.append(b);return w};
const py=(code,says)=>{$('pyCode').textContent=code;$('pyOut').textContent=says};
let loopId=0;
function boxes(hit=-1){$('shelf').replaceChildren(...Array.from({length:4},(_,i)=>{const n=shelf[i],b=btn('',()=>get(i),'bin'+(i===hit?' on':''));
 b.append(el('b',`bin ${i}`),n?pic(n):el('span',null,'pic'),el('span',n||'empty'));return b}))}
const bench=(list,say)=>{$('bench').replaceChildren(...list.map(pic));$('benchSay').textContent=say};
function get(i){loopId++;boxes(i);const n=shelf[i];
 if(!n){bench([],`Bin ${i} is empty. Put a part away first.`);return py(`print(shelf[${i}])`,'IndexError: there is nothing in that bin.')}
 bench([n],`Python got the ${n} from bin ${i}. It stays on the shelf too.`);py(`print(shelf[${i}])`,n)}
Object.keys(PARTS).forEach(n=>{const b=btn('',()=>{loopId++;if(shelf.length>3){$('benchSay').textContent='The shelf is full. Tap Empty the shelf to start again.';return}
  shelf.push(n);boxes(shelf.length-1);bench([],`You put the ${n} in bin ${shelf.length-1}.`);py(`shelf.append("${n}")`,`Added "${n}" to the end of the list.`)},'partbtn');
 b.append(pic(n),el('span',n));$('stash').append(b)});
$('loop').onclick=async()=>{const id=++loopId;if(!shelf.length){bench([],'The shelf is empty. Put a part away first.');return py('for part in shelf:\n    print(part)','(nothing to show)')}
 bench([],'Python is getting each part.');py('for part in shelf:\n    print(part)','');
 for(let i=0;i<shelf.length;i++){boxes(i);$('bench').append(pic(shelf[i]));$('pyOut').textContent=shelf.slice(0,i+1).join('\n');await new Promise(r=>setTimeout(r,800));if(id!==loopId)return}
 boxes();$('benchSay').textContent='Python got every part, one at a time.'};
$('reset').onclick=()=>{loopId++;shelf=[];boxes();bench([],'The workbench is empty.');py('shelf = []','The list is empty.')};$('reset').click();

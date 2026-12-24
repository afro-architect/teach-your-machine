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
[['red','fast'],['blue','hike'],['red','hike'],['blue','fast']].forEach(([c,k],i)=>{const d=el('div',`${c} ${k} shoe${i===2?' #gold':''}`,`card ${c} ${k}`);if(i===2)d.id='gold';$('rack').append(d)});
[['.red','every red shoe'],['.fast','every fast shoe'],['#gold','just the one named gold'],['div','every shoe card']].forEach(([s,words])=>$('sel').append(btn(s,()=>{all('#rack .card').forEach(x=>{x.classList.remove('jump');void x.offsetWidth;x.classList.toggle('jump',x.matches(s))});$('selOut').textContent=`${s} picks ${words}.`})));
let started=false;
[['</button>',false],['<button>',true]].forEach(([t,isStart])=>$('tags').append(btn(t,()=>{const o=$('tagOut');
 if(isStart){started=true;o.textContent='<button> Jump … now tap the stop tag.';o.classList.remove('made')}
 else if(started){started=false;o.replaceChildren(btn('Jump',b=>{b.classList.remove('jump');void b.offsetWidth;b.classList.add('jump')},'btn'));o.classList.add('made')}
 else o.textContent='Start first. Tap <button>.'})));
/* 2 parts */
const tips={Heading:'a big title',Text:'words to read',Image:'a picture',Button:'tap it to do a task',Link:'tap it to go to a page','Input box':'a place to type'};
all('#shop [data-p]').forEach(x=>{x.tabIndex=0;const f=ev=>{if(x.tagName==='A')ev.preventDefault();const [n,t]=x.dataset.p.split('|');all('#shop [data-p]').forEach(y=>y.classList.toggle('on',y===x));$('partOut').textContent=`${n}: ${tips[n]}. Its tag is <${t}>.`};x.onclick=f;x.onfocus=f});
/* 3 html */
let box=[];
const P={Heading:['h1','My Shoe'],Words:['p','It is fast.'],Picture:['img',''],Button:['button','Buy']};
function drawHtml(){const code=[];const v=$('htmlView');v.replaceChildren();
 box.forEach(n=>{const [t,w]=P[n];if(t==='img'){code.push(['b','<img '],['p','src'],['r','='],['o','"shoe.jpg"'],['b',' '],['p','alt'],['r','='],['o','"A shoe"'],['b','>'],['n']);const i=el('img');i.src='img/css.jpg';i.alt='A shoe';v.append(i)}
  else{code.push(['b',`<${t}>`],['g',w],['r',`</${t}>`],['n']);v.append(el(t==='h1'?'h4':t,w))}});
 if(!box.length){code.push(['g','The box is empty.']);v.textContent='Your page shows here.'}paint($('htmlCode'),code)}
Object.keys(P).forEach(n=>$('add').append(btn('+ '+n,()=>{if(box.length<6)box.push(n);drawHtml()})));$('clear').onclick=()=>{box=[];drawHtml()};drawHtml();
/* 4 css */
const css={background:'#ff6b6b','border-radius':'20px','font-size':'20px'};
function drawCss(){const s=$('shoe'),code=[['b','.shoe'],['y',' {'],['n']];for(const [p,v] of Object.entries(css)){s.style.setProperty(p,v);code.push(['p','  '+p],['r',': '],['o',v],['y',';'],['n'])}code.push(['y','}']);paint($('cssCode'),code)}
[['background',[['Red','#ff6b6b'],['Green','#3ddc84'],['Blue','#6ea8ff']]],['border-radius',[['Square','0px'],['Round','60px']]],['font-size',[['Small','16px'],['Big','32px']]]].forEach(([p,list])=>list.forEach(([name,v])=>$('paint').append(btn(name,()=>{css[p]=v;drawCss()}))));drawCss();
/* 5 js */
const acts={flash:['p','shoe.classList.add("flash")'],hop:['p','shoe.classList.add("jump")'],hi:['p','shoe.textContent = "Hi!"']};
let handler,event;
function wire(){const s=$('lamp');if(handler)s.removeEventListener(event,handler);event=$('when').value;const d=$('do').value;s.textContent='My shoe';
 handler=()=>{s.classList.remove('flash','jump');void s.offsetWidth;if(d==='flash')s.classList.add('flash');if(d==='hop')s.classList.add('jump');if(d==='hi')s.textContent='Hi!'};s.addEventListener(event,handler);
 paint($('jsCode'),[['p','shoe'],['b','.addEventListener('],['o',`"${event}"`],['r',', '],['b','() => '],['y','{'],['n'],['p','  '+acts[d][1]],['y',';'],['n'],['y','}'],['b',')'],['y',';']])}
$('when').onchange=$('do').onchange=wire;wire();
/* 6 python */
let shelf=[];
const boxes=(hit=-1)=>$('shelf').replaceChildren(...Array.from({length:4},(_,i)=>el('span',`${i}: ${shelf[i]||'empty'}`,i===hit?'on':'')));
const py=(line,out)=>{$('pyCode').textContent=line;$('pyOut').textContent=out};
['red','blue','gold','green'].forEach(c=>$('stash').append(btn('Stash '+c,()=>{if(shelf.length>3)return py($('pyCode').textContent,'This play shelf is full.');shelf.push(c);boxes(shelf.length-1);py(`shelf.append("${c}")\nprint(shelf)`,'['+shelf.map(x=>`'${x}'`).join(', ')+']')})));
$('getFirst').onclick=()=>{boxes(0);py('print(shelf[0])',shelf.length?shelf[0]:'IndexError: list index out of range\n(The box is empty. Stash a shoe first.)')};
$('loop').onclick=()=>py('for shoe in shelf:\n    print(shoe)',shelf.join('\n')||'(nothing to show)');
$('reset').onclick=()=>{shelf=[];boxes();py('shelf = []','')};$('reset').click();

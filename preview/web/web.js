const $=id=>document.getElementById(id),all=s=>[...document.querySelectorAll(s)];
const el=(t,text,cls)=>{const e=document.createElement(t);if(text)e.textContent=text;if(cls)e.className=cls;return e};
const btn=(text,fn,cls='chip')=>{const b=el('button',text,cls);b.type='button';b.onclick=()=>fn(b);return b};
function show(k){all('section').forEach(s=>s.hidden=s.id!=='p-'+k);all('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===k));scrollTo(0,0)}
all('[data-tab]').forEach(b=>b.onclick=()=>show(b.dataset.tab));all('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));
/* word filter */
let topic='';
function run(){const q=$('find').value.trim().toLowerCase();let n=0;const cards=all('.word');
 cards.forEach(c=>{c.hidden=!!(topic&&c.dataset.topic!==topic)||!c.textContent.toLowerCase().includes(q);if(!c.hidden)n++});
 all('#topics .chip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===topic));
 $('found').textContent=n?`You see ${n} of ${cards.length} words.`:'No word found. Tap Show all words.'}
all('#topics .chip').forEach(b=>b.onclick=()=>{topic=topic===b.dataset.f?'':b.dataset.f;run()});$('find').oninput=run;$('all').onclick=()=>{topic='';$('find').value='';run()};run();
/* who does it */
[['Who asks for the page?','Browser'],['Who keeps the page?','Server'],['Who shows you the page?','Browser'],['Who sends the page?','Server']].forEach(([q,a])=>{
 const out=el('span'),row=el('div','', 'row');['Browser','Server'].forEach(c=>row.append(btn(c,()=>out.textContent=c===a?'Yes.':'Try again.')));row.append(out);$('quiz').append(el('p',q),row)});
/* address parts */
[['https://','This keeps your visit private on the way. It does not mean the site is good.'],['example.com','The domain name. It is like the name on the building.'],['/menu.html','The page. It is like one door in the building.']].forEach(([p,t])=>$('url').append(btn(p,b=>{all('#url .chip').forEach(x=>x.setAttribute('aria-pressed',x===b));$('urlOut').textContent=t})));
[['example.com','192.0.2.10'],['example.org','192.0.2.25'],['example.edu','192.0.2.44']].forEach(([n,ip])=>$('dns').append(btn(n,()=>$('dnsOut').textContent=`The number for ${n} is ${ip}.`)));
/* path */
[['browser','Your tablet','You ask for a page here.'],['wifi','Wi-Fi','Your ask goes through the air.'],['router','Router','This box sends it to the right place.'],['cable','Long wires','It can go far. Even under the sea.'],['datacenter','Data center','A big building full of computers.'],['server','Server','It finds the page and sends it back.']].forEach(([img,name,text],i)=>{
 const b=btn('',()=>{$('pathOut').textContent=`Stop ${i+1}, ${name}: ${text}`;all('#path .word').forEach(x=>x.setAttribute('aria-current',x===b))},'word'),im=el('img');im.src=`img/${img}.jpg?v=4`;im.alt='';b.append(im,el('b',`${i+1}. ${name}`));$('path').append(b)});
/* request simulation */
const files={'menu.html':'<h1>Snack Menu</h1>\n<p>Mango cups: $2</p>\n<p>Popcorn: $1</p>','hours.html':'<h1>Hours</h1>\n<p>Open after school, 3 to 5.</p>'};
let color='#fff3d6',step=0;
$('html').value=files['menu.html'];
const cssText=()=>$('css').innerHTML=`Code for the color: <code class="code"><span class="c-b">body</span> <span class="c-y">{</span> <span class="c-p">background</span><span class="c-r">:</span> <span class="c-o">${$('color').value}</span><span class="c-y">;</span> <span class="c-y">}</span></code>`;$('color').onchange=cssText;cssText();
$('save').onclick=()=>{files['menu.html']=$('html').value;color=$('color').value;reset();$('saved').textContent='Saved. Go up and tap Next step.'};
function reset(){step=0;$('steps').replaceChildren();$('packs').replaceChildren();$('next').disabled=false;$('bar').textContent='No page yet';$('view').srcdoc=''}
$('again').onclick=reset;$('addr').onchange=reset;
$('next').onclick=()=>{const f=$('addr').value,ok=f in files;
 const S=[`The browser reads the address. It wants ${f}.`,'It asks DNS for the number. It is 192.0.2.10.',`It asks the server, “May I see ${f}?”`,ok?'The server finds the page.':'The server looks. That page is not there.',ok?'The server says “200 OK.” That means yes. It sends the page in small parts.':'The server says “404.” That means not found.','The browser shows you what came back.'];
 $('steps').append(el('li',S[step]));
 if(step===4&&ok)[2,3,1].forEach(n=>$('packs').append(el('span',`Part ${n} of 3`,'pack')));
 if(step===5){$('packs').replaceChildren(...(ok?[1,2,3].map(n=>el('span',`Part ${n} of 3`,'pack')):[]));
  $('bar').textContent='https://example.com/'+f;
  $('view').srcdoc=`<body style="font-family:sans-serif;background:${ok?color:'#eee'}">${ok?files[f]:'<h1>404</h1><p>Page not found.</p>'}`;$('next').disabled=true}
 step++};

/* look inside the server: folders hold files, files make the page */
{const on={words:false,looks:false,works:false,pics:false};
 const c=(k,t)=>`<span class="c-${k}">${t}</span>`;
 const F=[['words','Words','words.html','This file has the words. The img tag names a picture. src tells where to find it.',c('b','&lt;h1&gt;')+c('g','Snack Shop')+c('r','&lt;/h1&gt;')+'<br>'+c('b','&lt;img')+' '+c('p','src')+c('r','=')+c('o','"pictures/popcorn.png"')+' '+c('p','alt')+c('r','=')+c('o','"Popcorn"')+c('b','&gt;')],
  ['pics','Pictures','popcorn.png','This is the popcorn picture.',''],
  ['looks','Looks','looks.css','This file has the colors.',c('p','background')+c('r',':')+' '+c('o','yellow')+c('y',';')],
  ['works','Works','works.js','This file makes the button work.',c('b','button')+c('r','.')+c('p','onclick')+' '+c('r','=')+' '+c('b','sayYum')]];
 function draw(){const m=$('mini');m.replaceChildren();m.classList.toggle('styled',on.looks);
  if(!on.words){m.append(el('p',on.pics?'The picture is in its folder. Add the Words file to show it.':on.looks?'A color, but no words yet.':on.works?'It can work, but there is nothing to tap yet.':'Nothing here yet. Open a folder.'));return}
  const out=el('p');let pic;if(on.pics){pic=el('img','','snack');pic.src='img/popcorn.png';pic.alt='Popcorn'}else pic=el('p','Picture is missing. Open the Pictures folder.','missing');
  m.append(el('h4','Snack Shop'),pic,el('p','Popcorn: $1'),btn('Pick popcorn',()=>out.textContent=on.works?'Yum. You picked popcorn.':'Nothing happens. Add the Works file.','plain'),out)}
 F.forEach(([k,name,file,say,code])=>{const box=el('div','','folder-box'),inside=el('div','','inside');inside.hidden=true;
  const head=btn('',b=>{inside.hidden=!inside.hidden;b.setAttribute('aria-expanded',!inside.hidden)},'folder');head.setAttribute('aria-expanded','false');
  head.append(el('i'),el('b',name+' folder'));
  const f=btn('',b=>{on[k]=!on[k];b.classList.toggle('used',on[k]);note.textContent=on[k]?say+(k==='pics'&&!on.words?' Add the Words file to show it.':' It is on the page. Tap again to take it off.'):'You took it off the page.';draw()},'file');
  f.append(el('i'),el('span',file));
  const src=el('code','','code');src.innerHTML=code;src.hidden=!code;const note=el('p','','small');
  inside.append(f,src,note);box.append(head,inside);$('folders').append(box)});
 draw();}

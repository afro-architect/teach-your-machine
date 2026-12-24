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
[['browser','Your tablet','You ask for a page here.'],['wifi','Wi-Fi','Your ask goes through the air.'],['router','Router','This box sends it the right way.'],['cable','Long wires','It can go far. Even under the sea.'],['datacenter','Data center','A big building full of computers.'],['server','Server','It finds the page and sends it back.']].forEach(([img,name,text],i)=>{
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

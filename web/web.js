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

/* real stuff: picture puzzle */
{const stops=[['browser','Your tablet','When you want to view a website, you start here. You tap a link.'],['wifi','Wi-Fi','Next, your ask goes through the air with no cord.'],['router','Router','Next, a box sends it to the right place.'],['cable','Long wires','Next, it goes far, even under the sea.'],['datacenter','Data center','Next, it gets to a big building.'],['server','Server','Last, one computer in the building has your page.']];
 const pic=n=>{const i=el('img');i.src=`img/${n}.jpg?v=4`;i.alt='';return i};
 let at=0;
 function ask(){$('clue').textContent=at<6?`Clue ${at+1} of 6: ${stops[at][2]}`:'You did it. That is the path. Then the page comes back to you.'}
 function start(){at=0;$('path').replaceChildren();$('pieces').replaceChildren();$('pathOut').textContent='';ask();
  const mix=stops.map((x,i)=>[Math.random(),i]).sort().map(x=>x[1]);if(mix.every((v,i)=>v===i))mix.reverse();
  mix.forEach(i=>{const [img,name]=stops[i];const p=btn('',()=>{
    if(i!==at){$('pathOut').textContent=`That is ${name}. Not yet. Read the clue again.`;return}
    const d=el('div','','word done');d.append(pic(img),el('b',`${i+1}. ${name}`));$('path').append(d);p.remove();at++;$('pathOut').textContent=`Yes. ${name}.`;ask()},'word');
   p.append(pic(img),el('b',name));$('pieces').append(p)})}
 $('mix').onclick=start;start();}

/* internet: roads */
{const N={Home:[50,130],School:[180,45],Library:[180,215],Server:[310,130]};
 const E=[['Home','School'],['Home','Library'],['School','Library'],['School','Server'],['Library','Server']];
 const open=E.map(()=>true),NS='http://www.w3.org/2000/svg';
 const mk=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
 const svg=mk('svg',{viewBox:'0 0 360 260',class:'map'});$('map').append(svg);
 const roads=E.map(([a,z],i)=>{const g=mk('g',{class:'road',tabindex:0,role:'button'}),p={x1:N[a][0],y1:N[a][1],x2:N[z][0],y2:N[z][1]};
  g.append(mk('line',{...p,class:'hit'}),mk('line',{...p,class:'line'}));const x=mk('text',{x:(p.x1+p.x2)/2,y:(p.y1+p.y2)/2+8,class:'x'});x.textContent='✕';g.append(x);
  const flip=()=>{open[i]=!open[i];paint([]);$('mapOut').textContent=open[i]?'You opened a road.':'You closed a road. Now tap Send.'};
  g.onclick=flip;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}};svg.append(g);return g});
 for(const n in N){const t=mk('text',{x:N[n][0],y:N[n][1]+5,class:'name'});t.textContent=n;svg.append(mk('rect',{x:N[n][0]-42,y:N[n][1]-22,width:84,height:44,rx:12,class:'place'}),t)}
 const dot=mk('circle',{r:11,class:'dot',cx:-50,cy:-50});svg.append(dot);
 let run=0;
 function paint(used){run++;dot.setAttribute('cx',-50);roads.forEach((g,i)=>{g.classList.toggle('closed',!open[i]);g.classList.toggle('used',used.includes(i));g.setAttribute('aria-label',`Road from ${E[i][0]} to ${E[i][1]}, ${open[i]?'open':'closed'}`)})}
 function way(){const q=[['Home',['Home'],[]]],seen=new Set(['Home']);while(q.length){const [n,p,r]=q.shift();if(n==='Server')return [p,r];
   E.forEach(([a,z],i)=>{const m=a===n?z:z===n?a:null;if(open[i]&&m&&!seen.has(m)){seen.add(m);q.push([m,[...p,m],[...r,i]])}})}}
 $('mail').onclick=()=>{const w=way();paint(w?w[1]:[]);if(!w){$('mapOut').textContent='No way to get there. Open a road.';return}
  const [p,r]=w,me=run;$('mapOut').textContent=`The message went ${p.join(', then ')}.`;let t0;
  const step=t=>{if(me!==run)return;t0??=t;const d=Math.min((t-t0)/500,p.length-1),k=Math.min(Math.floor(d),p.length-2),f=d-k,a=N[p[k]],z=N[p[k+1]];
   dot.setAttribute('cx',a[0]+(z[0]-a[0])*f);dot.setAttribute('cy',a[1]+(z[1]-a[1])*f);if(d<p.length-1)requestAnimationFrame(step);else dot.setAttribute('cy',N.Server[1]-36)};requestAnimationFrame(step)};
 $('open').onclick=()=>{open.fill(true);paint([]);$('mapOut').textContent='All roads are open.'};paint([]);}

/* addresses: find the door */
{const jobs=[['example.org','/soccer'],['example.com','/menu'],['example.edu','/hours']],sites=['example.com','example.org','example.edu'],doors=['/menu','/hours','/soccer'];
 let n=0;
 function town(){const [site,door]=jobs[n];$('job').textContent=`Job ${n+1} of 3: go to ${site}${door}`;$('townOut').textContent='First, tap the building. The building is the site name.';
  const row=el('div','','town');$('town').replaceChildren(row);
  sites.forEach(s=>row.append(btn(s.replace('.','\n.'),()=>{if(s!==site){$('townOut').textContent=`That is ${s}. Look at the job again.`;return}
    const hall=el('div','','town');$('town').replaceChildren(el('p',`You are inside ${s}.`),hall);$('townOut').textContent='Now tap the door. The door is the page.';
    doors.forEach(d=>hall.append(btn(d,()=>{if(d!==door){$('townOut').textContent=`That door is ${d}. Try again.`;return}
      n++;$('town').replaceChildren();$('townOut').textContent=`You found ${s}${d}.`;
      $('town').append(btn(n<3?'Next job':'Play again',()=>{if(n>=3)n=0;town()},'btn'))},'door')))},'building')))}
 town();}

/* try it: pick, send, see */
{const pages={menu:['Snack Menu','Mango cups: $2'],hours:['Open Hours','After school, 3 to 5']};
 let color='#f1e5b4',pick='';
 const game=$('game');
 const bar=k=>all('#stepbar li').forEach((l,i)=>l.setAttribute('aria-current',i===k));
 const big=(t,fn,cls='btn')=>btn(t,fn,cls+' big');
 function choose(){bar(0);const r=el('div','','choices');
  [['menu','The snack menu'],['hours','The open hours'],['pizza','A pizza page']].forEach(([k,t])=>r.append(big(t,()=>{pick=k;travel(0)},'chip')));
  game.replaceChildren(el('p','What page do you want? Tap one.'),r)}
 function travel(k){bar(1);const has=pick in pages;
  const S=[[0,'Your tablet asks for the page.','Send it on'],[1,'The router sends your ask to the right place.','Go to the server'],[2,has?'The server finds the page in its folders.':'The server looks. There is no pizza page.','Send it back'],[0,has?'The page comes back in small parts. Your tablet puts them together.':'The server sends back “404.” That means not found.','Show me']];
  const [where,say,next]=S[k],row=el('div','','trip');
  [['browser','Tablet'],['router','Router'],['server','Server']].forEach(([img,name],i)=>{const d=el('div','',i===where?'stop here':'stop'),im=el('img');im.src=`img/${img}.jpg?v=4`;im.alt='';d.append(im,el('b',name));row.append(d)});
  game.replaceChildren(row,el('p',say,'clue'),big(next,()=>k<3?travel(k+1):see()))}
 function see(){bar(2);const has=pick in pages,pg=el('div','','mini');if(has){pg.style.background=color;pg.append(el('h4',pages[pick][0]),el('p',pages[pick][1]))}else pg.append(el('h4','404'),el('p','Page not found.'));
  const r=el('div','','choices');r.append(big('Get another page',choose));if(has)r.append(big('Change this page',change,'chip'));
  game.replaceChildren(el('p',has?'You got the page. Nice work.':'No page this time. That is OK. Try another one.'),pg,r)}
 function change(){bar(2);const inp=el('input'),lab=el('label','New words for this page');inp.id=lab.htmlFor='newWords';inp.value=pages[pick][1];inp.maxLength=60;
  const sw=el('div','','row');[['#f1e5b4','Yellow'],['#cfead6','Green'],['#d6def7','Blue'],['#f6d5dd','Pink']].forEach(([c,name])=>{const s=btn(name,()=>{color=c;[...sw.children].forEach(x=>x.setAttribute('aria-pressed',x===s))});s.setAttribute('aria-pressed',c===color);sw.append(s)});
  game.replaceChildren(el('p','Now you work on the server. Change the words or the color. Then ask for the page again.'),lab,inp,el('p','Page color'),sw,big('Save and ask again',()=>{pages[pick][1]=inp.value.trim()||pages[pick][1];travel(0)}))}
 choose();}

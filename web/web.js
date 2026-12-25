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
{const pages={menu:['Snack Menu','Mango cups: $2'],toy:['Build a Toy','Snap blocks to build a seahorse.'],video:['Short Videos','Play a video. Then tap Next.'],music:['Music Player','Tap a song to hear it.']};
 let color='#f1e5b4',pick='';
 const toy={body:'#3fb6a8',fin:'#ffd23f',top:'spikes',tail:'curly'};let vid=0;const loved=new Set();let last=-1,audio=null;
 const hush=()=>{if(audio){audio.close();audio=null}};
 all('[data-tab],[data-go]').forEach(b=>b.addEventListener('click',()=>{hush();all('.screen video').forEach(x=>x.pause())}));
 const game=$('game');
 const bar=k=>all('#stepbar li').forEach((l,i)=>l.setAttribute('aria-current',i===k));
 const big=(t,fn,cls='btn')=>btn(t,fn,cls+' big');
 function choose(){hush();bar(0);const r=el('div','','choices');
  [['menu','The snack menu'],['toy','Build a toy'],['video','Short videos'],['music','Music player']].forEach(([k,t])=>r.append(big(t,()=>{pick=k;travel(0)},'chip')));
  game.replaceChildren(el('p','What page do you want? Tap one.'),r)}
 /* one video per click: the packet of light goes tablet, router, server, then back */
 function travel(k){hush();bar(k?1:0);
  const S=[['tap','browser','Tablet to router','You tapped. Your ask turns into a packet of light. It flies to the router.','Send'],['route','router','Router to server','The router catches the light. It sends your ask on to the server.','Send it back'],['serve','server','Server to tablet','The server finds the page. It sends it back to your tablet.','Show me']];
  const [clip,still,label,say,next]=S[k],screen=el('div','','screen trip-screen'),v=el('video');
  v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';v.poster=`img/${still}.jpg?v=4`;v.src=`img/clip_${clip}.mp4`;v.setAttribute('aria-label',label);
  screen.append(v,el('b',label));
  const go=big(next,()=>k<2?travel(k+1):see()),again=btn('Watch again',()=>play(),'chip');
  const ready=()=>{go.disabled=false};v.onended=ready;v.onerror=ready;
  function play(){v.currentTime=0;const p=v.play();if(p)p.catch(ready)}
  go.disabled=true;game.replaceChildren(screen,el('p',say,'clue'),go,again);play();setTimeout(ready,8000);$('stepbar').scrollIntoView({block:'start'})}
 const picks=(label,list,key,draw)=>{const row=el('div','','row');row.append(el('b',label));list.forEach(([v,name])=>{const b=btn(name,()=>{toy[key]=v;[...row.querySelectorAll('button')].forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});b.setAttribute('aria-pressed',toy[key]===v);row.append(b)});return row};
 const widget={
  menu(pg){const screen=el('div','','screen'),v=el('video'),out=el('p');
   v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';v.poster='img/vid_popcorn.jpg';v.src='img/clip_popcorn.mp4?v=2';v.setAttribute('aria-label','A boy eats popcorn at the movies');
   out.setAttribute('aria-live','polite');screen.append(v);
   pg.append(screen,btn('Pick popcorn',()=>{out.textContent='Yum. You picked popcorn.';v.currentTime=0;const p=v.play();if(p)p.catch(()=>{})},'plain'),out)},
  toy(pg){const NS='http://www.w3.org/2000/svg',box=el('div'),say=el('p');
   const mk=(t,a,to)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);to.append(e);return e};
   /* each letter is one block space: C top, H head, E eye, B body, Y belly, F fin, T tail */
   const TOP={spikes:['.....C.C...','....CCCC...'],crown:['....C.C.C..','....CCCCC..']};
   const MID=['...HHHHH...','..HHEHHH...','HHHHHHHH...','......BBB..','.....YBBBF.','....YYBBBFF','....YYBBBFF','....YYBBBF.','.....YBBB..'];
   const TAIL={curly:['......TTT..','.......TT..','...TT..TT..','..TT...TT..','..TTTTTTT..'],long:['......TTT..','......TT...','.....TT....','....TT.....','...TT......']};
   const draw=drop=>{const col={C:toy.fin,H:toy.body,E:'#ffffff',B:toy.body,Y:'#ffe9a8',F:toy.fin,T:toy.body};
    say.textContent=`Your seahorse has ${toy.top==='crown'?'a crown':'spikes'} and a ${toy.tail} tail.`;
    const rows=[...TOP[toy.top],...MID,...TAIL[toy.tail]],svg=mk('svg',{viewBox:'0 0 264 384',class:'toy'+(drop?' drop':''),role:'img','aria-label':say.textContent},box.replaceChildren()||box);
    rows.forEach((r,y)=>{for(let x=0;x<r.length;){const k=r[x];if(k==='.'){x++;continue}let n=1;while(r[x+n]===k&&n<3&&k!=='E')n++;
      const g=mk('g',{},svg),X=x*24,Y=y*24+6;g.style.animationDelay=`${(rows.length-y)*.07}s`;
      for(let c=0;c<n;c++)if(!y||rows[y-1][x+c]==='.')mk('rect',{x:X+c*24+5,y:Y-5,width:14,height:7,rx:2,fill:col[k],stroke:'#14041f','stroke-width':1.5},g);
      mk('rect',{x:X,y:Y,width:n*24,height:24,rx:4,fill:col[k],stroke:'#14041f','stroke-width':1.5},g);
      mk('rect',{x:X+1.5,y:Y+17,width:n*24-3,height:5.5,rx:2,fill:'#000',opacity:.18},g);
      for(let c=0;c<n;c++){const cx=X+c*24+12;mk('circle',{cx,cy:Y+11,r:6.5,fill:'#000',opacity:.14},g);mk('circle',{cx:cx-1,cy:Y+10,r:5.5,fill:col[k]},g);mk('circle',{cx:cx-2.5,cy:Y+8.5,r:2,fill:'#fff',opacity:.55},g)}
      if(k==='E')mk('circle',{cx:X+11,cy:Y+11,r:6,fill:'#14041f'},g);
      x+=n}})};
   const set=()=>draw(false);
   pg.append(box,say,btn('Snap it together again',()=>draw(true),'plain'),picks('Color',[['#3fb6a8','Teal'],['#f08a4b','Orange'],['#9b7ae0','Purple']],'body',set),picks('Fin',[['#ffd23f','Yellow'],['#ff6fae','Pink']],'fin',set),picks('Top',[['spikes','Spikes'],['crown','Crown']],'top',set),picks('Tail',[['curly','Curly'],['long','Long']],'tail',set));draw(true)},
  video(pg){const V=[['dance','Rooftop dance'],['puppy','Puppy and bubble'],['robot','Robot waters a plant']];
   const screen=el('div','','screen'),v=el('video'),cap=el('b'),row=el('div','','row');
   v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';screen.append(v,cap);
   const play=btn('',()=>{if(v.paused){if(v.ended)v.currentTime=0;const p=v.play();if(p)p.catch(()=>{})}else v.pause()},'plain'),heart=btn('',()=>{loved.has(vid)?loved.delete(vid):loved.add(vid);like()},'plain');
   const like=()=>{heart.textContent=loved.has(vid)?'♥ Liked':'♡ Like';heart.setAttribute('aria-pressed',loved.has(vid))};
   v.onplay=()=>play.textContent='Pause';v.onpause=()=>play.textContent=v.ended?'Play again':'Play';
   v.onended=()=>play.textContent='Play again';
   function load(){const [f,name]=V[vid];v.pause();v.poster=`img/vid_${f}.jpg`;v.src=`img/clip_${f}.mp4`;v.setAttribute('aria-label',name);cap.textContent=name;screen.className='screen';play.textContent='Play';like()}
   row.append(play,heart,btn('Next',()=>{vid=(vid+1)%V.length;load()},'plain'));pg.append(screen,row,el('p','Tap Play to watch. Tap Next for a new video.'));load()},
  music(pg){/* stems live in music/<song>/drums.mp3, bass.mp3, chords.mp3, tune.mp3. Replace a file to change the sound. */
   const S=['drums','bass','chords','tune'],W={drums:'Drums',bass:'Bass',chords:'Chords',tune:'Tune'};
   /* folder, name, style, stems on at the start, remix name, stems on in the remix, why */
   const M=[['amapiano',S,['drums','chords','tune'],'We took out the bass.'],
    ['moombahton',S,['drums','bass','chords'],'We took out the tune.'],
    ['indie_folk',['bass','chords','tune'],S,'We added drums.'],
    ['chicago_house',S,['bass','chords','tune'],'We took out the drums.'],
    ['jersey_club',S,['drums','bass'],'We took out the chords and the tune.'],
    ['whimsy',['bass','chords','tune'],S,'We added drums.']].map(([n,a,b,why])=>[n,n,'',a,n+' remix',b,why]);
   const now=el('p','No song is playing.'),rec=el('div','','rec'),mix=el('div','','stems');now.setAttribute('aria-live','polite');
   let cur=-1,on=new Set(),gains={},have=new Set(S);
   const same=a=>a.length===on.size&&a.every(k=>on.has(k));
   function show(){const m=M[cur];const name=same(m[3])?m[1]:same(m[5])?m[4]:'Your mix of '+m[1];
    now.textContent=on.size?`Playing: ${name}.`:'All parts are off. Turn one on.';
    mix.replaceChildren(el('h4','Add or take out parts'),...S.map(k=>{const b=btn(`${W[k]}: ${on.has(k)?'on':'off'}`,()=>{on.has(k)?on.delete(k):on.add(k);if(gains[k])gains[k].gain.value=on.has(k)?1:0;show();mix.querySelector(`[data-stem=${k}]`).focus()},'plain');b.dataset.stem=k;b.setAttribute('aria-pressed',on.has(k));b.disabled=!have.has(k);return b}));
    suggest()}
   function suggest(){const m=M[cur],back=!same(m[3]),want=back?m[3]:m[5],i=cur;
    rec.replaceChildren(el('h4','You may also like'),btn(`♪ ${back?m[1]:m[4]}`,()=>start(i,want),'plain'),el('p',`Why? It is made from the song you picked. ${back?'It is the first mix of this song.':m[6]}`))}
   async function start(i,parts){hush();cur=last=i;on=new Set(parts);gains={};have=new Set(S);show();
    try{const ctx=audio=new (window.AudioContext||window.webkitAudioContext)();
     const bufs=await Promise.all(S.map(async k=>{try{const r=await fetch(`music/${M[i][0]}/${k}.mp3`);if(!r.ok)return null;return await ctx.decodeAudioData(await r.arrayBuffer())}catch(e){return null}}));
     if(audio!==ctx)return;const got=bufs.filter(Boolean);have=new Set(S.filter((k,n)=>bufs[n]));
     if(!got.length){now.textContent='That song did not load. Tap it again.';return}
     const end=Math.min(...got.map(b=>b.duration)),t=ctx.currentTime+.1;show();
     S.forEach((k,n)=>{if(!bufs[n])return;const src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=bufs[n];src.loop=true;src.loopEnd=end;g.gain.value=on.has(k)?1:0;gains[k]=g;src.connect(g).connect(ctx.destination);src.start(t)})}
    catch(e){now.textContent='That song did not load. Tap it again.'}}
   pg.append(el('p','These are practice sounds. New music is coming.','small'),now);const list=el('div','','songs');M.forEach((m,i)=>list.append(btn(`♪ ${m[1]}`,()=>start(i,m[3]),'plain')));
   pg.append(list,mix,btn('Stop',()=>{hush();now.textContent='No song is playing.';mix.replaceChildren();rec.replaceChildren()},'plain'),rec)}};
 function see(){bar(2);const pg=el('div','','mini page arrive');pg.style.background=color;pg.append(el('h4',pages[pick][0]),el('p',pages[pick][1]));widget[pick](pg);
  const r=el('div','','choices');r.append(big('Get another page',choose),big('Change and save',change,'chip'));
  game.replaceChildren(el('p','You got the page. Nice work.'),pg,r)}
 function change(){hush();bar(3);const inp=el('input'),lab=el('label','New words for this page');inp.id=lab.htmlFor='newWords';inp.value=pages[pick][1];inp.maxLength=60;
  let next=color;
  const sw=el('div','','row');[['#f1e5b4','Yellow'],['#cfead6','Green'],['#d6def7','Blue'],['#f6d5dd','Pink']].forEach(([c,name])=>{const b=btn(name,()=>{next=c;[...sw.children].forEach(x=>x.setAttribute('aria-pressed',x===b));unsaved()});b.setAttribute('aria-pressed',c===next);sw.append(b)});
  const folder=el('div','','saved'),file=el('div','','saved-file'),words=el('p'),note=el('p','','clue');folder.append(el('b','Server folder'),file);file.append(el('small',`${pick}.html`),words);
  const show=()=>{words.textContent=pages[pick][1];file.style.background=color};
  const save=big('Save',()=>{pages[pick][1]=inp.value.trim()||pages[pick][1];color=next;show();file.classList.remove('flash');void file.offsetWidth;file.classList.add('flash');note.textContent='Saved. Look in the server folder. It has your changes.';send.hidden=false});
  const send=big('Send the new page',()=>travel(0),'chip');send.hidden=true;
  function unsaved(){note.textContent='Not saved yet. Tap Save.';send.hidden=true}
  inp.oninput=unsaved;show();note.textContent='Change the words or the color. Then tap Save.';note.setAttribute('aria-live','polite');
  game.replaceChildren(el('p','Now you work on the server.'),lab,inp,el('p','Page color'),sw,folder,note,save,send)}
 choose();}

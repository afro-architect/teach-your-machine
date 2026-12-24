const KEY="teachMachine.v1";
let S={};try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){};update()};

// Tabs
const tabs=[...document.querySelectorAll('[role=tab]')];
function show(t){tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});document.getElementById('cover').hidden=t.id!=='t-home';t.focus();window.scrollTo(0,0);if(t.id==='t-build')draw()}
tabs.forEach((t,i)=>{t.onclick=()=>show(t);t.onkeydown=e=>{let j=null;if(e.key==='ArrowRight')j=(i+1)%tabs.length;if(e.key==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;if(j!==null){e.preventDefault();show(tabs[j])}}});
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>show(document.getElementById(b.dataset.go)));

// Quizzes
const Q={
build:[["What is a model?",["A toy car","A rule that grows from examples","A kind of flower"],1,"Yes! A model is the rule the computer learns."],
["Why do we test with NEW examples?",["To see if it really learned","To make it slower","To make it pretty"],0,"Right! New examples show if it really learned."],
["Which one is the model?",["The watering steps","The plant that grows"],1,"Yes! The model is what grows from learning."]],
server:[["A server is like a…",["Toolshed where seeds are kept","Pillow","Shoe"],0,"Yes! You ask, and it sends things back."],
["What does localhost mean?",["Far away","This computer","The moon"],1,"Right! localhost means this computer."],
["How do you close the server?",["Yell at it","Close the terminal window","Turn off the lights"],1,"Yes! Closing the terminal window closes the toolshed."]],
train:[["Why do we keep a test bed?",["So the computer can't just remember answers","Because we lost them","To save paper"],0,"Yes! The test needs flowers it has never seen."],
["A model memorized every study flower. New flowers confuse it. This is…",["Just right","Too much remembering","Too little learning"],1,"Right! It remembered instead of learning the pattern."],
["A machine only practiced with thirsty basil. What might it do to a succulent?",["Give it too much water","Know just what to do","Turn it into basil"],0,"Yes! It needs to practice with dry-loving plants too."]],
bias:[["Robot only learned to pick red peppers. What happens with an orange pepper?",["It knows to pick it","It may not know to pick it","It turns red"],1,"Yes! It never learned about orange peppers."],
["How can we make a model more fair?",["Use fewer examples","Add examples of everyone and test with lots of people","Never test it"],1,"Right! Include everyone, then test."]]};
for(const L in Q){const box=document.getElementById('quiz-'+L);box.innerHTML='<h3>Quick check ✅</h3>';
Q[L].forEach(([q,opts,ans,yay],qi)=>{const id=L+'q'+qi;const d=document.createElement('div');d.className='q';
d.innerHTML=`<fieldset><legend>${qi+1}. ${q}</legend>${opts.map((o,oi)=>`<label><input type="radio" name="${id}" value="${oi}">${o}</label>`).join('')}</fieldset><p class="fb" aria-live="polite"></p>`;
const fb=d.querySelector('.fb');
d.querySelectorAll('input').forEach(r=>r.onchange=()=>{if(+r.value===ans){fb.textContent='🌼 '+yay;fb.className='fb ok';S[id]=true}else{fb.textContent='Not quite. Try again!';fb.className='fb no';S[id]=false}save()});
if(S[id]){d.querySelectorAll('input')[ans].checked=true;fb.textContent='🌼 '+yay;fb.className='fb ok'}
box.appendChild(d)})}

// Checkboxes
document.querySelectorAll('input[type=checkbox][data-l]').forEach(c=>{c.checked=!!S[c.id];c.onchange=()=>{S[c.id]=c.checked;save()}});

function update(){let all=0,done=0;
['build','server','train','bias'].forEach(L=>{const items=[...document.querySelectorAll(`input[data-l=${L}]`)].map(c=>c.id).concat(Q[L].map((_,i)=>L+'q'+i));
const d=items.filter(k=>S[k]).length;all+=items.length;done+=d;const p=Math.round(d/items.length*100);
const b=document.querySelector(`[data-bar=${L}]`);b.style.width=p+'%';b.parentElement.setAttribute('aria-valuenow',p)});
const p=Math.round(done/all*100);document.getElementById('barAll').style.width=p+'%';document.getElementById('barAll').parentElement.setAttribute('aria-valuenow',p);
document.getElementById('starTxt').textContent=`${done} of ${all} flowers so far.`+(done===all?' You did it all! 🎉':'')}
document.getElementById('reset').onclick=()=>{if(confirm('Start over? Your flowers will go away.')){S={};save();location.reload()}};
// Copy and send code (works by touch)
function oldCopy(text){const t=document.createElement('textarea');t.value=text;t.readOnly=true;t.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(t);t.select();t.setSelectionRange(0,text.length);let ok=false;try{ok=document.execCommand('copy')}catch(e){}t.remove();return ok}
document.querySelectorAll('.copy').forEach(copy=>{
const pre=copy.parentElement,code=copy.nextElementSibling,row=document.createElement('div'),msg=document.createElement('p');
row.className='coderow';msg.className='codemsg';msg.setAttribute('aria-live','polite');
copy.textContent='📋 Copy code';copy.className='btn alt copy';row.appendChild(copy);pre.after(row,msg);
const done=()=>{msg.textContent='Copied! ✔'};
const byHand=()=>{const r=document.createRange();r.selectNodeContents(code);const s=getSelection();s.removeAllRanges();s.addRange(r);msg.textContent='The code is picked. Now tap Copy in the little menu. No menu? Press and hold on the code.'};
const fallback=()=>oldCopy(code.textContent)?done():byHand();
copy.onclick=()=>{if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(code.textContent).then(done,fallback);else fallback()};
if(navigator.share){const send=document.createElement('button');send.className='btn alt';send.textContent='📤 Send code';
send.onclick=()=>navigator.share({title:'Code from Teach Your Machine!',text:code.textContent}).catch(err=>{if(err.name!=='AbortError')msg.textContent='Could not send. Try Copy code.'});row.appendChild(send)}
});

// Demo: logistic regression
const cv=document.getElementById('cv'),cx=cv.getContext('2d');let pts=[],col=1,w=[0,0,0],timer=null;
const cR=document.getElementById('cRed'),cB=document.getElementById('cBlue');
cR.onclick=()=>{col=1;cR.setAttribute('aria-pressed',true);cB.setAttribute('aria-pressed',false)};
cB.onclick=()=>{col=0;cB.setAttribute('aria-pressed',true);cR.setAttribute('aria-pressed',false)};
let speed=2;const rates=[0,.05,.3,2];
const spBtns=[...document.querySelectorAll('[data-speed]')];
spBtns.forEach(b=>b.onclick=()=>{speed=+b.dataset.speed;spBtns.forEach(x=>x.setAttribute('aria-pressed',x===b))});
const sig=z=>1/(1+Math.exp(-z));const pr=(x,y)=>sig(w[0]*x+w[1]*y+w[2]);
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect();pts.push([(e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1,col]);draw()});
function draw(){const W=cv.width,s=10;for(let i=0;i<W;i+=s)for(let j=0;j<W;j+=s){const p=pr(i/W*2-1,j/W*2-1);cx.fillStyle=(w[0]||w[1]||w[2])?(p>.5?'#f6c9c5':'#c9d8f6'):'#fff';cx.fillRect(i,j,s,s)}
pts.forEach(([x,y,c])=>{cx.beginPath();cx.arc((x+1)/2*W,(y+1)/2*W,11,0,7);cx.fillStyle=c?'#d6453d':'#2f6fd6';cx.fill();cx.lineWidth=3;cx.strokeStyle='#fff';cx.stroke()})}
document.getElementById('learn').onclick=()=>{if(pts.length<2||!pts.some(p=>p[2])||!pts.some(p=>!p[2])){document.getElementById('score').textContent='Add some red seeds AND some blue seeds first!';return}
clearInterval(timer);let n=0;timer=setInterval(()=>{const lr=rates[speed];for(let k=0;k<5;k++){let g=[0,0,0];pts.forEach(([x,y,c])=>{const e=pr(x,y)-c;g[0]+=e*x;g[1]+=e*y;g[2]+=e});w=w.map((v,i)=>v-lr*g[i]/pts.length*4)}
draw();const ok=pts.filter(([x,y,c])=>(pr(x,y)>.5)==c).length;document.getElementById('score').textContent=`The computer got ${ok} of ${pts.length} seeds right.`;if(++n>60)clearInterval(timer)},60)};
document.getElementById('clear').onclick=()=>{clearInterval(timer);pts=[];w=[0,0,0];document.getElementById('score').textContent='';draw()};
document.getElementById('sample').onclick=()=>{for(let i=0;i<8;i++){pts.push([-.6+Math.random()*.5,-.6+Math.random()*.6,1]);pts.push([.15+Math.random()*.5,0+Math.random()*.6,0])}draw()};
draw();update();

// Bias demo
const PEPPERS=[["red","#d6453d"],["orange","#f08a1d"],["yellow","#f2c81f"],["green","#4f9a32"],["purple","#6f3f9c"]];
const pepper=(c,n)=>`<svg viewBox="0 0 40 44" width="${n}" height="${n}" aria-hidden="true" style="vertical-align:middle;margin-right:6px"><path d="M9 12C1 15 3 30 9 38q5 6 11 1q6 5 11-1c6-8 8-23 0-26q-6-3-11 1q-5-4-11-1z" fill="${c}" stroke="#2b2b2b" stroke-width="2"/><path d="M20 13q-1-7 5-10" fill="none" stroke="#2f6b25" stroke-width="4" stroke-linecap="round"/></svg>`;
const chosen=new Set(["red"]);let learned=null;
const pick=document.getElementById('pick'),test=document.getElementById('test');
PEPPERS.forEach(([n,c])=>{const b=document.createElement('button');b.className='btn alt';b.setAttribute('aria-pressed',chosen.has(n));
b.innerHTML=`${pepper(c,30)}${n}`;
b.onclick=()=>{chosen.has(n)?chosen.delete(n):chosen.add(n);b.setAttribute('aria-pressed',chosen.has(n))};pick.appendChild(b)});
document.getElementById('teach').onclick=()=>{const m=document.getElementById('biasMsg');if(!chosen.size){m.textContent='Pick at least one pepper first!';return}
learned=new Set(chosen);test.innerHTML='';let ok=0;
PEPPERS.forEach(([n,c])=>{const y=learned.has(n);if(y)ok++;const d=document.createElement('div');d.className='card';d.style.cssText='margin:0;text-align:center;min-width:120px';
d.innerHTML=`${pepper(c,48)}<p style="margin:6px 0">${n} pepper</p><b style="color:${y?'var(--ok)':'var(--bad)'}">${y?'✔ Picked!':'✘ Left behind'}</b>`;test.appendChild(d)});
m.textContent=ok===PEPPERS.length?'Robot picked every pepper! You gave it fair examples. 🎉':`Robot picked ${ok} of ${PEPPERS.length} peppers. It only learned the colors you showed it.`};


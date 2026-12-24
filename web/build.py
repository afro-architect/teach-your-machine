# Builds index.html. Run from inside web/.
W=[('pair','browser','Browser','it asks','An app. You use it to see web pages.'),
('pair','server','Server','it sends','A computer that keeps web pages. It sends them out.'),
('net','internet','Internet','linked computers','Lots of computers that can talk to each other.'),
('net','web','Web','lots of pages','All the pages you can visit. It uses the internet.'),
('addr','url','Web address (URL)','where to go','What you type to find a page.'),
('addr','domain','Domain name','the site name','The name of a site. Like snacks.example.'),
('addr','ip','IP address','a number','A number that helps find a computer.'),
('addr','dns','DNS','a name book','It finds the number for a name.'),
('real','wifi','Wi-Fi','no wire','It links your device with no cord.'),
('real','router','Router','a helper box','A box that sends things the right way.'),
('real','datacenter','Data center','a big building','A place full of servers.'),
('real','cable','Undersea cable','a long wire','A wire under the sea. It links far lands.'),
('send','request','Request','to ask','Your browser asks, “May I see this page?”'),
('send','response','Response','to answer','The server answers back.'),
('send','packet','Packet','a small part','A small part of a big thing. The parts are sent, then put back.'),
('send','code','Code','page rules','Words that tell a page what to show and how to look.')]
TOPIC=[('pair','Ask and send'),('net','Internet'),('addr','Names'),('real','Real stuff'),('send','Parts')]
def card(t,b): return f'<div class="card"><h3>{t}</h3>{b}</div>'
bank=''.join(f'<button type="button" class="word" data-topic="{k}" data-go="{k}"><img src="img/{i}.jpg?v=2" width="360" height="360" alt="" loading="lazy"><b>{n}</b><em>{s}</em><span>{d}</span></button>' for k,i,n,s,d in W)
def pics(*n): return '<div class="pair">'+''.join(f'<img src="img/{x}.jpg?v=2" width="360" height="360" alt="">' for x in n)+'</div>'
MDN='<a href="https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works">MDN</a>'
CF='<a href="https://www.cloudflare.com/learning/network-layer/how-does-the-internet-work/">Cloudflare</a>'
ITU='<a href="https://www.itu.int/itu-d/reports/statistics/global-connectivity-report-2025/">ITU</a>'
P={}
S=lambda links:f'<p class="small">Grown-ups: facts from {links}.</p>'
P['home']=card('How do you get a web page?','<p>Think of a lunch shop. You ask for food. The cook finds it. Then it comes to you.</p><p>A web page works like that.</p><p>This is for play. What you type is not sent or saved.</p>')+f'''<div class="card"><h2>Word bank</h2><p>See a new word? Look here. Tap a card to learn more.</p><p><b>To find one word:</b></p><ol><li>Type it in the box.</li><li>Or tap a group.</li><li>Tap <b>Show all words</b> to go back.</li></ol><label for="find">Find a word</label><input type="text" id="find" autocomplete="off" placeholder="Type here"><div class="row" id="topics">{''.join(f'<button type="button" class="chip" data-f="{k}" aria-pressed="false">{n}</button>' for k,n in TOPIC)}</div><p id="found" aria-live="polite"></p><button type="button" class="btn alt" id="all">Show all words</button><div class="bank">{bank}</div></div>'''
P['pair']=card('The browser asks',pics('browser')+'<p>A <b>browser</b> is an app. You tell it what page you want. It asks for that page.</p>'+S(MDN))+card('The server sends',pics('server')+'<p>A <b>server</b> is a computer. It keeps web pages. When asked, it sends a page.</p>'+S(MDN))+card('Who does it?','<div id="quiz"></div>')
P['net']=card('The internet is like roads',pics('internet')+'<p>The <b>internet</b> links lots of computers. No one computer is the boss.</p>'+S(CF))+card('The web is like the shops',pics('web')+'<p>The <b>web</b> is made of pages. You go to them on the internet.</p><p>Games and email use the internet too.</p>')
P['addr']=card('Parts of a web address','<p>Tap each part.</p><div class="row url" id="url"></div><p class="fold" id="urlOut" aria-live="polite"></p>')+card('Find the number',pics('dns','ip')+'<p>We like names. Computers like numbers. <b>DNS</b> finds the number for a name.</p><p>Tap a name. These numbers are just for play.</p><div class="row" id="dns"></div><p class="fold" id="dnsOut" aria-live="polite">Tap a name.</p>'+S(MDN))
P['real']=card('The internet is real stuff',f'<p>It has boxes, wires and buildings. Tap each stop. Start at 1.</p><p>Long wires under the sea carry most of what goes from land to land.</p><div class="path" id="path"></div><div class="fold" id="pathOut" aria-live="polite">Tap stop 1.</div>'+S(f'{ITU} and {CF}'))+card('Stand up and play','<p>Make a line. One kid is the browser. Two kids are routers. One kid is the server.</p><ol><li>Draw a picture.</li><li>Cut it in 4 parts.</li><li>Number the parts.</li><li>Pass them down the line.</li><li>Put the picture back.</li></ol>')
P['send']=card('1. Ask for a page','<label for="addr">Pick a page</label><select id="addr"><option value="menu.html">https://snacks.example/menu.html</option><option value="hours.html">https://snacks.example/hours.html</option><option value="pizza.html">https://snacks.example/pizza.html</option></select><div class="row"><button type="button" class="btn" id="next">Next step</button><button type="button" class="btn alt" id="again">Start over</button></div><ol id="steps" aria-live="polite"></ol><div class="row" id="packs"></div>')+card('2. See the page','<div class="bar" id="bar">No page yet</div><iframe id="view" title="Play web page" sandbox></iframe>')+card('3. Change the page','<p>This is the menu on the server. Change the words or the color. Tap <b>Save</b>. Then ask for the menu again.</p><p>The marks like &lt;p&gt; are code. Keep them. Change the words between them.</p><label for="html">Words on the page</label><textarea id="html" rows="5" spellcheck="false"></textarea><label for="color">Page color</label><select id="color"><option value="#fff3d6">Yellow</option><option value="#dff3e4">Green</option><option value="#e3e9ff">Blue</option><option value="#ffe1e6">Pink</option></select><p class="small" id="css"></p><button type="button" class="btn" id="save">Save</button><p id="saved" aria-live="polite"></p>')
tabs=[('home','Start'),('pair','Ask &amp; Send'),('net','Internet'),('addr','Addresses'),('real','Real Stuff'),('send','Try It')]
nav=''.join(f'<button type="button" id="t-{k}" data-tab="{k}" aria-pressed="{str(k=="home").lower()}">{n}</button>' for k,n in tabs)
main=''.join(f'<section id="p-{k}" aria-label="{n}"{"" if k=="home" else " hidden"}>{P[k]}</section>' for k,n in tabs)
open('index.html','w').write(f'<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="color-scheme" content="dark"><meta name="viewport" content="width=device-width, initial-scale=1"><title>How the Web Works</title><link rel="stylesheet" href="web.css?v=2"></head><body><header><h1>How the Web Works</h1><p>You ask. A computer sends. You see it.</p></header><nav aria-label="Lessons">{nav}</nav><main>{main}</main><script src="web.js?v=2"></script></body></html>')

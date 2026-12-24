# Builds index.html and worksheets.html from the same station list. Run from inside codelab/.
import html
e=html.escape
MDN=lambda u,t:f'<a href="https://developer.mozilla.org/en-US/docs/{u}">{t}</a>'
PY='<a href="https://docs.python.org/3/tutorial/datastructures.html">Python docs</a>'
def c(parts): return '<code class="code">'+''.join('<br>' if k=='n' else f'<span class="c-{k}">{e(t)}</span>' for k,t in parts)+'</code>'
ST=[
dict(k='simon',n='Simon Says',sub='Tags and selectors',col='#ff6b6b',img='simon',alt='Four kids play Simon Says.',
 idea='Code is like a game of Simon Says. The computer does just what the code says, right where it says.',
 learn=['A <b>tag</b> marks where a part starts and where it stops.','A <b>selector</b> says which parts should listen.','An <b>event</b> says when to do a task, like “when you tap.”'],
 syntax=[c([('b','<button>'),('g','Jump'),('r','</button>')]),'<p><b class="c-b">&lt;button&gt;</b> starts the button. <b class="c-r">&lt;/button&gt;</b> stops it. The / means stop. Some tags, like &lt;img&gt;, stand alone.</p>'],
 src=[MDN('Glossary/Tag','MDN: tags'),MDN('Web/CSS/CSS_selectors','MDN: selectors')],
 paper=('Play Code Says','<p>One kid is the coder. The rest are computers. Act only between a start card and a stop card.</p><div class="cut"><span>&lt;clap&gt;</span><span>&lt;/clap&gt;</span><span>&lt;hop&gt;</span><span>&lt;/hop&gt;</span><span>&lt;spin&gt;</span><span>&lt;/spin&gt;</span></div><p>Cut out the cards. These are pretend tags for play. Now add a selector: “Only kids with laces, hop.”</p><p>Write your own rule:</p><p>When ______________, everyone with ______________ will ______________.</p>')),
dict(k='parts',n='Shop Window',sub='Parts you can see',col='#f0c93b',img='shop',alt='Two kids design sneakers in a workshop with a helper robot.',
 idea='A web page is made of parts. You can see them and use them. These are called UI parts. UI means user interface.',
 learn=['<b>Heading</b>: a big title.','<b>Text</b>: words to read.','<b>Image</b>: a picture.','<b>Button</b>: tap it to do a task.','<b>Link</b>: tap it to go to a page.','<b>Input box</b>: a place to type.'],
 syntax=[c([('b','<h1>'),('g','Shoe Shop'),('r','</h1>'),('n',''),('b','<a '),('p','href'),('r','='),('o','"/sizes"'),('b','>'),('g','Sizes'),('r','</a>')]),'<p>The tag name tells what kind of part it is. <b>h1</b> is a big heading. <b>a</b> is a link.</p>'],
 src=[MDN('Glossary/UI','MDN: UI'),MDN('Web/HTML','MDN: HTML')],
 paper=('Label the shop page','<div class="mock"><p class="big">Shoe Shop</p><p>New shoes are here.</p><div class="box">( picture of a shoe )</div><p><span class="box">Buy</span> &nbsp; <u>See sizes</u></p><p><span class="box">Type your name</span></p></div><p>Write a word next to each part: heading, text, image, button, link, input box.</p>')),
dict(k='html',n='Box Bench',sub='HTML: what is there',col='#6ea8ff',img='html',alt='A shoe box holds sneaker parts in order.',
 idea='HTML is like packing a shoe box. It says what is in the box and in what order.',
 learn=['HTML names each part of a page.','Parts show up in the order you write them.'],
 syntax=[c([('b','<h1>'),('g','My Shoe'),('r','</h1>'),('n',''),('b','<p>'),('g','It is fast.'),('r','</p>')]),'<p>Most parts look like this: start tag, words, stop tag.</p>'],
 src=[MDN('Web/HTML','MDN: HTML')],
 paper=('Pack the box','<p>Cut out the strips. Put them in order on a sheet. Glue or hold them. Read your page from top to bottom.</p><div class="cut wide"><span>&lt;h1&gt;My Shoe&lt;/h1&gt;</span><span>&lt;img src="shoe.png" alt="A red shoe"&gt;</span><span>&lt;p&gt;It is fast.&lt;/p&gt;</span><span>&lt;button&gt;Buy&lt;/button&gt;</span></div><p>Draw what your page shows:</p><div class="draw"></div>')),
dict(k='css',n='Paint Table',sub='CSS: how it looks',col='#b48cff',img='css',alt='A kid paints a sneaker and picks new laces.',
 idea='CSS is like painting the shoe. It changes how a part looks. It does not change what the part is.',
 learn=['CSS picks a part with a selector.','Then it says what to change, and the new value.'],
 syntax=[c([('b','.shoe'),('y',' {'),('n',''),('p','  background'),('r',': '),('o','red'),('y',';'),('n',''),('p','  border-radius'),('r',': '),('o','20px'),('y',';'),('n',''),('y','}')]),'<p><b class="c-b">.shoe</b> picks the parts. <b class="c-y">{ }</b> holds the rules. Each rule is <b class="c-p">what</b><b class="c-r">:</b> <b class="c-o">value</b><b class="c-y">;</b></p>'],
 src=[MDN('Web/CSS','MDN: CSS')],
 paper=('Paint by code','<p>Read the code. Then color the shoes to match. A dot picks every shoe with that name.</p><pre>.fast { color: blue; }\n.hike { color: green; }</pre><div class="shoes"><span>fast</span><span>hike</span><span>fast</span><span>hike</span></div><p>Write a new rule: .________ { color: ________; }</p>')),
dict(k='js',n='Light Floor',sub='JavaScript: what it does',col='#ffa94d',img='js',alt='A kid stomps and the sneakers light up.',
 idea='JavaScript is like light-up soles. You step, and something happens.',
 learn=['JavaScript waits for an event, like a tap.','Then it does the task inside the { } marks.'],
 syntax=[c([('p','shoe'),('b','.addEventListener('),('o','"click"'),('r',', '),('b','() => '),('y','{'),('n',''),('p','  shoe'),('b','.textContent '),('r','= '),('g','"Flash!"'),('y',';'),('n',''),('y','}'),('b',')'),('y',';')]),'<p>Read it like this: when the shoe is clicked, change its words to Flash!</p>'],
 src=[MDN('Web/API/EventTarget/addEventListener','MDN: events')],
 paper=('When and do','<p>Cut out the cards. Pick one WHEN card and one DO card. A partner acts it out.</p><div class="cut"><span>WHEN tap</span><span>WHEN stomp</span><span>WHEN clap</span><span>DO flash hands</span><span>DO hop</span><span>DO say hi</span></div><p>Draw your light-up shoe before and after:</p><div class="draw two"></div>')),
dict(k='python',n='Stock Room',sub='Python: stash and get',col='#3ddc84',img='python',alt='A helper robot takes a shoe box from a shelf.',
 idea='Python is like a stock room helper. It can keep a list, add to it, and get things back. On websites, it often works on the server, out of sight.',
 learn=['A <b>list</b> keeps things in order, inside [ ].','Python starts counting at 0.','Spaces at the start of a line matter.'],
 syntax=[c([('p','shelf'),('r',' = '),('y','['),('g','"red"'),('y',', '),('g','"blue"'),('y',']'),('n',''),('p','shelf'),('b','.append('),('g','"gold"'),('r',')'),('n',''),('b','for '),('p','shoe '),('b','in '),('p','shelf'),('r',':'),('n',''),('b','    print('),('p','shoe'),('r',')')]),'<p><b>append</b> adds to the end. <b>for</b> goes through the list, one shoe at a time. <b>print</b> shows it.</p>'],
 src=[PY],
 paper=('Run the stock room','<p>Make four boxes from paper. Number them 0, 1, 2, 3. One kid is Python. Another reads the orders.</p><pre>shelf = ["red", "blue"]\nshelf.append("gold")\nprint(shelf[0])\nprint(shelf[2])</pre><div class="slots"><span>0</span><span>1</span><span>2</span><span>3</span></div><p>What does Python say? ____________ and ____________</p><p class="ans">Answer: red and gold.</p>')),
]
DEF='Code is a set of steps a computer can follow. People type the steps in a file, like a sheet in a folder. The computer reads the steps and does them.'
def src(s): return '<p class="small">Grown-ups: facts from '+' and '.join(s)+'.</p>'
PLAY={
'simon':'<h3>Who should jump?</h3><p>Tap a selector. Only the parts it picks will jump.</p><div class="row" id="sel"></div><div class="rack" id="rack"></div><p id="selOut" aria-live="polite"></p><h3>Start and stop</h3><p>Make a button. Tap the start tag, then the stop tag.</p><div class="row" id="tags"></div><div class="stage" id="tagOut" aria-live="polite">Jump</div>',
'parts':'<h3>Tap a part</h3><div class="shop" id="shop"><h4 data-p="Heading|h1">Shoe Shop</h4><p data-p="Text|p">New shoes are here.</p><img data-p="Image|img" src="img/css.jpg" alt="A painted sneaker" width="720" height="720"><button type="button" data-p="Button|button">Buy</button><a href="#" data-p="Link|a">See sizes</a><input data-p="Input box|input" aria-label="Your name" placeholder="Type your name"></div><p class="out" id="partOut" aria-live="polite">Tap a part to learn its name.</p>',
'html':'<h3>Pack your box</h3><p>Tap parts to add them. Watch the code and the page.</p><div class="row" id="add"></div><button type="button" class="btn alt" id="clear">Empty the box</button><pre class="code" id="htmlCode" aria-live="polite"></pre><div class="stage page" id="htmlView"></div>',
'css':'<h3>Paint your part</h3><div class="row pick" id="paint"></div><pre class="code" id="cssCode" aria-live="polite"></pre><div class="stage"><div id="shoe" class="shoe">My shoe</div></div>',
'js':'<h3>Make it light up</h3><label for="when">When</label><select id="when"><option value="click">you tap once</option><option value="dblclick">you tap two times fast</option></select><label for="do">Do this</label><select id="do"><option value="flash">flash</option><option value="hop">hop</option><option value="hi">say hi</option></select><pre class="code" id="jsCode" aria-live="polite"></pre><div class="stage"><button type="button" id="lamp" class="shoe">My shoe</button></div>',
'python':'<h3>Stash and get</h3><p>This is a play copy of Python.</p><div class="row" id="stash"></div><div class="row"><button type="button" class="btn alt" id="getFirst">Get box 0</button><button type="button" class="btn alt" id="loop">Show each shoe</button><button type="button" class="btn alt" id="reset">Start over</button></div><div class="shelf" id="shelf"></div><pre class="code" id="pyCode" aria-live="polite"></pre><pre class="term" id="pyOut" aria-live="polite"></pre>'}
rooms=''.join(f'<button type="button" class="room r-{s["k"]}" data-go="{s["k"]}" style="--room:{s["col"]}"><span class="num">{i}</span><b>{s["n"]}</b><small>{s["sub"]}</small></button>' for i,s in enumerate(ST,1))
KEY='<details class="key"><summary>Color key for code</summary><ul><li class="c-b">Blue: opens or names</li><li class="c-g">Green: words</li><li class="c-r">Red: closes, or a mark like : and =</li><li class="c-p">Purple: what to change</li><li class="c-o">Orange: the value</li><li class="c-y">Yellow: holds it in</li></ul></details>'
home=f'''<section id="p-home" aria-label="Workshop map"><article class="define"><img src="img/define.jpg" width="720" height="720" alt="A robot follows steps from a folder to build a tower."><div><h2>What is code?</h2><p>{DEF}</p></div></article>
<h2>Workshop map</h2><p>This is a sneaker workshop. Start at room 1. Tap a room to go in.</p><div class="plan">{rooms}<a class="room r-paper" href="worksheets.html" style="--room:#e8f1ea"><span class="num">✂</span><b>Paper Table</b><small>No computer needed</small></a></div>{KEY}<p class="small">This is for play. What you type is not sent or saved.</p></section>'''
secs=''
for i,s in enumerate(ST,1):
    secs+=f'<section id="p-{s["k"]}" aria-label="{s["n"]}" hidden style="--room:{s["col"]}"><p class="tag">Room {i} · {s["sub"]}</p><h2 tabindex="-1">{s["n"]}</h2><img class="hero" src="img/{s["img"]}.jpg" width="720" height="720" alt="{s["alt"]}"><p class="idea">{s["idea"]}</p><ul class="learn">{"".join(f"<li>{x}</li>" for x in s["learn"])}</ul><div class="slip"><h3>How it is written</h3>{"".join(s["syntax"])}</div><div class="play">{PLAY[s["k"]]}</div>{src(s["src"])}</section>'
HEAD=lambda t,css:f'<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{t}</title><link rel="stylesheet" href="{css}"></head>'
open('index.html','w').write(HEAD('How Code Works','code.css?v=2')+f'<body><header><h1>How Code Works</h1><p>The sneaker workshop</p></header><main>{home}{secs}</main><nav id="dock" hidden aria-label="Rooms"><button type="button" id="back">Back</button><button type="button" data-go="home">Map</button><button type="button" id="fwd">Next</button></nav><script src="code.js?v=1"></script></body></html>')
sheets=f'<div class="sheet"><h1>How Code Works</h1><p class="name">Name: ____________________</p><h2>What is code?</h2><p>{DEF}</p><p>Write 3 steps to tie a shoe. A partner follows just what you wrote.</p><ol class="lines"><li></li><li></li><li></li></ol></div>'
for i,s in enumerate(ST,1):
    t,body=s['paper']
    sheets+=f'<div class="sheet"><p>Room {i} · {s["sub"]}</p><h2>{t}</h2><p>{s["idea"]}</p>{body}</div>'
open('worksheets.html','w').write(HEAD('How Code Works: paper activities','paper.css?v=1')+f'<body><div class="tools"><a href="index.html">Back to the workshop</a> <a href="how-code-works-worksheets.pdf">Get the PDF</a> <button type="button" onclick="print()">Print</button></div>{sheets}<p class="tools">Grown-ups: facts from {MDN("Web","MDN Web Docs")} and {PY}.</p></body></html>')

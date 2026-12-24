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
 syntax=[c([('b','<button>'),('g','Beep'),('r','</button>')]),'<p><b class="c-b">&lt;button&gt;</b> starts the button. <b class="c-r">&lt;/button&gt;</b> stops it. The / means stop. Some tags, like &lt;img&gt;, stand alone.</p>'],
 src=[MDN('Glossary/Tag','MDN: tags'),MDN('Web/CSS/CSS_selectors','MDN: selectors')],
 paper=('Play Code Says','<p>One kid is the coder. The rest are bots. Move only between a start card and a stop card.</p><div class="cut"><span>&lt;wave&gt;</span><span>&lt;/wave&gt;</span><span>&lt;step&gt;</span><span>&lt;/step&gt;</span><span>&lt;spin&gt;</span><span>&lt;/spin&gt;</span></div><p>Cut out the cards. These are pretend tags for play. Now add a selector: “Only bots with hats, step.”</p><p>Write your own rule:</p><p>When ______________, every bot with ______________ will ______________.</p>')),
dict(k='parts',n='Shop Window',sub='Parts you can see',col='#f0c93b',img='bshop',alt='Two kids pick robot parts in a bot store.',
 idea='The store has a web page. A web page is made of parts you can see and use. These are called UI parts. UI means user interface.',
 learn=['<b>Heading</b>: a big title.','<b>Text</b>: words to read.','<b>Image</b>: a picture.','<b>Button</b>: tap it to do a task.','<b>Link</b>: tap it to go to a page.','<b>Input box</b>: a place to type.'],
 syntax=[c([('b','<h1>'),('g','Bot Store'),('r','</h1>'),('n',''),('b','<a '),('p','href'),('r','='),('o','"/parts"'),('b','>'),('g','Parts'),('r','</a>')]),'<p>The tag name tells what kind of part it is. <b>h1</b> is a big heading. <b>a</b> is a link.</p>'],
 src=[MDN('Glossary/UI','MDN: UI'),MDN('Web/HTML','MDN: HTML')],
 paper=('Label the store page','<div class="mock"><p class="big">Bot Store</p><p>Build your own bot.</p><div class="box">( picture of a bot )</div><p><span class="box">Buy</span> &nbsp; <u>See parts</u></p><p><span class="box">Name your bot</span></p></div><p>Write a word next to each part: heading, text, image, button, link, input box.</p>')),
dict(k='html',n='Build Table',sub='HTML: how it is put together',col='#6ea8ff',img='bhtml',alt='Hands snap a block robot together in order.',
 idea='HTML is like the build steps for a block bot. It says which blocks there are, what fits inside what, and in what order.',
 learn=['HTML names each part.','Parts can fit inside other parts.','Parts show up in the order you write them.'],
 syntax=[c([('b','<div '),('p','class'),('r','='),('o','"bot"'),('b','>'),('n',''),('b','  <div '),('p','class'),('r','='),('o','"head"'),('b','>'),('r','</div>'),('n',''),('r','</div>')]),'<p>The head block is inside the bot. A <b>div</b> is a box that holds things.</p>'],
 src=[MDN('Web/HTML','MDN: HTML')],
 paper=('Snap it together','<p>Cut out the strips. Put them in order. Then stack real or paper blocks the same way.</p><div class="cut wide"><span>&lt;div class="bot"&gt;</span><span>&lt;div class="head"&gt;&lt;/div&gt;</span><span>&lt;div class="body"&gt;&lt;/div&gt;</span><span>&lt;div class="wheels"&gt;&lt;/div&gt;</span><span>&lt;/div&gt;</span></div><p>Draw the bot you built:</p><div class="draw"></div>')),
dict(k='css',n='Color Lab',sub='CSS: colors and style',col='#b48cff',img='bcss',alt='A kid sorts robot block parts by color.',
 idea='CSS picks the colors and style of the kit of parts. It changes how the bot looks, not what blocks it has.',
 learn=['CSS picks parts with a selector.','Then it says what to change, and the new value.'],
 syntax=[c([('b','.block'),('y',' {'),('n',''),('p','  background'),('r',': '),('o','red'),('y',';'),('n',''),('p','  border-radius'),('r',': '),('o','8px'),('y',';'),('n',''),('y','}')]),'<p><b class="c-b">.block</b> picks the parts. <b class="c-y">{ }</b> holds the rules. Each rule is <b class="c-p">what</b><b class="c-r">:</b> <b class="c-o">value</b><b class="c-y">;</b></p>'],
 src=[MDN('Web/CSS','MDN: CSS')],
 paper=('Color the kit','<p>Read the code. Then color the blocks to match. A dot picks every block with that name.</p><pre>.head { color: blue; }\n.wheel { color: green; }</pre><div class="shoes"><span>head</span><span>wheel</span><span>head</span><span>wheel</span></div><p>Write a new rule: .________ { color: ________; }</p>')),
dict(k='js',n='Move Floor',sub='JavaScript: make it move',col='#ffa94d',img='bjs',alt='A kid watches her block robot wave and roll.',
 idea='JavaScript makes the bot move. You snap code blocks in a row. The bot does them in order.',
 learn=['JavaScript waits for an event, like a tap.','Then it does the tasks inside the { } marks, one by one.'],
 syntax=[c([('p','start'),('b','.addEventListener('),('o','"click"'),('r',', '),('b','() => '),('y','{'),('n',''),('p','  wave'),('b','()'),('y',';'),('n',''),('y','}'),('b',')'),('y',';')]),'<p>Read it like this: when start is clicked, wave. <b>wave()</b> is a task we made for this bot.</p>'],
 src=[MDN('Web/API/EventTarget/addEventListener','MDN: events')],
 paper=('Code the move','<p>Cut out the blocks. Line up three or more. One kid is the bot and does them in order.</p><div class="cut"><span>WHEN tap</span><span>wave</span><span>step</span><span>spin</span><span>blink</span><span>stop</span></div><p>Draw your bot before and after:</p><div class="draw two"></div>')),
dict(k='python',n='Stock Room',sub='Python: run the stock',col='#3ddc84',img='bpython',alt='A helper robot pulls a bin of parts from a shelf.',
 idea='Python runs the stock room. It can keep a list of parts, add to it, and get things back. On websites, it often works on the server, out of sight.',
 learn=['A <b>list</b> keeps things in order, inside [ ].','Python starts counting at 0.','Spaces at the start of a line matter.'],
 syntax=[c([('p','shelf'),('r',' = '),('y','['),('g','"head"'),('y',', '),('g','"arm"'),('y',']'),('n',''),('p','shelf'),('b','.append('),('g','"wheel"'),('r',')'),('n',''),('b','for '),('p','part '),('b','in '),('p','shelf'),('r',':'),('n',''),('b','    print('),('p','part'),('r',')')]),'<p><b>append</b> adds to the end. <b>for</b> goes through the list, one part at a time. <b>print</b> shows it.</p>'],
 src=[PY],
 paper=('Run the stock room','<p>Make four bins from paper. Number them 0, 1, 2, 3. One kid is Python. Another reads the orders.</p><pre>shelf = ["head", "arm"]\nshelf.append("wheel")\nprint(shelf[0])\nprint(shelf[2])</pre><div class="slots"><span>0</span><span>1</span><span>2</span><span>3</span></div><p>What does Python say? ____________ and ____________</p><p class="ans">Answer: head and wheel.</p>')),
]
DEF='Code is a set of steps a computer can follow. People type the steps in a file, like a sheet in a folder. The computer reads the steps and does them.'
def src(s): return '<p class="small">Grown-ups: facts from '+' and '.join(s)+'.</p>'
PLAY={
'simon':'<h3>Which bots should jump?</h3><p>Tap a selector. Only the bots it picks will jump.</p><div class="row" id="sel"></div><div class="rack" id="rack"></div><p id="selOut" aria-live="polite"></p><h3>Start and stop</h3><p>Make a button. Tap the start tag, then the stop tag.</p><div class="row" id="tags"></div><div class="stage" id="tagOut" aria-live="polite">Beep</div>',
'parts':'<h3>Tap a part</h3><div class="shop" id="shop"><h4 data-p="Heading|h1">Bot Store</h4><p data-p="Text|p">Build your own bot.</p><img data-p="Image|img" src="img/bshop.jpg" alt="A bot store" width="720" height="720"><button type="button" data-p="Button|button">Buy</button><a href="#" data-p="Link|a">See parts</a><input data-p="Input box|input" aria-label="Bot name" placeholder="Name your bot"></div><p class="out" id="partOut" aria-live="polite">Tap a part to learn its name.</p>',
'html':'<h3>Build your bot</h3><p>Tap blocks to snap them on. Try the wheels first. What happens?</p><div class="row" id="add"></div><button type="button" class="btn alt" id="clear">Take it apart</button><pre class="code" id="htmlCode" aria-live="polite"></pre><div class="stage" id="htmlView"></div>',
'css':'<h3>Style your kit</h3><div class="row pick" id="paint"></div><pre class="code" id="cssCode" aria-live="polite"></pre><div class="stage" id="cssView"></div>',
'js':'<h3>Snap code blocks</h3><p>Tap blocks in the order you want. Then tap Run.</p><div class="row" id="moves"></div><div class="row prog" id="prog" aria-live="polite"></div><div class="row"><button type="button" class="btn" id="run">Run</button><button type="button" class="btn alt" id="wipe">Start over</button></div><div class="stage" id="jsView"></div><pre class="code" id="jsCode"></pre>',
'python':'<h3>Stash and get</h3><p>This is a play copy of Python.</p><div class="row" id="stash"></div><div class="row"><button type="button" class="btn alt" id="getFirst">Get bin 0</button><button type="button" class="btn alt" id="loop">Show each part</button><button type="button" class="btn alt" id="reset">Start over</button></div><div class="shelf" id="shelf"></div><pre class="code" id="pyCode" aria-live="polite"></pre><pre class="term" id="pyOut" aria-live="polite"></pre>'}
rooms=''.join(f'<button type="button" class="room r-{s["k"]}" data-go="{s["k"]}" style="--room:{s["col"]}"><span class="num">{i}</span><b>{s["n"]}</b><small>{s["sub"]}</small></button>' for i,s in enumerate(ST,1))
KEY='<details class="key"><summary>Color key for code</summary><ul><li class="c-b">Blue: opens or names</li><li class="c-g">Green: words</li><li class="c-r">Red: closes, or a mark like : and =</li><li class="c-p">Purple: what to change</li><li class="c-o">Orange: the value</li><li class="c-y">Yellow: holds it in</li></ul></details>'
home=f'''<section id="p-home" aria-label="Store map"><article class="define"><img src="img/define.jpg" width="720" height="720" alt="A robot follows steps from a folder to build a tower."><div><h2>What is code?</h2><p>{DEF}</p></div></article>
<h2>Store map</h2><p>This is the Build a Bot Store. Start at room 1. Tap a room to go in.</p><div class="plan">{rooms}<a class="room r-paper" href="worksheets.html" style="--room:#e8f1ea"><span class="num">✂</span><b>Paper Table</b><small>No computer needed</small></a></div>{KEY}<p class="small">This is for play. What you type is not sent or saved.</p></section>'''
secs=''
for i,s in enumerate(ST,1):
    secs+=f'<section id="p-{s["k"]}" aria-label="{s["n"]}" hidden style="--room:{s["col"]}"><p class="tag">Room {i} · {s["sub"]}</p><h2 tabindex="-1">{s["n"]}</h2><img class="hero" src="img/{s["img"]}.jpg" width="720" height="720" alt="{s["alt"]}"><p class="idea">{s["idea"]}</p><ul class="learn">{"".join(f"<li>{x}</li>" for x in s["learn"])}</ul><div class="slip"><h3>How it is written</h3>{"".join(s["syntax"])}</div><div class="play">{PLAY[s["k"]]}</div>{src(s["src"])}</section>'
HEAD=lambda t,css:f'<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{t}</title><link rel="stylesheet" href="{css}"></head>'
open('index.html','w').write(HEAD('How Code Works','code.css?v=3')+f'<body><header><h1>How Code Works</h1><p>Build a Bot Store</p></header><main>{home}{secs}</main><nav id="dock" hidden aria-label="Rooms"><button type="button" id="back">Back</button><button type="button" data-go="home">Map</button><button type="button" id="fwd">Next</button></nav><script src="code.js?v=2"></script></body></html>')
sheets=f'<div class="sheet"><h1>How Code Works</h1><p class="name">Name: ____________________</p><h2>What is code?</h2><p>{DEF}</p><p>Write 3 steps to stack three blocks. A partner follows just what you wrote.</p><ol class="lines"><li></li><li></li><li></li></ol></div>'
for i,s in enumerate(ST,1):
    t,body=s['paper']
    sheets+=f'<div class="sheet"><p>Room {i} · {s["sub"]}</p><h2>{t}</h2><p>{s["idea"]}</p>{body}</div>'
open('worksheets.html','w').write(HEAD('How Code Works: paper activities','paper.css?v=1')+f'<body><div class="tools"><a href="index.html">Back to the store</a> <a href="how-code-works-worksheets.pdf">Get the PDF</a> <button type="button" onclick="print()">Print</button></div>{sheets}<p class="tools">Grown-ups: facts from {MDN("Web","MDN Web Docs")} and {PY}.</p></body></html>')

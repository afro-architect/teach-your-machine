# Builds index.html and worksheets.html from the same station list. Run from inside codelab/.
import html
e=html.escape
MDN=lambda u,t:f'<a href="https://developer.mozilla.org/en-US/docs/{u}">{t}</a>'
PY='<a href="https://docs.python.org/3/tutorial/datastructures.html">Python docs</a>'
def c(parts): return '<code class="code">'+''.join('<br>' if k=='n' else f'<span class="c-{k}">{e(t)}</span>' for k,t in parts)+'</code>'
def wireframe():
    o=['<svg class="wire" viewBox="0 0 720 690" role="img" aria-label="A store web page drawn as a wireframe, with numbered blank lines for each part">',
       '<defs><pattern id="h" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="14" stroke="#000" stroke-width="1.5"/></pattern></defs>']
    def r(x,y,w,h,fill="#fff",rx=8,extra=""): o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="#000" stroke-width="2" {extra}/>')
    def t(x,y,txt,size=18,w=400,anchor="start",extra=""): o.append(f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{w}" text-anchor="{anchor}" {extra}>{txt}</text>')
    def ln(x1,y1,x2,y2,extra=""): o.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#000" stroke-width="2" {extra}/>')
    def blank(n,y,end): t(0,y+6,f"{n}.",18,700); ln(34,y+8,142,y+8); ln(146,y,end,y,'stroke-dasharray="4 4"'); o.append(f'<circle cx="{end}" cy="{y}" r="4"/>')
    r(170,2,440,686,rx=14); ln(170,44,610,44)
    for x in (190,208,226): o.append(f'<circle cx="{x}" cy="23" r="6" fill="#fff" stroke="#000" stroke-width="2"/>')
    t(244,29,"‹ › ↻",18); r(312,12,280,22)
    r(188,56,36,30); t(236,78,"Bot Store",20,700); ln(170,98,610,98)
    for x,w in ((204,"Home"),(284,"Bots"),(364,"Parts"),(444,"Help")): t(x,123,w,16,700)
    ln(170,136,610,136)
    r(184,146,412,166,extra='stroke-dasharray="7 5"')
    t(390,186,"Build your own bot",28,800,"middle")
    t(390,220,"Pick a face, a chest and wheels.",17,400,"middle"); t(390,242,"Then snap them together.",17,400,"middle")
    r(330,260,120,38,"#000"); t(390,285,"Start",18,700,"middle",'fill="#fff"')
    r(230,324,320,108,"url(#h)"); t(390,452,"Our newest bot, Zip.",14,400,"middle",'font-style="italic"')
    for x in (184,325,466):
        r(x,466,130,86); r(x+10,476,110,36,"url(#h)",4); ln(x+10,528,x+100,528); ln(x+10,540,x+72,540)
    t(390,580,"See all parts",18,700,"middle",'text-decoration="underline"')
    r(250,598,280,34,rx=4); t(264,621,"Name your bot |",16)
    ln(170,646,610,646); t(310,673,"Email",15); t(372,673,"Hours",15); t(436,673,"Map",15)
    for n,y,end in ((1,71,188),(2,117,184),(3,178,252),(4,230,262),(5,279,330),(6,378,230),(7,447,310),(8,509,184),(9,574,325),(10,615,250),(11,668,300)): blank(n,y,end)
    o.append('<path d="M602 148 h12 v162 h-12" fill="none" stroke="#000" stroke-width="2"/>'); ln(614,229,628,229)
    t(628,218,"12.",18,700); ln(628,250,720,250)
    o.append('</svg>')
    return "".join(o)
def icon(body): return f'<svg viewBox="0 0 48 32" aria-hidden="true"><g fill="none" stroke="#000" stroke-width="2">{body}</g></svg>'
BANK=[('Header','the top, with the name','<rect x="1" y="1" width="46" height="30"/><path d="M1 11h46"/><rect x="5" y="4" width="8" height="4" fill="#000"/>'),
('Navigation','a row of places to go','<rect x="1" y="9" width="46" height="14"/><path d="M5 16h8M17 16h8M29 16h8"/>'),
('Heading','a big title','<path d="M4 12h40" stroke-width="7"/><path d="M4 24h24"/>'),
('Text','words to read','<path d="M4 8h40M4 16h40M4 24h26"/>'),
('Button','tap it to do a task','<rect x="8" y="8" width="32" height="16" rx="5" fill="#000"/>'),
('Image','a picture','<rect x="3" y="2" width="42" height="28"/><path d="M6 27l12-13 9 9 6-6 10 10"/><circle cx="34" cy="9" r="3"/>'),
('Caption','a few words about a picture','<rect x="8" y="1" width="32" height="19"/><path d="M12 27h24" stroke-dasharray="6 2"/>'),
('Cards','small boxes in a set','<rect x="1" y="6" width="13" height="20"/><rect x="18" y="6" width="13" height="20"/><rect x="35" y="6" width="12" height="20"/>'),
('Link','tap it to go to a page','<path d="M6 14h36" stroke-width="5"/><path d="M6 23h36"/>'),
('Input box','a place to type','<rect x="3" y="7" width="42" height="18"/><path d="M10 11v10"/>'),
('Footer','the bottom of the page','<rect x="1" y="1" width="46" height="30"/><path d="M1 21h46M12 26h24"/>'),
('Hero section','the big welcome area','<rect x="2" y="2" width="44" height="28" stroke-dasharray="5 3"/><path d="M12 10h24" stroke-width="4"/><path d="M15 17h18"/><rect x="18" y="21" width="12" height="5" fill="#000"/>')]
LABEL=('<p><b>Write a word from the word bank on each line.</b></p>'+wireframe()+'<h3>Word bank</h3><div class="bank">'+
 "".join(f'<div>{icon(i)}<span><b>{w}</b><br>{d}</span></div>' for w,d,i in [BANK[k] for k in (7,2,10,4,0,9,11,3,8,1,6,5)])+
 '</div><p class="ans">Answers: '+", ".join(f"{n} {w}" for n,(w,_,_) in enumerate(BANK,1))+'.</p>')
ST=[
dict(k='simon',n='Simon Says',sub='Tags and selectors',col='#ff6b6b',img='simon',alt='Four kids play Simon Says.',
 idea='Code is like a game of Simon Says. The computer does just what the code says, right where it says.',
 learn=['A <b>tag</b> marks where a part starts and where it stops.','A <b>selector</b> says which parts should listen.','An <b>event</b> says when to do a task, like “when you tap.”'],
 syntax=[c([('b','<button>'),('g','Beep'),('r','</button>')]),'<p><b class="c-b">&lt;button&gt;</b> starts the button. <b class="c-r">&lt;/button&gt;</b> stops it. The / means stop. Some tags, like &lt;img&gt;, stand alone.</p><p><b class="c-g">Beep</b> sits in the middle, after the start tag and before the stop tag. It is the word you see on the button. It does not make a sound.</p>'],
 src=[MDN('Glossary/Tag','MDN: tags'),MDN('Web/CSS/CSS_selectors','MDN: selectors')],
 paper=('Play Code Says','<p>One kid is the coder. The rest are bots. Move only between a start card and a stop card.</p><div class="cut"><span>&lt;wave&gt;</span><span>&lt;/wave&gt;</span><span>&lt;step&gt;</span><span>&lt;/step&gt;</span><span>&lt;spin&gt;</span><span>&lt;/spin&gt;</span></div><p>Cut out the cards. These are pretend tags for play. Now add a selector: “Only bots with hats, step.”</p><p>Write your own rule:</p><p>When ______________, every bot with ______________ will ______________.</p>')),
dict(k='parts',n='Shop Window',sub='Parts you can see',col='#f0c93b',img='bshop',alt='Two kids pick robot parts in a bot store.',
 idea='The store has a web page. A web page is made of parts you can see and use. These are called UI parts. UI means user interface.',
 learn=['<b>Heading</b>: a big title.','<b>Text</b>: words to read.','<b>Image</b>: a picture.','<b>Button</b>: tap it to do a task.','<b>Link</b>: tap it to go to a page.','<b>Input box</b>: a place to type.'],
 syntax=[c([('b','<h1>'),('g','Bot Store'),('r','</h1>'),('n',''),('b','<a '),('p','href'),('r','='),('o','"/parts"'),('b','>'),('g','Parts'),('r','</a>')]),'<p>The tag name tells what kind of part it is. <b>h1</b> is a big heading. <b>a</b> is a link.</p>'],
 src=[MDN('Glossary/UI','MDN: UI'),MDN('Web/HTML','MDN: HTML')],
 paper=('Label the store page',LABEL)),
dict(k='html',n='Build Table',sub='HTML: what goes where',col='#6ea8ff',img='bhtml',alt='Hands snap a block robot together in order.',
 idea='HTML is like the build steps for a block bot. It says which blocks there are, what fits inside what, and in what order.',
 learn=['HTML names each part.','Parts can fit inside other parts.','Parts show up in the order you write them.'],
 syntax=[c([('b','<body>'),('n',''),('b','  <div '),('p','class'),('r','='),('o','\"bot\"'),('b','>'),('n',''),('b','    <div '),('p','class'),('r','='),('o','\"face\"'),('b','>'),('r','</div>'),('n',''),('r','  </div>'),('n',''),('r','</body>')]),'<p>The face is inside the bot. The bot is inside the body. A <b>div</b> is a box that holds things.</p>'],
 src=[MDN('Web/HTML','MDN: HTML')],
 paper=('Snap it together','<p>Cut out the strips. Put them in order. Then stack real or paper blocks the same way.</p><div class="cut wide"><span>&lt;body&gt;</span><span>&lt;div class="bot"&gt;</span><span>&lt;div class="face"&gt;&lt;/div&gt;</span><span>&lt;div class="chest"&gt;&lt;/div&gt;</span><span>&lt;div class="wheels"&gt;&lt;/div&gt;</span><span>&lt;/div&gt;</span><span>&lt;/body&gt;</span></div><p>Draw the bot you built:</p><div class="draw"></div>')),
dict(k='css',n='Color Lab',sub='CSS: colors and style',col='#b48cff',img='bcss',alt='A kid sorts robot block parts by color.',
 idea='CSS picks the colors and style of the kit of parts. It changes how the bot looks, not what blocks it has.',
 learn=['CSS picks parts with a selector.','Then it says what to change, and the new value.'],
 syntax=[c([('b','.block'),('y',' {'),('n',''),('p','  background'),('r',': '),('o','red'),('y',';'),('n',''),('p','  border-radius'),('r',': '),('o','8px'),('y',';'),('n',''),('y','}')]),'<p><b class="c-b">.block</b> picks the parts. <b class="c-y">{ }</b> holds the rules. Each rule is <b class="c-p">what</b><b class="c-r">:</b> <b class="c-o">value</b><b class="c-y">;</b></p>'],
 src=[MDN('Web/CSS','MDN: CSS')],
 paper=('Color the kit','<p>Read the code. Then color the blocks to match. A dot picks every block with that name.</p><pre>.face { color: blue; }\n.wheel { color: green; }</pre><div class="shoes"><span>face</span><span>wheel</span><span>face</span><span>wheel</span></div><p>Write a new rule: .________ { color: ________; }</p>')),
dict(k='js',n='Move Floor',sub='JavaScript: make it move',col='#ffa94d',img='bjs',alt='A kid watches her block robot wave and roll.',
 idea='JavaScript makes the bot move. You snap code blocks in a row. The bot does them in order.',
 learn=['JavaScript waits for an event, like a tap.','Then it does the tasks inside the { } marks, one by one.'],
 syntax=[c([('p','start'),('b','.addEventListener('),('o','"click"'),('r',', '),('b','() => '),('y','{'),('n',''),('p','  wave'),('b','()'),('y',';'),('n',''),('y','}'),('b',')'),('y',';')]),'<p>Read it like this: when start is clicked, wave. <b>wave()</b> is a task we made for this bot.</p>'],
 src=[MDN('Web/API/EventTarget/addEventListener','MDN: events')],
 paper=('Code the move','<p>Cut out the blocks. Line up three or more. One kid is the bot and does them in order.</p><div class="cut"><span>tap</span><span>wave</span><span>light up</span><span>spin</span><span>blink</span><span>stop</span></div><p>Draw your bot before and after:</p><div class="draw two"></div>')),
dict(k='python',n='Stock Room',sub='Python: run the stock',col='#3ddc84',img='bpython',alt='A helper robot pulls a bin of parts from a shelf.',
 idea='Python runs the stock room. It can keep a list of part names, add to it, and show what is on it. On websites, it often works on the server, out of sight.',
 learn=['A <b>list</b> keeps things in order, inside [ ].','Python starts counting at 0.','Spaces at the start of a line matter.'],
 syntax=[c([('p','shelf'),('r',' = '),('y','['),('g','"face"'),('y',', '),('g','"arm"'),('y',']'),('n',''),('p','shelf'),('b','.append('),('g','"wheel"'),('r',')'),('n',''),('b','for '),('p','part '),('b','in '),('p','shelf'),('r',':'),('n',''),('b','    print('),('p','part'),('r',')')]),'<p>The word <b>append</b> adds to the end. The word <b>for</b> goes through the list, one part at a time. The word <b>print</b> shows it on the screen. It does not use paper.</p>'],
 src=[PY],
 paper=('Run the stock room','<p><b>Your job:</b> act like Python. Put bot parts in bins. Then say what is in a bin.</p><p><b>Get ready:</b> work with a partner. Cut out the 3 part cards on the next page. One kid reads each step. One kid is Python and moves the cards.</p><p><b>The bins:</b> together, they are the list named <b>shelf</b>. A bin number is called an <b>index</b>. It starts at 0.</p><div class="step"><h3>Step 1</h3><pre>shelf = [\"face\", \"arm\"]</pre><p><b>It means:</b> make a list named shelf with two parts.</p><p><b>You do:</b> put <b>face</b> in bin 0. Put <b>arm</b> in bin 1.</p></div><div class="step"><h3>Step 2</h3><pre>shelf.append(\"wheel\")</pre><p><b>It means:</b> <b>append</b> adds a part to the end of the list.</p><p><b>You do:</b> put <b>wheel</b> in the next empty bin.</p></div><div class="step"><h3>Step 3</h3><pre>print(shelf[0])</pre><p><b>It means:</b> <b>print</b> shows a word. [0] picks bin 0.</p><p><b>You do:</b> look in bin 0. Say the word. Write it: ____________. Leave the card in the bin.</p></div><div class="step"><h3>Step 4</h3><pre>print(shelf[2])</pre><p><b>It means:</b> show the word at index 2.</p><p><b>You do:</b> look in bin 2. Say the word. Write it: ____________.</p></div><p class="ans">Answers: Step 3 is face. Step 4 is wheel.</p><div class="mat"><h2>The shelf list</h2><p>Put your part cards in these bins.</p><div class="slots"><span>Bin 0</span><span>Bin 1</span><span>Bin 2</span></div><p><b>Part cards.</b> Cut on the dotted lines.</p><div class="cut"><span>face</span><span>arm</span><span>wheel</span></div></div>')),
]
DEF='Code is a set of steps a computer can follow. People type the steps in a file, like a sheet in a folder. The computer reads the steps and does them.'
def src(s): return '<p class="small">Grown-ups: facts from '+' and '.join(s)+'.</p>'
PLAY={
'simon':'<h3>Start and stop</h3><p>Make a button. Tap the start tag, then the stop tag.</p><div class="row" id="tags"></div><div class="stage" id="tagOut" aria-live="polite">Beep</div><h3>What is a selector?</h3><p>In Simon Says, you need to know two things: <b>who</b> moves, and <b>what</b> to do.</p><div class="says" role="img" aria-label="Simon says, red bots, jump. Red bots is who. Jump is what to do."><p>Simon says…</p><div><span class="who"><b>“Red bots,</b><small>WHO</small></span><span><b>jump!”</b><small>WHAT</small></span></div></div><p>Do blue bots jump? No. Simon did not call them.</p><p>Code works the same way. The <b>selector</b> is the <b>who</b> part. It tells the computer which parts to pick.</p><table class="simon"><tr><th>Simon calls</th><th>Code says</th></tr><tr><td>“Red bots!”</td><td><code>.red</code><small>A dot means a group.</small></td></tr><tr><td>“Gold!”</td><td><code>#gold</code><small># means just one.</small></td></tr><tr><td>“All bot cards!”</td><td><code>div</code><small>A div is a box. Each card is a box.</small></td></tr></table><h3>You be Simon</h3><p>Tap a selector to call <b>who</b>. Watch who jumps.</p><div class="row" id="sel"></div><div class="rack" id="rack"></div><p id="selOut" aria-live="polite"></p>',
'parts':'<h3>Tap a part</h3><div class="shop" id="shop"><h4 data-p="Heading|h1">Bot Store</h4><p data-p="Text|p">Build your own bot.</p><img data-p="Image|img" src="img/bshop.jpg" alt="A bot store" width="720" height="720"><button type="button" data-p="Button|button">Buy</button><a href="#" data-p="Link|a">See parts</a><input data-p="Input box|input" aria-label="Bot name" placeholder="Name your bot"></div><p class="out" id="partOut" aria-live="polite">Tap a part to learn its name.</p>',
'html':'<h3>Head and body</h3><p>A web page has two big parts.</p><ul><li><b class="c-b">&lt;head&gt;</b>: notes for the computer. You do <b>not</b> see them on the page.</li><li><b class="c-b">&lt;body&gt;</b>: all the things you <b>do</b> see on the page.</li></ul><p>Where does each one go? Tap head or body.</p><div id="sort" aria-live="polite"></div><h3>Build your bot</h3><p>A bot has a face, a chest, arms and wheels. You can see them all, so they all go in the <b>body</b>.</p><p>Snap them on from top to bottom. Start with the face.</p><div class="row" id="add"></div><button type="button" class="btn alt" id="clear">Take it apart</button><div class="stage" id="htmlView"></div><p id="htmlNote" aria-live="polite"></p><pre class="code" id="htmlCode" aria-live="polite"></pre>',
'css':'<h3>Style your kit</h3><div class="row pick" id="paint"></div><pre class="code" id="cssCode" aria-live="polite"></pre><div class="stage" id="cssView"></div>',
'js':'<h3>Snap code blocks</h3><p>Tap blocks in the order you want. Then tap Run.</p><div class="row" id="moves"></div><div class="row prog" id="prog" aria-live="polite"></div><div class="row"><button type="button" class="btn" id="run">Run</button><button type="button" class="btn alt" id="wipe">Start over</button></div><div class="stage" id="jsView"></div><pre class="code" id="jsCode"></pre>',
'python':'<h3>Learn 4 words</h3><p>The stock room has bins of robot parts. Python does not hold the parts. It keeps a list of their names, like a map of what is in each bin.</p><div class="wcard"><h4>list</h4><p>Names kept in order.</p><div class="mini-list"><div class="line"><b>0</b><span>"face"</span></div><div class="line"><b>1</b><span>"chest"</span></div></div><code>shelf = ["face", "chest"]</code></div><div class="wcard"><h4>index</h4><p>The number of a spot in the list. Counting starts at 0.</p><div class="mini-list"><div class="line"><b>0</b><span>"face"</span></div><div class="line on"><b>1</b><span>"chest"</span></div></div><code>shelf[1]</code></div><div class="wcard"><h4>append</h4><p>Add a name to the end of the list.</p><div class="mini-list"><div class="line"><b>0</b><span>"face"</span></div><div class="line"><b>1</b><span>"chest"</span></div><div class="line on"><b>2</b><span>"arm"</span><em>new</em></div></div><code>shelf.append("arm")</code></div><div class="wcard"><h4>print</h4><p>Show something on the screen. It does not use real paper.</p><div class="screen">chest</div><code>print(shelf[1])</code></div><h3>Why does Python keep a list?</h3><p>You can look in a bin and see a part. Python cannot look. So it writes the part’s name on a list. The list is how Python remembers what is in each bin.</p><p>We named the list <code>shelf</code>, after the real shelf. Bin 0 matches index 0. Bin 1 matches index 1.</p><div class="heads"><b>Real bins</b><b>Python’s list: shelf</b></div><div id="shelf"></div><h3>Your turn</h3><p>Watch the bins and the list as you go.</p><ol><li><b>Append</b> three parts.</li><li>Guess what is at <b>index</b> 0. Then <b>print</b> it.</li><li><b>Print</b> the inventory list.</li></ol><h3>1. Append</h3><p class="sub">Add three parts to the list. Tap three buttons below.</p><div class="cmds" id="stash"></div><p id="appendNote" aria-live="polite"></p><h3>2. Print one index</h3><p class="sub">Ask Python to show <b>one</b> name from the list. If you added the face first, tap <b>Print index 0</b>.</p><p><b>What you will see:</b></p><ul><li>The word <b>face</b> shows on the screen below the buttons.</li><li>Bin 0 and line 0 turn green up above.</li><li>The face stays in the bin. Print only shows its name.</li></ul><div class="cmds" id="gets"></div><div class="says" aria-live="polite"><b>Screen</b><pre class="term" id="pyOut"></pre><p id="benchSay"></p></div><h3>3. Print the inventory list</h3><p class="sub">Print a list of every part you added.</p><div class="cmds one" id="every"></div><div class="sheet" id="sheet" aria-live="polite" hidden></div><button type="button" class="btn alt" id="reset">Start over</button>'}
JOBS={'simon':('Teach the helper bots to listen','The helper bots need to know who should move. Try start and stop tags. Then pick which bots jump.'),
'parts':('Set up the store page','Shoppers need to see what is for sale. Find each part of the store’s page.'),
'html':('Build the first bot to sell','The shelf is empty. Put a bot together in the right order.'),
'css':('Paint the bot kit','Shoppers like to pick colors. Choose a new look for the kit.'),
'js':('Teach the greeter bot a move','A bot will say hello at the door. Snap code blocks so it can move.'),
'python':('Count the parts in the back room','Before opening, you need a list of what is on the shelf.')}
rooms=''.join(f'<button type="button" class="room r-{s["k"]}" data-go="{s["k"]}" style="--room:{s["col"]}"><span class="num">{i}</span><span class="did" hidden>Done</span><b>{s["n"]}</b><small>{s["sub"]}</small></button>' for i,s in enumerate(ST,1))
KEY='<details class="key"><summary>Color key for code</summary><ul><li class="c-b">Blue: opens or names</li><li class="c-g">Green: words</li><li class="c-r">Red: closes, or a mark like : and =</li><li class="c-p">Purple: what to change</li><li class="c-o">Orange: the value</li><li class="c-y">Yellow: holds it in</li></ul></details>'
home=f'''<section id="p-home" aria-label="Store map"><article class="define"><img src="img/define.jpg" width="720" height="720" alt="A robot follows steps from a folder to build a tower."><div><h2>What is code?</h2><p>{DEF}</p></div></article>
<h2>Store map</h2><div class="story"><h3>Open the store</h3><p>The Build a Bot Store is not open yet. Each room has one job. Do all 6 jobs to open the doors. Start at room 1.</p><p id="jobs" aria-live="polite"><b>Jobs done: 0 of 6</b></p></div><div class="plan">{rooms}<a class="room r-paper" href="worksheets.html" style="--room:#e8f1ea"><span class="num">✂</span><b>Paper Table</b><small>No computer needed</small></a></div>{KEY}<p class="small">This is for play. What you type is not sent or saved.</p></section>'''
secs=''
for i,s in enumerate(ST,1):
    secs+=f'<section id="p-{s["k"]}" aria-label="{s["n"]}" hidden style="--room:{s["col"]}"><p class="tag">Room {i} · {s["sub"]}</p><h2 tabindex="-1">{s["n"]}</h2><img class="hero" src="img/{s["img"]}.jpg" width="720" height="720" alt="{s["alt"]}"><div class="story"><p class="jobn">Job {i} of 6</p><h3>{JOBS[s["k"]][0]}</h3><p>{JOBS[s["k"]][1]}</p></div><p class="idea">{s["idea"]}</p><ul class="learn">{"".join(f"<li>{x}</li>" for x in s["learn"])}</ul><div class="slip"><h3>How it is written</h3>{"".join(s["syntax"])}</div><div class="play">{PLAY[s["k"]]}</div><div class="story"><p>Finished the job in this room?</p><button type="button" class="btn jobdone" data-job="{s["k"]}" aria-pressed="false">I did this job</button><p class="jobsay" aria-live="polite"></p></div>{src(s["src"])}</section>'
HEAD=lambda t,css:f'<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{t}</title><link rel="stylesheet" href="{css}"></head>'
open('index.html','w').write(HEAD('How Code Works','code.css?v=20')+f'<body><header><h1>How Code Works</h1><p>Build a Bot Store</p></header><main>{home}{secs}</main><nav id="dock" hidden aria-label="Rooms"><button type="button" id="back">Back</button><button type="button" data-go="home">Map</button><button type="button" id="fwd">Next</button></nav><script src="code.js?v=19"></script></body></html>')
sheets=f'<div class="sheet"><h1>How Code Works</h1><p class="name">Name: ____________________</p><h2>What is code?</h2><p>{DEF}</p><p>Write 3 steps to stack three blocks. A partner follows just what you wrote.</p><ol class="lines"><li></li><li></li><li></li></ol></div>'
for i,s in enumerate(ST,1):
    t,body=s['paper']
    sheets+=f'<div class="sheet {s["k"]}"><p>Room {i} · {s["sub"]}</p><h2>{t}</h2><p>{s["idea"]}</p>{body}</div>'
open('worksheets.html','w').write(HEAD('How Code Works: paper activities','paper.css?v=3')+f'<body><div class="tools"><a href="index.html">Back to the store</a> <a href="how-code-works-worksheets.pdf">Get the PDF</a> <button type="button" onclick="print()">Print</button></div>{sheets}<p class="tools">Grown-ups: facts from {MDN("Web","MDN Web Docs")} and {PY}.</p></body></html>')

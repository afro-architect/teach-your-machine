# How Code Works (tween lesson)

A build-a-bot store with six rooms: tags and selectors, page parts, HTML, CSS, JavaScript, and Python.

- `python3 build.py` (run in this folder) makes `index.html` and `worksheets.html` from one list of rooms.
- `how-code-works-worksheets.pdf` is printed from `worksheets.html`, for places with few computers or no Wi-Fi.
- The reading level is aimed at 2nd grade. It has not been tested with children yet.
- Python is a play copy made with JavaScript. It does not run real Python.

## Fixes so far

- The first picture batch for the last seven scenes failed because too many were requested at once. They were made in a second batch.
- The "When" and "Do this" menus sat on one crowded line on a phone. Each now has its own line.
- The first theme was a sneaker workshop. It was changed to a build-a-bot store so the block-building idea carries through HTML, CSS, JavaScript and Python. No toy brand is named or copied.

## Build Table fix, Dec 24
- Problem: "head" meant both the robot part and the page's `<head>`. Wheels and arms were confusing as stacked bars.
- Change: robot parts are now face, chest, arms, wheels. A head-or-body sorting activity explains the page parts. Parts are rounded and shaded, and arms sit inside the chest.
- Not yet tried with children.

- Story added: each room is one job needed to open the Build a Bot Store. Done marks last only while the page is open.

- Selector card: the first explanation did not connect well to Simon Says. Now it splits a Simon Says call into WHO (the selector) and WHAT (the move), and matches each call to its code.

- Selector bots: the four colored squares are now robots with their selectors on the chest plate. First try failed because the old robot-builder styles for "chest" covered the text, so the plate got its own name.

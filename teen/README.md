# Teach Your Machine: Teen Lab

A website that helps teens learn how AI systems work, using style, music, food, games, sports, friendships and life after high school. Written for about a 4th to 6th grade reading level, with large touch controls.

**Open the site:** https://afro-architect.github.io/teach-your-machine/teen/

By Monica Leslie, built with AI help. This is a draft that has not yet been used with students.

The site for younger students (grades 2 to 4) is [one folder up](../README.md).

## What is inside

| Tab | What students do | You + AI activities woven in |
|---|---|---|
| Start | Big idea and a picture word bank of 18 terms | |
| Words | Next word and token prediction, hallucinations, chatbot cast party, sticky note truth test | Bid for care, discernment, check it then ask early, know it to catch it (fact check, debug, flag bias), small now or big later |
| Seeing | Confidence ratings, binary pixels, pretend camera classifier, style sorter, wrong labels | Edited photo in the group chat, retraining after a setback |
| Picks | Pretend reels, weights, Story ranking, "The Score" | Body and mind check-in, five senses break |
| Make | 8 bar beat lab, GAN, exam and hiring arms races | Skills a screener can miss |
| Learning | Neuron weights, study-break coach, yarn network game | Baseline and growth tracker |
| Agents & Fairness | Agent permissions, bias, sneaky screens | Boundaries, college basics, support map |

A footer on every tab opens three cards: 988 help, your growing brain, and strategies for success beyond this tool.

All AI behavior is a small pretend version that runs on the page. The page does not send or save what students type. The people, scores, chatbot characters and hiring results are made up.

## Notes for teachers

- Yarn game: print or show the 8 persona cards. You need one ball of yarn.
- The chatbot characters are caricatures for acting, not test results.
- Story ranking: Instagram describes how Stories are ordered, but we found no official rule for the viewer list, so the page calls that rule a theory. The points are made up.
- The exam and hiring activities are for talking about fairness and honesty. Hidden exam text can also be read aloud by screen readers and catch a student by mistake.
- Ask a school counselor to review the wellbeing activities (marked "You + AI") before using it. In the US, anyone can call or text 988.
- Ask people who share the identities shown to check how the characters are portrayed.

## Files

- `index.html`: the page (made by `build.py`)
- `build.py`: the page words and layout. To rebuild, run `python3 build.py` inside this folder
- `teen.css`: colors, sizes and touch styles
- `teen.js`: the activities
- `img/`: AI-made pictures
- `docs/`: test pictures

## How to open it

Use the live link, or download the repository and open `teen/index.html` in a web browser. The beat lab needs sound turned on. If an iPhone or iPad stays silent, check silent mode.

## Test pictures

Each tab at phone width:

![Phone views of the nine tabs](docs/phone-tabs.jpg)

Earlier picture versions that were replaced:

![Earlier character pictures](docs/earlier-pictures.jpg)

## Sources
- https://www.nimh.nih.gov/health/publications/the-teen-brain-7-things-to-know
- https://www.cdc.gov/healthy-youth/mental-health/
- https://988lifeline.org/get-help/
- https://about.instagram.com/blog/announcements/instagram-ranking-explained
- https://transparency.meta.com/features/explaining-ranking/ig-stories
- https://books.google.com/books/about/Overcoming_Math_Anxiety.html?id=mgzqpucKF3sC
- https://en.wikipedia.org/wiki/Stephen_Curry
- https://www.britannica.com/biography/Bad-Bunny

## Build log: changes, fixes, and failures

All work is from December 21 and 22, 2026.

1. First pictures looked like tweens, and the porch scene had extra people.
2. A redo stopped when image credits ran out.
3. New direction: a Studio Ghibli inspired 3D world. The first test came out flat 2D, so it was redone in 3D.
4. The beat grid ran off the side on phones. Fixed.
5. Changed to a new set of four friends who are diverse in different ways.
6. Added pretend confidence ratings, with a note that sure is not the same as correct.
7. Added a word bank with a picture for each of 18 terms on the start page.
8. New sentence starters, token examples and next-token weights. Replaced the Words movement task with a sticky note truth test.
9. Changed character details: hearing aid on one friend, one friend watching a hummingbird, no cane and no prosthetic leg.
10. Added color-coded binary, reflection questions, a pretend social feed, a Story ranking simulation and a Black Mirror role play.
11. Instagram publishes how Stories are ordered but we found no official rule for the viewer list, so that rule is labeled a theory.
12. Rebuilt the beat lab as a 4 bar scrolling loop with 1/4 or 1/3 beat splits and fuller sounds made in the browser.
13. Added two arms race simulations (exam trap, hiring screen) and a chatbot role play. The chatbot characters, people and results are made up.
14. Rewrote the neuron explanation using Monica’s wording. The reinforcement learning activity was confusing and looked stuck, so it now has numbered steps, a one-try button and a message after each try. Replaced hot and cold with a structured yarn game using persona cards.
15. Fixed while testing: in the beat lab, the playing step could scroll out of view or hide behind the sound names. It now follows every step.
16. Fixed: overlapping labels on the neuron drawing and a cut-off menu choice in the reinforcement learning activity.
17. The picture tool often swapped or changed props between tries, so each picture was checked and some were re-made.
18. Published to this repository under `teen/`, with test pictures.
19. Used Monica’s wording to define an agent, rewrote the signup question with trans-affirming choices, and grew one sneaky screen example into eight.
20. The six Start page buttons had no pictures. Added the matching word pictures to each one.
21. Added own one-shot sound uploads to the beat lab (up to 4 seconds, kept on the device). Fixed while testing: a repeated name in the code stopped the page script, and an unreadable file raised an error. Tested in desktop Chromium at phone width, not on a real phone. Own loops are not supported yet.
22. Beat lab: added bar, beat and count headings with grid lines, 8 bars, a key picker, stem switches (drums, bass, melody, vocals), loops and beat jumps, and explanations of tempo and key. Removed the filter and echo sliders. The vocal is synthesized. Tested in desktop Chromium at phone width, not on a real phone.
23. Added loop chopping: upload a 1, 2 or 4 bar loop, cut it into one slice per beat and rearrange it on a Chops row. Fixed while testing: the new stem buttons shared a name with the sentence starters, so they appeared in the wrong place.
24. Added Save as MP3 and Open a saved beat. The MP3 holds the pattern and uploaded sounds in its file tag. MP3 encoding uses [lamejs](https://github.com/zhuker/lamejs) (`lame.min.js`, license in `lame.LICENSE.txt`), which is not covered by this project’s MIT license.
25. New pictures for edge case, GAN and misclassification (made with Google’s Nano Banana image model), zeros and ones drawn over the computer vision picture with code, and a new Classification word card. The first edge case tries showed two hands or a pointing finger and were redone.
26. Misclassification picture is now an ID tool that only knows three animals. The Classification picture shows soda, boba and water. Added a pretend drinks test for edge cases, where clear sparkling water comes out unsure until examples of it are added.
27. The binary digits looked black over the dark screen, so the screen now shows the teal background and each digit is a darker shade of the color behind it.
28. The darker digits still did not read as color matched, so the inside of the box is now a color map: small tiles of the picture, each with a digit 40% darker than its tile.
29. The color tiles hid the sneaker, so they were removed. The sharp sneaker is back, and each digit now uses a set hex color picked by the owner for the color behind it: 5A899D to 316275, C2866D to 854E38, 716360 to 332E2C, FCE5C3 to B09B7B, 9F3B28 to 5C241A, 484553 to 2B2442, and 579992 to 30706A (chosen to match the others).
30. The hex-coded digits still read as black on a phone, and bigger or lighter digits did not give the look wanted. The final picture draws the sneaker itself from 0s and 1s in its own colors, with #316275 digits around it inside the frame. The owner approved it.
31. The six grouped topic cards under the word bank repeated several ideas each. They were removed, so every card now has one word and one explanation. Cards for Beat and Permission were added so no idea was lost. A search box and topic buttons filter the list, with short steps on how to use them.
32. Added a Chips tab on how a GPU works, for games and for AI, with a paint race, a brighten-pixels step, a small AI multiply and a pretend chip designer. An OpenAI chip-design example was considered and left out.
33. Added a separate tween lesson, How the Web Works (in the web folder), with an illustrated word bank and a pretend browser request. It was written for about a 2nd grade reading level.
34. Lowered the Teen Lab text to about a 4th grade reading level. Grade levels come from a rough formula, not a test with readers. Science words, safety numbers and sources were kept. Put both lessons in a preview folder for review.
35. The web lesson and Chips pictures came out as flat drawings that did not match the 3D style of the other lessons. All 25 were redrawn in the 3D style with a dark eco-futurist palette (Nano Banana 3), and the web lesson got a matching dark theme. The page the pretend server sends keeps its own light color.
36. Changed the whole Teen Lab to the same dark eco theme as the web lesson, and checked text contrast on every tab and pop-up with a script.
37. Misread the request: the GPU lesson was meant to be its own dark Teen Lab. Moved it, its word cards and its pictures to the gpu folder, and put the first Teen Lab back in light mode without the Chips tab (undoes the placement in 32 and the theme in 36).
20. Removed the separate "You" and "What's Next" tabs and braided their content into the AI tabs as "You + AI" activities.
21. Moved 988 help and the teen brain information into footer pop-up cards, and added a third card on success beyond this tool.
22. Added a pretend camera classifier under computer vision. Students change light, view, background and hand skin tone, add training photos and compare test scores. It uses drawings and made-up scores, not a real camera or model.
23. Added six research-backed strategies, each with a source and one thing to try, to the growing brain card.

## Not tested yet

- Real phones and tablets for this newest version (checks were simulated in a desktop browser at 320, 375 and 1024 pixels wide)
- The beat lab sounds have not been listened to by the AI that built them
- Real students, a formal reading-level score, and screen readers
- A counselor has not reviewed the wellbeing activities

## Use of AI assistance

Perplexity Computer, an AI assistant, wrote the code and first drafts of the page text and this README. The pictures were made with Nano Banana Pro, a Google image model. The characters are invented.

Monica Leslie chose the topics, teen audience, reading level and Studio Ghibli inspired 3D style; designed the cast changes; gave the wording for the LLM and neuron explanations; designed the sticky note truth test, the sentence starters and token examples, the Story ranking activity, the exam and hiring scenarios, the chatbot role play and the yarn persona game; wrote the agent definition; asked for trans-affirming signup choices and more sneaky screen examples; decided to weave the personal growth sections into the AI tabs; designed the three footer cards; asked for the camera classifier simulation and research-backed strategies on the growing brain card; and reviewed each round. Monica is responsible for the final content.

## License

Code is under the [MIT License](../LICENSE). Lesson text, this README and pictures are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit: Monica Leslie, 2026.

Much of this project was drafted by AI. Copyright may not cover material with no human authorship, so these licenses apply to whatever rights Monica Leslie holds.

## Change notes

- New subtitle: "Test it on the bench, try it in life."
- Added two Words tab activities so students see why knowing a subject matters and why asking early keeps a problem small. The math timeline is a made-up example.

- GAN game: the two plain color squares are now two sneakers, so students can see what the maker is copying. Only the color changes.

- Exam arms race: after move 5 nothing said the game was over. Added "Move 1 of 5" counts, a finished box with what to do next, and a button to the hiring desk.

- Seeing tab: moved the confidence rating card to after the camera classifier, so students try the classifier first.

- Drip sorter: students were naming outfits from words only. Added a picture for each of the 6 examples and 3 test pieces.

- Sheila Tobias example: "short on courage" was replaced. It now credits her with "not short on brains" and fear coming from bad math experiences. The point about missed basics is now credited to her "Dropped Stitch" section, chapter 2, pages 55 to 56, checked against a copy of the chapter. The worry and confusion line is the lesson's plain-words link.
- "Pick a person" (Story ranking): each person now has their own illustrated picture, on the button and in the tray. The Shop is a storefront, not a person.
- "Check in after you scroll": each thing you tap now gets one step to try today, like snack time, water or a short nap. Nap and sleep numbers come from CDC and Nationwide Children's.
- Exam arms race: each of the five moves now has its own picture, with the same teacher and student all the way through.
- "Open ways to create" moved into the Make tab's "Move it" card. Each activity now names the lesson idea it connects to.
- New "Your Brain" tab after Agents & Fairness. "Your growing brain", "Check in after you scroll" and "Beyond this tool" moved there, with three new activities: Pause before you tap, a recharge plan and Brain brakes. The footer now keeps only "Need help now?".
- "Tips that studies support" (Your Brain tab): each of the six tips now has its own picture.
- Tobias footnote added. Fix: the pages 55 to 56 match an older copy (likely the 1978 first edition, not confirmed), but earlier they were linked and cited as the 1993 edition. The footnote now cites 1978, pp. 55–57, and says so. A paraphrase that had quotation marks no longer does. "That can add worry and confusion" now starts with "We think," because Tobias puts the bigger cause on believing you cannot learn it. A Gemini summary said a missed basic causes a permanent block; the chapter does not say that.
- Footnote now cites the 1993 revised edition, which is the one the author of this lesson read. Page numbers came from an older online copy, so they were removed. This replaces the 1978 citation above.
- Footnote is now a citation only, for the 1980 Houghton Mifflin paperback of the 1978 text (checked against a scan: pages 55 to 56). The added explanation and AI note were removed and the lesson sentences restored. This replaces the Tobias footnote notes above.

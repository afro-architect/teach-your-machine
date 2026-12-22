# Teach Your Machine: Teen Lab

A website that helps teens learn how AI systems work, using style, music, food, games, sports, friendships and life after high school. Written for about a 4th to 6th grade reading level, with large touch controls.

**Open the site:** https://afro-architect.github.io/teach-your-machine/teen/

By Monica Leslie, built with AI help. This is a draft that has not yet been used with students.

The site for younger students (grades 2 to 4) is [one folder up](../README.md).

## What is inside

| Tab | What students do |
|---|---|
| Start | Read the big idea and explore a picture word bank of 18 terms |
| Words | Predict the next word and token, spot hallucinations, play the chatbot cast party and the sticky note truth test |
| Seeing | Read confidence ratings, draw with binary pixels, train a style sorter, reflect on wrong labels |
| Picks | Like pretend reels, change weights, try a Story ranking simulator, act out "The Score" |
| Make | Build a 4 bar beat, explore a GAN and two AI arms races (exam trap, hiring screen) |
| Learning | Adjust a neuron's weights, train a study-break coach, play the yarn network game |
| Agents & Fairness | Decide what an AI agent may do, find and fix bias |
| You | Teen brain facts, boundaries, signs of overwhelm, asking adults for care, help lines |
| What's Next | Practice skills and track growth from a starting point |

All AI behavior is a small pretend version that runs on the page. The page does not send or save what students type. The people, scores, chatbot characters and hiring results are made up.

## Notes for teachers

- Yarn game: print or show the 8 persona cards. You need one ball of yarn.
- The chatbot characters are caricatures for acting, not test results.
- Story ranking: Instagram describes how Stories are ordered, but we found no official rule for the viewer list, so the page calls that rule a theory. The points are made up.
- The exam and hiring activities are for talking about fairness and honesty. Hidden exam text can also be read aloud by screen readers and catch a student by mistake.
- Ask a school counselor to review the "You" tab before using it. In the US, anyone can call or text 988.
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

## Not tested yet

- Real phones and tablets for this newest version (checks were simulated in a desktop browser at 320, 375 and 1024 pixels wide)
- The beat lab sounds have not been listened to by the AI that built them
- Real students, a formal reading-level score, and screen readers
- A counselor has not reviewed the wellbeing section

## Use of AI assistance

Perplexity Computer, an AI assistant, wrote the code and first drafts of the page text and this README. The pictures were made with Nano Banana Pro, a Google image model. The characters are invented.

Monica Leslie chose the topics, teen audience, reading level and Studio Ghibli inspired 3D style; designed the cast changes; gave the wording for the LLM and neuron explanations; designed the sticky note truth test, the sentence starters and token examples, the Story ranking activity, the exam and hiring scenarios, the chatbot role play and the yarn persona game; and reviewed each round. Monica is responsible for the final content.

## License

Code is under the [MIT License](../LICENSE). Lesson text, this README and pictures are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit: Monica Leslie, 2026.

Much of this project was drafted by AI. Copyright may not cover material with no human authorship, so these licenses apply to whatever rights Monica Leslie holds.

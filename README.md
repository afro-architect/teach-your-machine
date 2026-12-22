# Teach Your Machine!

A website that teaches students in grades 2 to 4 how computers learn from examples. It uses a garden story, short sentences, and large touch controls.

By Monica Leslie, built with AI help (see "Use of AI assistance").

## What is inside

| Tab | What students do |
|---|---|
| Home | Read what the site is for, pick a lesson, see their flowers (progress) |
| 1. Build a Model | Follow 5 steps, plant red and blue dots, watch the computer learn a line, take a quiz |
| 2. Local Server | Run a small server on their own computer, take a quiz |
| 3. Train a Model | Teach your machine to name 3 kinds of iris flowers with Python, take a quiz |
| 4. Fair Data | Teach the Garden Robot, notice what it misses, talk about bias, take a quiz |

## The garden story

| Computer idea | Garden idea |
|---|---|
| Model | A plant that grows from seeds |
| Data | Seeds, or a seed packet with names |
| Training | Watering |
| Server | A toolshed where the seeds are kept, with a gardener who hands them to you |
| Port 8000 | The shed door number |
| Study set and test set | Two garden beds |
| Too little or too much learning | Too little or too much water |
| Bias | Plant only red seeds and only red flowers grow |

## Files

- `index.html`: the words and layout
- `style.css`: the colors, sizes, and touch styles
- `app.js`: tabs, quizzes, progress, copy and send buttons, and the two activities
- `toolshed.svg`: the toolshed drawing
- `LICENSE` and `LICENSE-CONTENT.txt`: the open licenses
- `docs/`: test pictures at phone width

Keep `index.html`, `style.css`, `app.js`, and `toolshed.svg` in the same folder.

## How to open it

On a laptop or desktop, unzip the folder and open `index.html` in a web browser.

To run it as a local server, open a terminal in the folder and type:

    python3 -m http.server 8000 --bind 127.0.0.1

Then visit `http://localhost:8000`. Press Ctrl and C to stop. On Windows, you may need `python` instead of `python3`. The `--bind 127.0.0.1` part keeps other people on your Wi-Fi from opening the folder.

For phones and iPads, put those four files on a web host and share the link. Opening them straight from a zip file often does not work well on iPad. The site has not been put online yet.

## What you need for the code lessons

- A laptop or desktop computer (phones and iPads can read lessons 2 and 3 but not run the code)
- A grown-up helper
- Python 3.9 or newer
- scikit-learn: `pip install scikit-learn` (if that fails, try `python3 -m pip install scikit-learn`)

Get Python and scikit-learn ready before class. School computers may need permission to install them.

## Notes for teachers

- The dot activity uses a real learning method (logistic regression). It can only draw a straight line, so some dot patterns cannot be solved. That is a good thing to talk about.
- The Garden Robot is a pretend model. It only checks which colors you picked. It shows the idea of bias but does not train anything.
- The flower score changes each run because the study and test flowers are mixed up each time. In 8 test runs it ranged from 87 to 100.
- Flowers (progress) are saved in one browser on one device. On a shared iPad, press "Start over" between students.
- "Send code" only appears on devices and browsers that support sharing. School settings may turn it off.

## Test pictures

| Home | Build a Model | Local Server | Train a Model | Fair Data |
|---|---|---|---|---|
| ![Home](docs/0-home.png) | ![Build](docs/1-build.png) | ![Server](docs/2-server.png) | ![Train](docs/3-train.png) | ![Fair Data](docs/4-bias.png) |

## Build log: changes, fixes, and failures

All work below is from December 21, 2026.

1. First version: Home plus three lesson tabs in one file.
2. Reading level lowered to grades 2 to 4. The first file could not be found in the workspace, so the whole site was rebuilt. The rebuild dropped two harder parts of the earlier version: saving the model and serving predictions.
3. Added the Fair Data tab and split the code into three files. The first try at a test picture failed because the testing tool was not installed.
4. Changed cooking and other comparisons to a garden story. One leftover apple sentence was found and fixed. The testing tool was installed.
5. Phone check found the menu stuck over the lesson and Copy buttons covering code. Both fixed.
6. Found that the server command could let others on the same Wi-Fi open the folder. Added `--bind 127.0.0.1`.
7. Made it touch friendly: bigger targets, three step-size buttons instead of a slider, and tap (not press-down) to add dots. The first touch test failed because the test only added red dots. The test was corrected and passed.
8. The local server became a toolshed, and the shed helper became a gardener.
9. Rebuilt copying for phones and tablets and added "Send code". Tested with copying both allowed and blocked.
10. Added this README. Fixed lesson 3, which suggested scores of 93 or 100, after test runs showed a wider range.
11. Added the AI assistance disclosure with CRediT roles.
12. Drew the toolshed as a cut-open house with a garden bench, and added MIT and CC BY 4.0 licenses.
13. Changed the garden bench to a potting bench.
14. Organized the potting bench: nursery pots on top, seed tray in the middle, mulch bag below, hand tools on the wall.
15. Renamed the site to "Teach Your Machine!" and updated the matching lesson wording.

## Not tested yet

- Real iPads and phones (all touch tests were simulated in a desktop browser)
- Real students, and a formal reading-level score
- Screen readers
- The local server and install steps on Windows or school-managed computers

The dot box needs touch or a mouse. Keyboard users can use "Add sample dots".

## Use of AI assistance

This project was made with Perplexity Computer, an AI assistant. In the later work sessions it ran on the Claude Sonnet 5.6 model. Perplexity Computer wrote all of the code and the first drafts of all site text and this README. Monica Leslie directed the work and made the teaching choices.

The table uses the 14 roles in [CRediT, the Contributor Role Taxonomy](https://credit.niso.org/). CRediT was designed for research outputs, so it is adapted here for a curriculum website. Perplexity Computer is listed to show how AI was used, not as an author. The [Committee on Publication Ethics](https://publicationethics.org/guidance/cope-position/authorship-and-ai-tools) says AI tools cannot be authors because they cannot take responsibility for the work.

"Lead" means did most of that role. "Support" means helped.

| CRediT role | Monica Leslie | Perplexity Computer (AI) |
|---|---|---|
| Conceptualization | Lead: the site idea, audience, tabs, garden story, toolshed and gardener | Support: suggested the data and bias activity, which Monica chose to add |
| Data curation | None needed | None needed (the iris data comes ready-made with scikit-learn) |
| Formal analysis | None needed | None needed |
| Funding acquisition | None | None |
| Investigation | None recorded | Support: looked up CRediT and AI authorship guidance |
| Methodology | Lead: grade 2 to 4 reading level, garden metaphor, touch-first use | Support: lesson steps, quizzes, and activity design |
| Project administration | Lead: set priorities and the order of changes | Support: kept the build log |
| Resources | None recorded | Support: provided the testing workspace |
| Software | None (did not write code) | Lead: HTML, CSS, JavaScript, and Python example |
| Supervision | Lead: directed each round of changes | None |
| Validation | None recorded yet | Lead: simulated touch tests and runs of the flower code |
| Visualization | Support: asked for touch-friendly controls and described the toolshed drawing | Lead: layout, colors, activity graphics, and test pictures |
| Writing - original draft | Support: supplied key ideas and wording, such as the toolshed and gardener | Lead: site text and README |
| Writing - review and editing | Lead: feedback on reading level, metaphors, and mobile wording | Support: made the edits and corrected errors |

Monica Leslie is responsible for the final content. Review the lessons and code before using them with students.

## License

This project has two open licenses:

| What | License | What others can do |
|---|---|---|
| Code, including the code examples in lessons | [MIT](LICENSE) | Use, change, and share it, keeping the copyright and license notice |
| Lesson text, this README, and pictures | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Use, change, and share them, including for pay, with credit to Monica Leslie and a note of any changes |

Much of this project was drafted by AI. Copyright may not cover material with no human authorship, so these licenses apply to whatever rights Monica Leslie holds.

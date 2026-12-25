# Teen Lab: How a GPU Works

A dark-mode lesson for teens: a word bank, a CPU and GPU paint race, pixel and AI math steps, and a pretend chip designer. Speeds and budgets are made up for practice. Source for GPU facts: https://blogs.nvidia.com/blog/whats-the-difference-between-a-cpu-and-a-gpu/

Build with `python3 build.py` from inside this folder. Code and page text were drafted by Perplexity Computer, an AI assistant; pictures were made with Nano Banana, a Google image model.

Fix: the Chip card first called a chip "a tiny circuit board," which was wrong. Added separate Circuit and Circuit board cards and a short card comparing the three (sources: All About Circuits, SwissChips). Monica Leslie chose the topic, audience, reading level and look.

Not tested yet: real phones and tablets, and use with students.

Added the six code annotation colors from the earlier code lessons to the buttons, labels and headings, plus a color key card, so students meet them before writing code.

## Rework: Paint Race and pixel game

- The race moved every 0.09 seconds, too fast to see. It now moves one tick per tap, or one every 1.4 seconds, with numbers on finished squares.
- Added a short video of two baking teams and a plain "what one square means" list.
- The video does not show exact speeds or 32 bakers, so the page says the boards keep the exact count. The last two seconds were cut because both teams cheered together, which looked like a tie.
- The first video request failed with a connection error. The second worked.
- The pixel game had no role or reason. Students now brighten a too-dark game level to find a key.
- Checked in a phone-sized browser. Not tested on a real phone or with students.
- The one race video is now two team cards that play on their own and loop, with no video controls. A tap pauses one. Devices set to reduce motion show a still picture until tapped.
- Race squares for the cupcake job are now drawn cupcakes, with a new frosting color each tick. The cake job keeps numbered squares because its steps are not cupcakes.
- The cake job now comes first: students see steps that must wait, then 64 jobs that can happen at once.
- Added a "Why does AI use GPUs?" card under the race, because the faster CPU worker can make the choice seem backwards.
- The CPU animation drifted: bakers reached into the middle and crossed tools. It was remade with each baker at a separate board, then cut before an extra cheer.
- GPU team redone in 3D with exactly 32 bakers, matching the boards. Each has a different frosting color but does the same job, which is how a GPU works on many pieces of data.
- The cake job is now five steps (mix, pour, bake, cool, frost), each with a drawing and word.
- Added a third card: four CPU bakers doing different jobs on separate orders. Kept apart from the race so the race stays a fair same-job comparison. Its first picture came out flat and was redone in 3D.
- First CPU card redone in 3D to match the other two, cut before an extra gesture.
- Moved the AI grid math card above the pixel game.
- Pixels & AI had two unconnected tasks. It is now one story: an AI guide scores three spots to find a key, then students light up the dark level so the player can see it.
- All tabs now follow one story: Nia's night bakery, the locked gate and the slow lights, with a button to the next stop.
- Chip Designer and Tested or built? had no context or pictures. They now follow the town lights story, with a chip diagram, two pictures and reasons for each answer.

- The key in the dark picture was two yellow squares and did not read as a key. A drawn key icon was tried first. It is now a zoomed box from a detailed picture of the locked gate. 64 pixels turned the real key into a blur, so the zoom uses 256 pixels (16 by 16).
- "Circuit, board or chip?" moved from Start to the Paint Race tab, above the race. It now follows Nia: power on, look inside her game player, then meet the CPU and GPU teams. It uses the three word bank pictures.
- "Tested or built?": the two pictures were too small side by side on a phone. They now stack, one above the other.
- Chip designer: the plain window shapes are now houses that light up, and the worker squares are now electricians in hard hats. Waiting workers turn gray with an orange line. The town shows 8 houses in a row so they are big enough to see on a phone.
- The top picture now moves (a short silent clip, tap to pause). The first try drew steam coming off the graphics card near the end, so only the first 3 seconds are used, played forward and back. It stays still for people who turn on reduced motion.

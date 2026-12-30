# Blind check
You answer practice questions WITHOUT the key, to find wrong keys and ambiguous items. Do not open question-bank/, public/data/ or scripts/show.mjs: they contain the answers.
1. Read docs-dev/FACTS.md.
2. For your set N, print about 40 at a time: `node scripts/blind.mjs export N 1 40`, then 41 80, and so on to the end.
3. Think each one through as an expert. If it turns on a product fact not in FACTS.md, grep the local docs in /private/tmp/claude-501/s/440216872764/scratchpad/docs/slim (cc, pf, mcp).
4. Write docs-dev/blind/setN.txt with the Write tool, one line per question: `<8-char id> <letter(s)> ru=<letter of the strongest wrong option> <note>`. Two answers are written together, like `AD`. For every item, find the runner-up and check that a fact in the stem really rules it out; if nothing does, that is a `?`. Leave the note after ru= empty when sure. If a second option is equally defensible, a fact looks wrong, the wording is broken, or the stem gives the answer away, write `?` and say why in under 20 words, naming the content of the option rather than its letter. Do not use `?` for mere difficulty.
Answer every question. Write the answers by hand, no script. Do not spawn agents or call the advisor. Reply only with the count and how many you marked `?`.

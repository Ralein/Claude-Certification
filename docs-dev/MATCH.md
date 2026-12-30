# Match check
Some edits pasted an option from one question into another. Find every question where that happened.
For your set N run `node scripts/match.mjs export N 1 45`, then 46 90, 91 135, 136 180, and read every item. Flag an item if:
1. an option's text (before ||) is about something else than its question, or
2. an option's text does not match its own explanation (after ||): the explanation talks about a different action or thing, or
3. the RIGHT option's explanation says it is wrong, a WRONG option's explanation says it is right, or the final => line contradicts the RIGHT option, or
4. a sentence is broken, or has words missing or repeated.
Do not flag style, difficulty or answers you would debate.
Write docs-dev/match/setN.txt with the Write tool: one line per flagged item, `<8-char id> <what is wrong, quoting a few words>`. If none, write `none`. No scripts to judge items, no agents. Reply only with the number read and the number flagged.

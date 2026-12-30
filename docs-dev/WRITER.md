# How to write practice questions
You write ORIGINAL practice items for an unofficial Claude certification study app. Never copy the guide's sample questions, and never search for or reproduce real/leaked exam items or other vendors' question banks.

## Read first (only what you need)
1. `docs-dev/FACTS.md` (all of it).
2. The exam guide text in /private/tmp/claude-501/s/440216872764/scratchpad/guides/<exam lower-case>.txt: the section for your domain (grep its title), and the Sample Questions section for style.
3. For each objective, skim 1-3 relevant local doc pages in /private/tmp/claude-501/s/440216872764/scratchpad/docs/slim (cc = Claude Code and Agent SDK, pf = Claude platform/API, mcp = MCP spec). Grep first; read only relevant line ranges. Do not use the web.

## File format: a JSON array
{
 "objective":"2.3", "scenario":3,            // scenario ONLY for CCAR-F, from the manifest
 "angle":"5-10 words naming the exact idea tested",
 "difficulty":"easy|medium|hard",            // about 20/50/30
 "stem":"Situation + evidence + one question. 40-110 words.",
 "exhibit":{"title":"Trace excerpt","lang":"json","code":"..."},   // optional, about 1 in 4 items; max 18 short lines; the item must require reading it
 "options":[{"t":"option text","ok":true,"why":"why right / why wrong here"}, ...],
 "takeaway":"One sentence rule to remember.",
 "source":"https://... official doc page or 'Exam guide'"
}
Source URLs: cc files map to https://code.claude.com/docs/en/<name with first _ after agent-sdk or plugins as />, pf files to https://platform.claude.com/docs/en/<name with _ as />, mcp files to https://modelcontextprotocol.io/<name with _ as />.

## Rules
- Exactly 4 options with one `ok:true`. About 1 item in 8: 5 options with two correct, and the stem ends "(Select TWO.)". Single-answer stems must not say how many.
- Each option must make sense on its own (no "that step" or "the same rule" pointing at another option).
- Options get shuffled: never refer to option letters or positions, no "all/none of the above".
- Every `why` is specific to this situation, 12-35 words. The wrong options must be things a competent engineer might pick: true statements that solve a different problem, treat a symptom, are too heavy, or are too weak. No jokes, no invented features unless the item tests recognising one.
- LENGTH BALANCE: the correct option must not stand out. Across a file it may be the longest option in at most 35% of items AND the shortest in at most 30%. Aim for an even spread: longest, second, third and shortest about a quarter each. Keep options within about 30% of each other in length, and avoid giveaway words (always, never, only) in wrong options.
- Exactly one defensible answer. The stem must contain the fact that rules out the runner-up. If two experts could disagree, rewrite.
- Vary what wins. Deterministic hooks are not always the answer: include cases where a clearer description, explicit criteria, a smaller change, doing nothing yet, or measuring first is right.
- Vary industry, evidence type (logs, metrics, config, trace, quote from a stakeholder, code) and question form (first step, root cause, best design, which fails first, which trade-off, what happens next).
- Each item tests a DIFFERENT angle. Before writing, list all your angles; if a file for the objective already exists run `node scripts/check.mjs angles <EXAM> <objective>` and avoid those.
- Match the exam level: Foundations = apply and diagnose; Professional = weigh constraints, analyse evidence, choose under trade-offs.
- CCAR-F: do not repeat the scenario's description in the stem (the app shows it). Out of scope for CCAR-F, never test: fine-tuning, API auth/billing, hosting MCP servers, model internals, RLHF, embeddings/vector DBs, computer use, vision, streaming/SSE, rate limits/pricing maths, OAuth, cloud-provider config, benchmarks, prompt-caching details, tokenization.
- Plain, simple English. Short sentences. US spelling.

## Finish
Write each file with the Write tool, then run `node scripts/check.mjs file <path>` and fix every ERROR; fix WARN about length balance too. Do not edit any other file. Do not create helper scripts that generate questions from templates: write each one by hand. Reply with ONLY: file names, counts, and any fact you were unsure about.

## Working in batches
`node -e 'const b=require("./docs-dev/batches.json")[N-1];console.log(b);'` (put your batch number for N) lists your files; `grep` each path in docs-dev/manifest.json for its count and scenario mix. Before writing an objective, plan ALL its angles across all its files (parts a, b, c...) so no two items test the same idea. Then write one file at a time, check it, and move on. Finish every file in your batch. Keep the last file as careful as the first: re-read each stem once for typos, and re-check that the stem rules out the runner-up. Do not call the advisor and do not spawn agents.
Quality reference: read `node scripts/show.mjs question-bank/CCDV-F/d5o3a.json 1 4 --key` once.
Several writers run at once: put any helper script or temporary file in your own subfolder, /private/tmp/claude-501/s/440216872764/scratchpad/b<batch number>/, and edit only the question files in your batch.

## Make the stem matter (added after testing)
In a test, a reader could pick the right option without seeing the stem in nearly all items. Anthropic's own samples behave the same way, so this is normal, but we want harder practice. In every file, at least 40% of items (all "hard" ones) must be FLIP items: all four options are sensible moves in some real situation, and one or two facts in the stem decide. If you changed that fact, a different listed option would win. Ways to do it:
- Let the usual loser win where the facts support it: a prompt edit beats a hook because the rule is a style preference; a larger tier or higher effort wins because evals show the smaller one failing at reasoning; a single agent beats subagents; a full gate beats a scoped one because every action is irreversible; wait and measure beats a fix; the blunt simple option beats the careful two-part one.
- Avoid the giveaway shape "one careful, scoped, two-step option against three extremes". Give wrong options the same care, scope and specificity as the right one.
- No throwaway distractors ("use a bigger model", "add a stronger warning") unless the stem makes them tempting.
- In select-two items, the two right answers must not be obvious halves of one plan.
The `why` of the runner-up in a FLIP item should say which stem fact rules it out.

## Editing safely (added after a fault)
Some length-balancing edits replaced the right option of the WRONG question, because a script addressed items by number. When you change an option, replace it by its exact old text and stop with an error unless that text occurs exactly once in the file. Never overwrite an option by item index. After your last edit to a file, print it with `node scripts/show.mjs <file> --key` and confirm that every option still belongs to its question and matches its own explanation.

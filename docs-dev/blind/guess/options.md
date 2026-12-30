
0200a6c3
A. Require a second approver for price changes so that two people review each summary
B. Lower the model's effort setting so that its summaries stay closer to the tool inputs
C. Ask Claude to restate its summary and confirm the numbers match before it calls the tool
D. Show the approver the actual tool arguments and execute only that approved payload

0463a957
A. Lower the newer judge's effort setting until its average score on live traffic returns to about 3.6
B. Score the frozen set with both judge versions and accept the new one only if it matches humans well
C. Subtract 0.6 from every new score so that the historical trend line stays comparable on the dashboard
D. Report the gain as a quality improvement, since a newer model should judge more accurately than before

04676cbd
A. Ask each subagent in its prompt to avoid touching files that another subagent is changing
B. Give each subagent a larger turn budget so that it can rerun tests until they settle down
C. Restrict the subagents to read-only tools and have them describe their fixes for review
D. Run each subagent with worktree isolation so it edits and tests its own copy of the repository

04db52b9
A. Neither yet, since 1,000 cases cannot support a cost comparison between two different designs
B. The workflow, since its model cost per case is almost five times lower than that of the agent
C. The workflow, since a p95 latency five times lower makes it the safer choice for support traffic
D. The agent, since lower human handoff cost outweighs its higher model cost and it meets the SLO

08e4c4cc
A. Add a system prompt note saying the earlier export was interrupted and can safely be ignored
B. Check the job status, then send a tool_result for toolu_81 reporting success, failure or unknown
C. Retry the same request with exponential backoff until the API accepts the restored conversation
D. Delete the last assistant message and replay the request so that Claude decides again what to call

0ca88b5b
A. Upgrade the routing classifier to a higher tier so that fewer requests are sent to the manual queue
B. Keep the workflow for common requests and give the unmatched ones to a bounded agent with those tools
C. Replace all 31 branches with one agent so that there is a single code path left to maintain
D. Add new branches each week for the most frequent patterns found when staff review the cases in the manual queue

0cfe6528
A. A fixed script that runs one scripted check per theory and reports whichever check fails
B. Independent subagents that each return one final report for the main agent to compare
C. A single agent told to consider each theory in turn and then pick the most likely one
D. An agent team, whose members message each other directly

0d22772f
A. The review step would be more reliable if it did not see the author's reasoning
B. Research steps produce large intermediate output that is never needed again later
C. Some requests need searches across six unrelated sources that could run at once
D. Measured failures trace to one tool with an unclear description, not to overload
E. Nearly every step needs the full ticket history and the decisions made just before

0f701671
A. Have each subagent return the whole text of every changed file for the orchestrator to write
B. Run each writing subagent in its own git worktree so that edits and tests stay separate
C. Give each subagent a larger context window so that it can track what the others changed
D. Prompt every subagent to re-read a file before editing it and to avoid breaking the tests
E. Add an integration step that merges the branches, resolves conflicts and reruns the tests

0f8a716d
A. Update the validation script to require the new logging library instead
B. Raise the retry limit and keep appending each new error message to the prompt
C. Add a stronger instruction telling the agent to satisfy the validator before the build
D. Give the agent few-shot examples of services that import the old logging library

10057956
A. Run the checker three times on the same full conversation and take the majority verdict
B. Ask the drafting agent to rate its own confidence and send only low ratings to the checker
C. Tell the checker to reject at least 15% of drafts so that its rate matches the expert panel
D. Give the checker only the draft, the source facts and explicit pass criteria, in fresh context

11608f06
A. Include the earlier findings, with file and line, in the review subagent's Task prompt
B. Run the job with --continue so the coordinator picks up the previous review session
C. Ask the subagent to report only issues that are new or still unresolved against that list
D. Tell the subagent to remember its findings so that the next push can build on them
E. Limit each new review to the files changed by the latest push and nothing else

126f43f7
A. Shipping and billing addresses both present but placed in each other's fields
B. A contract value on a second page that was never included in the request
C. A tax ID that the form refers to as "listed in the vendor master file"
D. A signature date left blank on the scanned original that was received
E. A date returned as "March 3rd" when the validator requires the YYYY-MM-DD form

12783f4e
A. Raise the pass threshold by the average score gain so that longer replies no longer pass more often
B. State in the rubric that length earns no credit and penalize padding, then re-check the matched pairs
C. Truncate every reply to a fixed character count before judging so that all replies look equally long
D. Swap the order of each pair and average both verdicts so the preference for length cancels out

15604382
A. Split labels into tuning and held-out sets, and report agreement only from the held-out set
B. Ask reviewers to relabel the production sample with the judge's verdicts shown beside each item
C. Keep revising on the same 80 examples until agreement reaches 100%, then freeze the judge prompt
D. Move to a larger judge model and keep the current prompt, which already scores 96% on the labels

1a40e27f
A. Before drafting a payment, so that bad invoices are stopped as early as possible
B. Before releasing wires that are above a set limit or go to an unverified vendor
C. After release, through a daily review of all wires recorded in the audit log
D. Before every tool call, so that a person sees each step the agent is about to take

1b7472af
A. The Claude API with US-only inference set on each request and AWS PrivateLink for networking
B. Claude in Amazon Bedrock, where AWS operates the inference stack and processes the prompts
C. Claude Platform on AWS, which bills through AWS Marketplace and authenticates with AWS IAM
D. The Claude API with a zero data retention arrangement, so nothing is stored after each response

1dbf65d4
A. Run claude -p on the runner in dontAsk mode with an explicit list of pre-approved tools
B. Claude Managed Agents with a cloud sandbox that clones the repository and runs the tests
C. A custom Messages API loop on the runner that reimplements file, search and shell tools
D. Run claude -p on the runner in bypassPermissions mode with a prompt listing forbidden actions

1e606120
A. Rewrite the description to say it traces data flow in legacy batch code and when to use it
B. Remove Read and Grep from the main agent so that it has to delegate any request about code
C. Expand the system prompt with more examples of COBOL tracing and the expected report format
D. Require engineers to name the subagent in each request that involves tracing legacy data

21cbee09
A. The workflow was built by the most senior engineer and has a clean, well tested codebase
B. Forms contain free-text notes that a model reads during one of the four workflow steps
C. Some team members have not built an agent before and would need training to maintain one
D. Every form follows the same steps in the same order, set by published filing rules
E. It meets its accuracy target at a fixed, predictable cost per form during the filing peak

23fc8dbb
A. Split along sections, give each subagent the definitions, and add a cross-reference pass
B. Keep equal chunks and have each subagent guess the meaning of any term it cannot find
C. Keep equal chunks but overlap each one with a page from the chunk before and after it
D. Process the chunks one at a time, passing all earlier text forward to each new subagent

24a40775
A. The changing user message breaks the prefix, so the system prompt cannot be reused
B. The cache entry expired between calls, so each request had to start over again
C. The marked prefix is shorter than the model's minimum, so it is processed uncached
D. Caching takes effect after the same prefix has been sent several times in a row

262a128d
A. About $60, since all of the repeated prefix is no longer billed
B. About $54, since the prefix cost falls from $60 to roughly $6
C. About $45, since cached tokens are billed at a quarter of the price
D. About $30, since caching halves the price of the repeated prefix

2a1dd314
A. Raise the turn limit on every worker so that each one can read further into its results
B. Add a deduplication agent that merges the three summaries before the supervisor reads them
C. Have the supervisor give each worker a distinct scope, the questions to answer and an output format
D. Increase the number of search subagents to six so that more of the sources get covered

2b6dfa79
A. One subagent that takes all 300 modules and handles them in turn
B. The same turn-by-turn delegation with a much stronger instruction to never skip any module
C. A dynamic workflow script that runs the phases and passes results in code
D. An agent team of 30 teammates that message each other to divide the modules among them

2b9a14c6
A. Omitting a version means latest at run time; the fix itself is defective
B. The lead pinned the worker's version when saved; resend its agent list
C. The worker is cached in old sessions; archive every old session thread and wait
D. Inline agents override listed ones; disable them to force use of the new version

2bb9fe59
A. The Agent SDK on internal servers, with a shared session store and a custom resume service
B. Claude Managed Agents with a cloud environment whose limited networking allows the database hosts
C. Claude Managed Agents with a self-hosted sandbox running inside the internal network
D. A Messages API loop on internal servers that executes each tool call and saves history

2bde3202
A. Log each database write with the email identifier so that fraud can be traced afterwards
B. Keep bank changes and payments in a separate step that checks records and requires approval
C. Run the same subagent on the most capable tier so that it recognizes manipulation attempts
D. Add a system prompt rule that the subagent must ignore any instructions found inside emails
E. Give the email-reading subagent no write tools and have it return only typed, validated fields

2e68bbba
A. Cap that subagent's turns and have the report clearly label its litigation section as partial
B. Add more subagents to the other four research areas so that the whole run finishes sooner
C. Raise the concurrency limit so that more capacity goes to litigation
D. Run the five subagents one after another so that the supervisor can watch each in turn

2e771166
A. Split into four agents, since specialists with focused prompts will each produce better code
B. Split into four agents and let them work at the same time on separate git worktrees
C. Keep one agent but start a fresh session for each of the database, API and UI stages
D. Keep one agent, since each step depends on the last and handoffs would lose shared detail

30f18953
A. Write a PreToolUse hook that parses each edit and denies any function not named with a verb
B. Add a second agent that reviews each edit and sends non-conforming names back for rework
C. Add a CI check that fails the build whenever a new function name does not begin with a verb
D. Describe the naming preference and the accepted exceptions in CLAUDE.md, then watch how well Claude follows it

3104d075
A. Pass at 4, and add a line to the judge prompt asking it to be careful about regulatory wording
B. Pass at 3, because it has the lowest total number of wrong decisions across the held-out set
C. Pass at 5, because it is the only threshold shown that lets through at most 2% of bad drafts
D. Pass at 4, because it stops most bad drafts while sending far fewer good ones to a writer

31bf4e8e
A. Set a low max_turns value so that the run ends before an unreviewed deploy happens
B. Leave deploy_prod out of allowed_tools so that the agent cannot call it unprompted
C. Implement canUseTool to send the pending deploy_prod call to the release manager
D. Add a system prompt rule that deploy_prod requires the release manager's consent first
E. Add an ask rule for the deploy_prod tool in the settings that the SDK loads

32339e24
A. Replace the agent with a fixed workflow so that no run can ever loop on a failing search
B. Move all runs to a smaller model tier so that the long ones cost less each time they happen
C. Add a system prompt line asking the agent to stop searching once a query has failed twice
D. Set turn and budget limits on each run, with a defined handoff when a limit is reached

323f90a3
A. Create a new session per follow-up and paste the specialist's last report into each one
B. Delegate to a subagent and send follow-ups to its thread
C. Start a dynamic workflow run, then send the follow-ups to the threads inside that run
D. Consult an advisor model and direct follow-ups to the advisor

32f4b2da
A. Join the outputs into one tool_result block that carries the first tool_use ID of the turn
B. Send this user message first, then the results for any other calls in later user messages
C. Set disable_parallel_tool_use so that Claude requests at most one tool in each of its turns
D. Collect a tool_result for every tool_use block, then append them all in one user message

32fb61df
A. Change the default policy to auto so the server decides which calls a person must see
B. Keep the policy and instruct the agent to ask in chat before it calls delete_project
C. Add a configs entry setting delete_project to always_ask and keep the default
D. Change the default policy to always_ask so every call to this server waits for a person

335c428f
A. Resume with fork_session enabled so that the new node receives a complete copy of the earlier session
B. Switch from resume to continue so the SDK reloads the newest state found in the project directory
C. Persist the working directory and memory files through a mounted volume or a sync to object storage
D. Add retries inside the adapter's append method so that every file the agent writes reaches the store

33e9e181
A. Tell the report subagent in its prompt to drop any claim whose source field is empty
B. Check the array in code and return uncited claims to synthesis before invoking the report step
C. Ask the coordinator to read the synthesis output and confirm that the citations look complete
D. Raise the effort level of the synthesis subagent so that it attaches sources more carefully

349a0419
A. Set background to true in its definition so results arrive first
B. Tell the orchestrator to wait for the test runner before editing
C. Raise the test-runner subagent's turn limit so that it can finish its work much sooner
D. Add a retry that launches the test runner again whenever no failing tests are listed

34e4b7dc
A. A weekly regression evaluation that runs several thousand prompts before a release review
B. The chat assistant that answers policyholders while they are waiting on the website
C. A fraud check that must approve or hold each payment within a few seconds
D. A phone agent helper that suggests replies to staff during a live customer call
E. Nightly tagging of the day's claim notes, which analysts read the next afternoon

3861b165
A. A rule that all features stay deterministic workflows until a central board approves an exception
B. One approved agent template that every team must use, since a single design is the easiest to support
C. A shared prompt library that teams copy from, leaving testing and limits to the judgment of each team
D. Shared requirements for evals, tracing, limits and tool permissions, with criteria for choosing a pattern

38715f84
A. Set the concurrency limit to one subagent so that every question spawns less parallel work
B. Cache the full answers of all three subagents so that repeated questions cost nothing
C. Remove the subagents entirely and let one agent handle both simple and complex questions
D. Tell the orchestrator when to answer directly and when a task justifies delegating work

3874225a
A. Add a second secrets-scanning worker and merge the findings from both before judging
B. Tell the orchestrator to double-check empty finding lists before passing
C. Retry the whole orchestration automatically whenever the total finding count is zero
D. Require a status and coverage field from each worker, and block the pass when any worker failed

395e9b85
A. Give the reconciler the filing and have it extract the tables and footnotes a second time
B. Run both extractors in parallel, then spawn the reconciler with their outputs in its prompt
C. Run all three subagents one after another so that each step finishes before the next begins
D. Tell the reconciler to wait until both extractors finish before it reads their figures

3a28cd65
A. Proceed with the migration, then post a notice so the engineer can review it afterward
B. Cancel the whole release pipeline and discard the prepared migration and its test results
C. Hold the migration, escalate to a second approver, and let unrelated steps continue
D. Proceed only when Claude rates its own confidence in the migration as very high

3d630f6a
A. It runs, but country results skip the lead, so ask regional-lead to forward every report
B. Creating the lead fails on geography, so pin the same inference region on all five of the agents
C. Creating the lead fails validation, so list the three country agents directly under the lead
D. It runs, but the threads share one context, so give each country agent its own session

3d88769f
A. Ask the customer to open a separate chat for each concern so none gets lost
B. Start a fresh session for each concern with no shared history and send three separate replies
C. List each concern, investigate them in parallel with shared customer context, and answer once
D. Escalate any message with more than one concern, since these are complex cases

3dea8928
A. Fail over to continue instead of resume so the newest complete transcript is chosen on the next run
B. Rely on the SDK's automatic retries, since it re-sends a timed-out append until the store accepts it
C. Recover the dropped batch from the local transcript that the subprocess wrote before mirroring it
D. Alert on mirror_error, make append reliable within its timeout, and treat such a run as incomplete

3e2b9f89
A. Confirm that the harness and each feature the design needs are offered on that platform, and plan a fallback
B. Present the design as planned, since the same Claude models are offered on every cloud platform
C. Keep the design and add a gateway that translates Managed Agents calls into Foundry model requests
D. Present the design and plan to call the first-party API for sessions while models stay on Foundry

3f90799d
A. Add an evaluator model that reviews each finished run and reports any case where the order was wrong
B. Add a numbered procedure to the system prompt that states the sanctions check must come before any transfer
C. Drive the required steps from code in a fixed order, calling the model inside the steps that need judgment
D. Raise the effort level so the agent plans the whole closure carefully before it starts calling tools

428c90da
A. Remove the deployment credential from the session vault that is attached to the lead
B. Disable inline agents for subagents but leave the workflow setting at its default value
C. Add a system prompt line forbidding the lead to create inline agents
D. Turn off inline agents for both subagents and workflows, and list the approved agents in each

45bb8130
A. Only a one-line verdict per region, discarding the raw output
B. The first few hundred rows of each result, truncated so that all eight reports can fit
C. A short structured summary of the region, plus a reference to a file that holds all of the raw rows
D. The full rows as before, with the supervisor moved to a model with a much larger window

45e9d8f1
A. Write the checkpoint before calling the provider, and mark the step complete so a restart skips it
B. Add an instruction telling Claude to check the conversation for an earlier payout before paying a claim
C. Derive a stable key from the claim and step, record the intent first, and send the same key on replay
D. Generate a fresh idempotency key for each tool call and store it together with the result checkpoint

45febf0e
A. Have the orchestrator put the governing law and other constraints into each delegation prompt
B. Raise the reviewer's effort level so that it reads the contract more carefully before answering
C. Add a second subagent that checks each finding and removes any citation from outside Germany
D. Move the clause reviewer to a more capable model so that it can infer which jurisdiction applies

48aa5733
A. Gate the delete tool in code, through the approval callback or a hook, before it can execute
B. Log every deletion with its arguments and alert the on-call engineer right after it completes
C. Add a supervisor agent that reviews each proposed deletion and approves the ones that look safe
D. Rewrite the system prompt with stronger wording and several examples of asking for approval

49f0ae17
A. Capture the exact requests and responses that the library exchanges on failing runs and read them
B. Switch to a higher model tier so that the key instruction is followed more reliably across all runs
C. Rewrite the agent directly on the Messages API so that every prompt is under the team's control
D. Repeat the key instruction several times across the configuration fields that the library exposes

4aa6ce88
A. Require a second controller to approve each prompt after the first
B. Remove approvals and sample completed journal entries in a weekly audit instead
C. Add a mandatory ten-second delay before any approval button becomes clickable
D. Auto-allow read-only calls and review postings with their evidence

4adf66ed
A. Add a second model that reviews each day's transcripts and flags unapproved closures
B. Have the tool layer refuse closure unless a valid supervisor approval record exists
C. Rewrite the rule in capital letters near the top of the prompt and add two worked examples
D. Remove the closing tool so that supervisors perform every account closure by hand

4b2149c2
A. Tell the agent in the system prompt to skip irrelevant log lines
B. Clear old tool results from the context once the agent has used them
C. Submit each turn of the agent loop through the Message Batches API
D. Have the log tool filter and return only matching lines with brief context
E. Lower max_tokens so that each of the agent's replies is shorter

4b7cd04a
A. Run the loop in the firm's own service and tell operations that it now owns state and on-call
B. Run the nightly work through Message Batches so that no interactive session state exists
C. Use Claude Managed Agents and delete each session through the API as soon as it finishes
D. Use Claude Managed Agents with a self-hosted sandbox so that files stay on company hosts

4c9293f9
A. Replace the manager with a second model that approves or rejects each edit automatically
B. Remove the gate, since a 99.6% unchanged approval rate shows that the agent is reliable
C. Gate only safety-procedure edits, and publish other edits with sampled review and restore
D. Keep the gate on all edits and add a minimum review time before the button becomes active

4cd0e4ee
A. Migrate it and give the agent a tool for looking up past headlines so that the move adds value
B. Rewrite it as a chain of three calls so that it matches the shape of the framework's templates
C. Migrate it to the agent framework so that all features share one logging and deployment path
D. Keep the single call, record why it is exempt and note the metrics that would reopen it

4d37bd6f
A. Give every subagent the returns tools so that whichever one is chosen can finish the job
B. Expand the returns agent's own system prompt with the full returns policy and worked examples
C. Rewrite each description to say which requests that agent handles and which it should not
D. Add a second model call that reviews every delegation and redirects any that look wrong

4e1c4886
A. A general workflow engine, which models every edit and test cycle as a node in a fixed graph
B. The Message Batches API, which runs large numbers of requests without the team managing each one
C. The client SDK's tool runner, which drives the loop for the tools that the team has defined
D. The Claude Agent SDK, which supplies these tools and controls in a process they operate

4e7c34c0
A. Lower the concurrent subagent limit and dispatch the repositories in smaller batches
B. Replace the subagents with one long session that audits all repositories in sequence
C. Lower max_tokens on each subagent request so that the fleet stays under its output limit
D. Track each repository's status durably and rerun only the ones that failed or are missing
E. Allow deeper subagent nesting so each repository audit can be split among more workers

500742f0
A. Run the three subagents one after another so that each can avoid what the previous one read
B. Give each subagent a distinct scope with named sources and state what is out of bounds
C. Have the synthesis step remove duplicate findings before it writes the final research report
D. Increase the number of subagents to six so that more of the available material gets read

565bf387
A. Keep the agent and strengthen its instructions to refuse refunds above the stated policy limits
B. Keep the agent and have a second agent review each refund after it has been sent to the customer
C. Return the whole dispute process to the rules engine so that no model can ever issue a refund
D. Let the agent investigate and propose a refund, and let code enforce policy and execute it

56c21b55
A. A lower max_tokens value so each response costs less
B. A daily dashboard alert that fires when total agent spend leaves its usual range
C. A sharper instruction giving the preferred number of subagents for each kind of request
D. A maximum budget on the query, with its error result handled

57243e8d
A. Retry the process_refund call whenever it fails, up to three attempts with a short backoff
B. Force the process_refund tool through tool_choice so the request always matches the expected shape
C. Check the amount against the disputed line items from lookup_order, and return a specific error on mismatch
D. Add a schema description saying refund_amount is the disputed item's price and not the total of the whole order

59c41ca3
A. Repeat the request with a stronger note that the function must be correct
B. Give Claude the failing test inputs with their expected and actual outputs
C. Ask for five alternative implementations and run the tests on each
D. Switch to plan mode and request a design for the whole date module

59d6fc7b
A. Add few-shot conversations where the agent checks the return window before every refund
B. Have process_refund reject any order that lookup_order has not confirmed as eligible
C. Move the rule to the top of the system prompt and explain the financial risk of skipping it
D. Run a nightly audit that flags refunds lacking an eligibility check and sends them to finance

5a010137
A. Require a structured result with completion status, files covered and files not read
B. Instruct the synthesis subagent to be skeptical of any summary that seems too short
C. Have the subagent return its full transcript so that synthesis can see every step it took
D. Raise the subagent's turn limit well above what 15 files should ever require

5c35879d
A. The run was cut off, so treat it as partial and resume the subagent to cover contracts 38 to 60
B. The turn limit is at fault, so remove it from the definition and accept this report as final
C. The subagent hallucinated a clean result, so rerun all 60 contracts on a more capable model tier
D. The clause wording is unusual, so add few-shot examples of change-of-control language to the prompt

5d96be22
A. Deny the send with a reason, and have a nightly job start a fresh session to try the task again
B. Await the approver inside the canUseTool callback and raise the container lifetime to two days
C. Return defer from a PreToolUse hook, store the session ID, and resume once a decision arrives
D. Have the system prompt tell Claude to end its turn and wait until someone types approval

5dc877f4
A. Run a third subagent and accept whichever figure two of the three subagents end up reporting
B. Report both figures with source and date, apply a stated precedence rule, and flag the conflict
C. Always keep the most recent figure and drop the older one so that the report reads cleanly
D. Give the midpoint as a range from 1,200 to 2,100 and leave out sources so that the report stays short

5ee72772
A. Double the offline set using synthetic variations of the 300 cases, then cut over fully if the results hold
B. Run the agent in shadow on live traffic, with actions disabled, and compare its decisions with the old ones
C. Cut over fully and keep the old workflow code available so the team can roll back if complaints rise
D. Send half of the live claims to the agent in an A/B test so that real outcomes accumulate quickly

5f9f4080
A. Catch every error inside the subagent and return an empty result so that the run continues
B. Retry every error with exponential backoff until it succeeds or the job's time window ends
C. Retry transient errors a few times locally, and escalate others with attempts and partial data
D. Send every error straight to the orchestrator so that one component decides how to recover

60e474c3
A. Send the earlier user and assistant turns in the messages array along with each new message
B. Enable prompt caching on the system prompt so that earlier turns stay available between requests
C. Add a system prompt line asking Claude to remember every hotel it has recommended to the user
D. Send the message ID of the previous response so that the API can reload the stored conversation

63de0399
A. A higher effort level on the author so that the first draft is much more often correct
B. A forked verifier that inherits the author's whole conversation
C. A fresh verifier given only the policy, claim facts, draft and checklist
D. A second self-review turn asking the author to be more critical of its earlier reading

656fbc8c
A. Claude Managed Agents, with one sandbox session and stored history for each review
B. Headless Claude Code started by a queue worker, with its built-in tools switched off
C. The Agent SDK, which spawns a subprocess with a shell and session files for each review
D. A Messages API call with one client tool, inside the retailer's existing service

681f1e78
A. The session ID and timestamp so that engineering can reconstruct the conversation if asked
B. The raw JSON from every tool call in the session, listed in the order the calls were made
C. A short note that the customer disputes a charge and asked for help from a person
D. Customer ID, the duplicate charge found, the credit amount, and the recommended action

6af69ba5
A. Set the runtime's limits on spawn depth and concurrency, plus a spend cap for each query
B. Alert the on-call engineer when the daily token total passes a threshold set by finance
C. Use a smaller model for every subagent so that each extra spawn costs much less
D. Rewrite the prompt to explain the cost of extra subagents and repeat the limit at the end

6af7a4d6
A. Cap the loop at one revision round and keep checking the pass rate on samples of live output
B. Keep three rounds but move the critique call to a smaller tier to reduce the cost of each
C. Remove the critique and revision loop entirely and ship the first draft of every item
D. Keep two rounds, since that setting has the highest pass rate measured in the evaluation

6ca6ae26
A. Prompt the coordinator to issue all three Task calls together in a single response
B. Move the search subagent to a smaller, faster model tier so the three waits add up to less
C. Lower each search subagent's maximum turns so that every one of the three calls finishes sooner
D. Merge the three subtopics into one Task call that asks a single subagent to cover them all

6f6ea082
A. Build an eval set from the past queries and measure the simplest design against a target
B. Build the pipeline, since deterministic designs are the safer default for supplier matters
C. Build the agent, since it can handle query types that nobody has thought of at this stage
D. Build both designs completely, release each to half of suppliers and compare the complaints

70d58dc8
A. Mirror transcripts to durable storage with a SessionStore and resume by session ID
B. Pin every session to one pod by hashing the session ID at the load balancer
C. Add a CLAUDE.md instruction telling the agent to recall earlier work first
D. Have the application call continue instead of resume when a user returns

7250cb47
A. Lower the main agent's effort level so it changes less
B. Instruct the subagent in its own system prompt to quote the clauses much more carefully
C. Replace the subagent with a second main-agent turn that extracts the clauses again
D. Instruct the main agent to reproduce the quoted clauses word for word

737e1a01
A. Rebuild the process as an agent that can reread the pay stubs whenever a later step looks doubtful
B. Move all four steps to the highest capability tier and compare end-to-end accuracy before deciding
C. Run the whole workflow three times per application and accept the answer that two of the runs share
D. Improve the extraction step with better inputs, instructions and checks, then re-run the step evals

73f6949a
A. The threads share conversation history, so archive each one before the next starts
B. The lead lost three reports to compaction, so raise the session's token budget
C. The subagents inherited one system prompt, so define each region as its own agent
D. The threads share a filesystem, so assign each subagent its own output path

740ac6c3
A. State what counts as enough evidence, when to stop, and the exact fields to return
B. Ask the orchestrator to rewrite each returned essay into one common format afterwards
C. Set a low turn limit so that every run ends at about the same number of tool calls
D. Add a sentence telling the subagent to be thorough but concise in all of its work

74b35a92
A. Use a more capable judge model so it can resolve the cases where the two clinicians disagree
B. Label many more answers with both clinicians so that the kappa estimate becomes more stable
C. Tune the judge prompt against the first clinician's labels, since the judge already matches them better
D. Have the clinicians review disagreements and agree on a rubric with concrete examples, then relabel

74b54229
A. Add a second Claude call that re-reads each invoice and approves the totals before posting
B. Have post_invoice compute the sum itself and reject mismatches with the two figures
C. Add a JSON schema that marks the total and every line item amount as required numbers
D. Ask Claude to show its addition step by step in the reply before it calls post_invoice

759de790
A. Run the same overall-quality prompt five times per draft and average the scores to reduce noise
B. Grade separate criteria such as deadline stated and no outcome promised, each with a clear definition
C. Widen the scale to 1 to 100 so that the judge has more room to separate strong drafts from weak ones
D. Tell the judge to be much harsher and to use the full range of the scale when it scores each draft

75d49b15
A. Remove the Thai items from the calibration set so the reported figure reflects the judge's ability
B. Require human review for Thai releases until the judge is validated on that language
C. Accept the gate as it stands, since 92% overall agreement is above the usual release standard
D. Lower the judge's pass threshold for Thai responses so that fewer acceptable answers are blocked
E. Label more Thai examples, analyze the disagreements, and recalibrate and report by language

76c0838a
A. Run the file finder on a smaller tier and check evals still pass
B. Cap the file-finding subagent at two turns so that it cannot spend much
C. Remove the file finder and let the main agent search the code itself
D. Move the main agent to a smaller tier and keep every subagent on the most capable one

7842c7a6
A. Send all messages through the Batch API so that each one is billed at the discounted batch rate
B. Remove the rarely used tools from the agent so that every message carries far fewer tool definitions
C. Classify each message first, handle simple ones with a short fixed path and send disputes to the agent
D. Move the whole agent to the smallest model tier so that both kinds of message cost much less

7b00fc21
A. Have subagents return short structured findings and file paths to any detail saved elsewhere
B. Reduce the number of subagents to 12 so that the returned files still fit in the orchestrator
C. Move the orchestrator to a model with a larger context window and keep the return format as is
D. Switch on automatic compaction in the orchestrator and keep the subagents returning full files

7bb9790b
A. The plan is approved automatically; add a human gate elsewhere
B. The teammate skips planning when spawned; restart the lead in manual mode instead
C. The plan waits for the engineer's approval; the current setup already meets policy
D. The lead reviews it and rejects weak plans; that satisfies it

7c86e9ca
A. Package the skill, hook and server settings as a plugin and publish it in an internal marketplace
B. Ask each squad to own its copy and review all the copies together during a quarterly audit
C. Paste the skill's instructions into an organization CLAUDE.md file that loads in every session
D. Keep a master copy on the platform team's wiki and ask each squad to paste in the latest version every sprint

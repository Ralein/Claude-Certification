# Verified fact sheet (checked against official docs, 30 Dec 2026)
Use exact names, numbers, flags or limits ONLY if they are here or you confirmed them in the local docs. Otherwise write the item without the number.

## Models and generation
- Current tiers: Haiku 5.5 (fast, cheapest, high volume), Sonnet 5.6 (balanced), Opus 5.6 (complex agentic coding, enterprise work), Fable 5.2 (highest capability, long-horizon). Prefer tier names ("a smaller tier", "Haiku tier") in stems; versions date quickly. IDs: claude-haiku-5-5, claude-sonnet-5-6, claude-opus-5-6, claude-fable-5-2.
- List price per MTok in/out: Haiku 5.5 $0.10/$0.50 (prompts up to 100k tokens), Sonnet 5.6 $2/$10, Opus 5.6 $4/$20, Fable 5.2 $8/$40. If arithmetic needs prices, STATE them in the stem.
- Adaptive thinking (`thinking: {"type":"adaptive"}`): Claude decides per request whether and how much to think; no token budget. Depth is steered by effort.
- Effort: `output_config.effort` = low | medium | high | xhigh | max. Defaults are model-specific (Opus 5.6 = medium; Fable 5.2 = high). Tuning effort is often better than switching models.
- Prefilling the last assistant turn is NOT supported from Claude 4.6 models on (400 error). Use structured outputs or instructions.
- Forced tool use (`tool_choice` any/tool): response starts with the call and has no thinking; some models reject it. `auto` works everywhere.
- Same input can give different outputs; never promise determinism from any sampling setting.

## Messages API
- stop_reason: end_turn, max_tokens, stop_sequence, tool_use, pause_turn (server-tool loop hit its iteration limit: send assistant content back to continue), refusal (HTTP 200; read stop_details; retrying same model repeats it), model_context_window_exceeded (treat as truncated).
- API is stateless: send full history each call. All tool_result blocks for a turn go in ONE user message, first in content, each matching a tool_use id. Tool failure: tool_result with is_error true.
- Streaming order: message_start, then content_block_start / content_block_delta / content_block_stop per block, message_delta (stop_reason, usage), message_stop (terminal). Errors can arrive mid-stream after HTTP 200.
- Errors: 400 invalid_request_error, 401 authentication_error, 403 permission_error, 404 not_found_error, 413 request_too_large, 429 rate_limit_error (retry-after header usually), 500 api_error, 504 timeout_error, 529 overloaded_error. Retry 429/5xx/529 with backoff + jitter; do not retry 400/401/403/413 unchanged.
- Rate limits: RPM, ITPM, OTPM per model class, token bucket. By default cache READS do not count toward ITPM; uncached input and cache writes do. A higher max_tokens has no OTPM downside.
- Structured outputs: `output_config.format` type json_schema (JSON in text block); `strict: true` on a tool guarantees tool name/input schema. Schema-valid does not mean semantically correct. Truncation (max_tokens) and refusal can still break the shape: check stop_reason. Citations + output_config.format together = 400.
- Files API: upload once, reference file_id; files persist until deleted or expired; only files created by skills/code execution can be downloaded.
- Context editing clears old tool results/thinking by rule; compaction replaces old turns with a summary; memory tool persists notes across sessions; tool search defers tool definitions (55k tokens of definitions typical for 5 servers, cut by over 85%).

## Prompt caching
- Prefix order tools -> system -> messages; exact prefix match; up to 4 breakpoints; 20-block lookback; TTL 5 min default (refreshed free on use) or 1 hour.
- Write 1.25x base input (5m) or 2x (1h). Read 0.1x base as the standard multiplier; some newer models are cheaper still. State the multiplier in the stem if used.
- Changing tool definitions invalidates everything; changing system invalidates system+messages; tool_choice or images only messages. Minimum cacheable length is model-specific (512 to 4,096 tokens).
- Top-level `cache_control` = automatic caching (moves the breakpoint forward). Usage fields: cache_creation_input_tokens, cache_read_input_tokens, input_tokens (uncached remainder only).

## Message Batches
- 50% discount; most finish within 1 hour, expire at 24 h, no latency SLA; 100,000 requests or 256 MB; results kept 29 days, may be out of order: match by custom_id. No streaming. One request cannot do client-side multi-turn tool loops mid-request. Server tools work.

## Claude Code
- Settings precedence, high to low: managed > command line > .claude/settings.local.json > .claude/settings.json > ~/.claude/settings.json. Permission lists merge; deny beats ask beats allow.
- Memory: managed CLAUDE.md, ~/.claude/CLAUDE.md (only you), ./CLAUDE.md or ./.claude/CLAUDE.md (team), ./CLAUDE.local.md (you, this project), subdirectory CLAUDE.md loaded when working there. Files are concatenated as context, not enforced. Target under 200 lines. `@path` imports, max depth four hops. .claude/rules/*.md; with `paths:` frontmatter they load only for matching files. /memory shows loaded files.
- Permission modes: default (manual), acceptEdits, plan, auto (classifier checks), dontAsk (denies anything that would prompt; for locked-down CI), bypassPermissions (isolated containers only).
- Headless: `claude -p`, `--output-format text|json|stream-json`, `--json-schema`, `--max-turns`, `--max-budget-usd`, `--allowedTools` (pre-approves), `--disallowedTools` (denies), `--tools` (restricts built-ins), `--permission-mode`, `--resume <id or name>`, `--continue`, `--fork-session`, `--append-system-prompt`, `--bare`, `--mcp-config`, `--strict-mcp-config`, `--worktree`.
- Skills: .claude/skills/<name>/SKILL.md; frontmatter description, argument-hint, disable-model-invocation, user-invocable, allowed-tools, disallowed-tools, context: fork, agent, model, effort, paths. Only descriptions sit in context until invoked. Custom commands (.claude/commands/) still work and are merged into skills.
- `allowed-tools` in a skill: current docs say it PRE-APPROVES tools; the CCAR-F guide says it restricts access. Do not write an item whose key turns on that difference.
- Hooks: PreToolUse (can block), PostToolUse, PostToolUseFailure, UserPromptSubmit, Stop, SubagentStop, SessionStart, PreCompact, etc. Exit 2 = blocking error with stderr fed to Claude; exit 1 is non-blocking. JSON permissionDecision allow/deny/ask. A hook "allow" does not override deny rules.
- PostToolUse fires only after a tool call SUCCEEDS and can replace the output (updatedToolOutput). A failing call (for example a Bash command with a non-zero exit) fires PostToolUseFailure instead, which can add feedback but not rewrite output. readOnlyHint affects scheduling in the Agent SDK, not in a hand-written Messages API loop: name the surface in the stem.
- Subagents: .claude/agents/*.md; own context window; do NOT see the parent's conversation, only the prompt they are given; return a summary. Fields tools, disallowedTools, model, permissionMode, maxTurns, skills, mcpServers, hooks, memory, isolation: worktree. The spawning tool was "Task" and is now named "Agent" (Task still works as an alias). In CCAR-F items say "Task tool" as the guide does and mention the rename in the rationale when relevant.
- MCP scopes: local (~/.claude.json, this project, default), project (.mcp.json, shared), user (~/.claude.json, all projects). `${VAR}` and `${VAR:-default}` expansion. HTTP recommended for remote; SSE deprecated; stdio for local processes.
- Org control: managed settings; allowedMcpServers/deniedMcpServers + allowManagedMcpServersOnly; managed-mcp.json; extraKnownMarketplaces + enabledPlugins; allowManagedPermissionRulesOnly; allowManagedHooksOnly; permissions.disableBypassPermissionsMode = "disable".
- Plugins bundle skills, agents, hooks, MCP servers; distributed via marketplaces.

## Agent SDK and Managed Agents
- Permission evaluation: hooks, deny rules, ask rules, permission mode, allow rules, canUseTool. Deny holds even in bypassPermissions.
- continue = latest session in directory; resume = specific session id; fork = new session copying history, original unchanged. Sessions store conversation, not file changes.
- max_turns ends with ResultMessage subtype error_max_turns. The loop ends when a response has no tool calls.
- Managed Agents (beta): Anthropic-run harness; concepts agent, environment (cloud or self-hosted sandbox), session, events. Stateful, so NOT eligible for ZDR (except self-hosted under Legacy ZDR). Available on Claude API, Amazon Bedrock, Claude Platform on AWS and Google Cloud (Anthropic managed), with differences; not everywhere.

## MCP (spec 2026-07-28)
- Transports: stdio, Streamable HTTP (single POST endpoint; no protocol-level sessions; GET stream removed). HTTP+SSE is legacy. Servers must validate Origin; local servers bind to localhost.
- Primitives: tools (model-controlled), resources (application-controlled), prompts (user-controlled). Roots and Sampling are deprecated.
- Tool execution errors: result with isError true (model can self-correct). Protocol errors: JSON-RPC errors. Never pass a client's token through to upstream APIs (token passthrough forbidden); validate token audience.
- Thinking blocks and model switches: a block the new model cannot read NEVER causes an error; the API drops it for that request, does not bill it, and the reasoning is unavailable. Keep sending the full history unchanged. Errors come only from editing earlier content (prefix check, on newer models) or from an unsupported thinking type.

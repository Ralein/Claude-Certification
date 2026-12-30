// Single source of truth for exam format, domains and objectives (from Anthropic's exam guides).
import { writeFileSync } from "node:fs";
const D = (name, weight, objectives) => ({ name, weight, objectives });
const exams = {
  "CCDV-F": {
    title: "Claude Certified Developer – Foundations", short: "Developer Foundations", guide: "v1.1, effective December 7, 2026",
    items: 70, scored: 60, minutes: 120, fee: 125, scenarioDraw: null,
    domains: [
      D("Agents and Workflows", 17, ["Architecture and Runtime Selection", "Agent SDK Construction and Hooks", "Agent Pattern Diagnosis"]),
      D("Applications and Integration", 20, ["Messages API Mechanics", "Application Boundary and Surface Behavior", "Configuration and SDLC Integration", "Integration Resilience"]),
      D("Claude Code", 8, ["Claude Code Operation", "Claude Code Customization and Extension"]),
      D("Eval, Testing, and Debugging", 10, ["Evaluation Design", "Failure-Mode Diagnosis"]),
      D("Model Selection and Optimization", 12, ["Generation Mechanics and Model Options", "Model Tier Selection and Release Planning", "Cost Diagnosis and Optimization"]),
      D("Prompt and Context Engineering", 15, ["Context Management for Long-Running Sessions", "Prompt Revision", "Structured Output and Defensive Parsing", "Grounding and Source Citation"]),
      D("Security and Safety", 8, ["Prompt Injection and Jailbreak Defense", "Deterministic Guardrails and Least Privilege", "API Key and Credential Handling"]),
      D("Tools and MCP", 10, ["Tool Design and Response Shaping", "MCP Server Development and Integration", "Capability Mechanism Selection"]),
    ],
  },
  "CCDV-P": {
    title: "Claude Certified Developer – Professional", short: "Developer Professional", guide: "v1.0, effective November 2026",
    items: 70, scored: 60, minutes: 120, fee: 175, scenarioDraw: null,
    domains: [
      D("Advanced Agent Architecture and Orchestration", 17, ["Multi-Agent Orchestration", "Durable Execution and State Management", "Architecture Selection at Scale", "Context and Memory Architecture"]),
      D("Production Integration, Reliability, and Knowledge Grounding", 20, ["Reliability Engineering for Claude Services", "Scale and Throughput Management", "Production MCP and Change Management", "Retrieval and Knowledge Grounding at Scale"]),
      D("Observability and Production Monitoring", 12, ["Telemetry and Instrumentation", "Production Monitoring and Alerting", "Trace Analysis at Scale"]),
      D("Advanced Debugging and Incident Response", 10, ["Complex Failure Diagnosis", "Incident Response and Learning Loops"]),
      D("Evaluation Engineering and Quality Assurance", 12, ["Evaluation System Design", "LLM-as-Judge Engineering", "Online Quality Measurement"]),
      D("Cost and Latency Optimization at Scale", 8, ["Cost Architecture at Scale", "Latency Engineering"]),
      D("Runtime Guardrails and Production Security", 11, ["Runtime Guardrail Systems", "Threat Defense and Adversarial Testing for Agentic Systems", "Identity, Secrets, and Audit at Scale"]),
      D("Agent Fleet Operations for Software Delivery", 10, ["Parallel Agent Orchestration for Engineering Work", "Verification and AI Code Review Operations", "Unattended and Event-Driven Agent Operations", "Organization-Wide Coding Agent Configuration"]),
    ],
  },
  "CCAR-F": {
    title: "Claude Certified Architect – Foundations", short: "Architect Foundations", guide: "v1.1, effective November 2026",
    items: 60, scored: 60, minutes: 120, fee: 125, scenarioDraw: 4,
    scenarios: [
      { id: 1, name: "Customer Support Resolution Agent", primary: [1, 2, 5], text: "You are building a customer support resolution agent using the Claude Agent SDK. The agent handles high-ambiguity requests such as returns, billing disputes, and account issues. It reaches your backend systems through custom MCP tools (get_customer, lookup_order, process_refund, escalate_to_human). Your target is 80%+ first-contact resolution while knowing when to escalate." },
      { id: 2, name: "Code Generation with Claude Code", primary: [3, 5], text: "You are using Claude Code to accelerate software development. Your team uses it for code generation, refactoring, debugging, and documentation. You need to integrate it into your development workflow with custom slash commands and CLAUDE.md configuration, and understand when to use plan mode versus direct execution." },
      { id: 3, name: "Multi-Agent Research System", primary: [1, 2, 5], text: "You are building a multi-agent research system using the Claude Agent SDK. A coordinator agent delegates to specialized subagents: one searches the web, one analyzes documents, one synthesizes findings, and one generates reports. The system researches topics and produces comprehensive, cited reports." },
      { id: 4, name: "Developer Productivity with Claude", primary: [1, 2, 3], text: "You are building developer productivity tools using the Claude Agent SDK. The agent helps engineers explore unfamiliar codebases, understand legacy systems, generate boilerplate code, and automate repetitive tasks. It uses the built-in tools (Read, Write, Bash, Grep, Glob) and integrates with MCP servers." },
      { id: 5, name: "Claude Code for Continuous Integration", primary: [3, 4], text: "You are integrating Claude Code into your CI/CD pipeline. The system runs automated code reviews, generates test cases, and provides feedback on pull requests. You need to design prompts that provide actionable feedback and minimize false positives." },
      { id: 6, name: "Structured Data Extraction", primary: [4, 5], text: "You are building a structured data extraction system using Claude. The system extracts information from unstructured documents, validates the output using JSON schemas, and maintains high accuracy. It must handle edge cases gracefully and integrate with downstream systems." },
    ],
    domains: [
      D("Agentic Architecture & Orchestration", 27, ["Agentic loops for autonomous task execution", "Coordinator-subagent orchestration", "Subagent invocation, context passing, and spawning", "Workflow enforcement and handoff patterns", "Agent SDK hooks for interception and normalization", "Task decomposition strategies", "Session state, resumption, and forking"]),
      D("Tool Design & MCP Integration", 18, ["Tool interfaces with clear descriptions and boundaries", "Structured error responses for MCP tools", "Tool distribution across agents and tool choice", "MCP server integration into Claude Code and agents", "Built-in tools: Read, Write, Edit, Bash, Grep, Glob"]),
      D("Claude Code Configuration & Workflows", 20, ["CLAUDE.md hierarchy, scoping, and modular organization", "Custom slash commands and skills", "Path-specific rules for conditional loading", "Plan mode versus direct execution", "Iterative refinement techniques", "Claude Code in CI/CD pipelines"]),
      D("Prompt Engineering & Structured Output", 20, ["Explicit criteria for precision", "Few-shot prompting for consistency", "Structured output with tool use and JSON schemas", "Validation, retry, and feedback loops", "Batch processing strategies", "Multi-instance and multi-pass review"]),
      D("Context Management & Reliability", 15, ["Preserving critical information across long interactions", "Escalation and ambiguity resolution", "Error propagation across multi-agent systems", "Context in large codebase exploration", "Human review workflows and confidence calibration", "Provenance and uncertainty in multi-source synthesis"]),
    ],
  },
  "CCAR-P": {
    title: "Claude Certified Architect – Professional", short: "Architect Professional", guide: "v1.1, effective December 7, 2026",
    items: 70, scored: 60, minutes: 120, fee: 175, scenarioDraw: null,
    domains: [
      D("Solution Design and Architecture", 18, ["Task Delegation Between Claude and Humans", "End-to-End Architecture Evaluation", "Architectural Pattern Selection", "Orchestrator and Subagent Decomposition", "Value-Based Architectural Decisions", "Deployment Surface and Agent Runtime Selection"]),
      D("Claude Models, Prompting, and Context Engineering", 13, ["Model Tier Selection", "System Prompt Diagnosis and Revision", "Prompting Technique Selection", "Context Composition and Token Economics", "Cache Breakpoints and Reusable Packaging", "Reasoning Effort and Context Lifecycle"]),
      D("Integration", 21, ["Least-Privilege Tool Configuration", "Authentication and Authorization Posture", "Relieving the Binding Performance Constraint", "Instrumentation and Monitoring Gaps", "Retrieval Architecture Selection", "Connection Mechanism Selection", "Progressive Discovery vs. Monolithic Context Loading", "Production Reliability Controls"]),
      D("Evaluation, Testing, and Optimization", 17, ["Evaluation Coverage Gaps", "Deriving Evaluations from Business Processes", "LLM-as-Judge Design and Bias", "Experimental Design for Configuration Comparison", "Root-Cause Isolation from Logs and Traces", "Cost and Latency Optimization", "Model Version Migration"]),
      D("Governance, Safety, and Risk Management", 16, ["Guardrail Placement", "Prompt Injection Surface and Controls", "Risk Assessment and Ranking", "Human-in-the-Loop Checkpoints", "Architectural Controls for Compliance Obligations", "Bias Source Identification and Mitigation"]),
      D("Stakeholder Communication and Lifecycle Management", 7, ["Unsupportable Commitments in Requirements and SLAs", "Architecture Decision Records", "Operational Handoff Completeness"]),
      D("Developer Productivity and Operational Enablement", 8, ["Packaging and Distributing Claude Code Workflows", "Agent SDK and Claude Code Configuration", "Accountability for AI-Generated Code"]),
    ],
  },
};
for (const e of Object.values(exams)) {
  e.passing = 720;
  e.domains = e.domains.map((d, i) => ({ id: i + 1, name: d.name, weight: d.weight, objectives: d.objectives.map((t, j) => ({ id: `${i + 1}.${j + 1}`, title: t })) }));
  if (e.domains.reduce((s, d) => s + d.weight, 0) !== 100) throw new Error("weights " + e.title);
}
writeFileSync(new URL("../data/blueprint.json", import.meta.url), JSON.stringify(exams, null, 1));
console.log(Object.entries(exams).map(([k, e]) => `${k}: ${e.domains.length} domains, ${e.domains.flatMap((d) => d.objectives).length} objectives`).join("\n"));

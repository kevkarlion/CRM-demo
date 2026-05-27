# Skill Registry

**Delegator use only.** Any agent that launches sub-agents reads this registry to resolve compact rules, then injects them directly into sub-agent prompts. Sub-agents do NOT read this registry or individual SKILL.md files.

See `_shared/skill-resolver.md` for the full resolution protocol.

## User Skills

| Trigger | Skill | Path |
|---------|-------|------|
| creating, opening, or preparing PRs for review | branch-pr | ~/.config/opencode/skills/branch-pr/SKILL.md |
| PRs over 400 lines, stacked PRs, review slices | chained-pr | ~/.config/opencode/skills/chained-pr/SKILL.md |
| writing guides, READMEs, RFCs, onboarding, architecture, or review-facing docs | cognitive-doc-design | ~/.config/opencode/skills/cognitive-doc-design/SKILL.md |
| PR feedback, issue replies, reviews, Slack messages, or GitHub comments | comment-writer | ~/.config/opencode/skills/comment-writer/SKILL.md |
| editing opencode's own configuration (opencode.json, .opencode/, ~/.config/opencode/) | customize-opencode | <built-in> |
| Go tests, go test coverage, Bubbletea teatest, golden files | go-testing | ~/.config/opencode/skills/go-testing/SKILL.md |
| creating GitHub issues, bug reports, or feature requests | issue-creation | ~/.config/opencode/skills/issue-creation/SKILL.md |
| judgment day, dual review, adversarial review, juzgar | judgment-day | ~/.config/opencode/skills/judgment-day/SKILL.md |
| new skills, agent instructions, documenting AI usage patterns | skill-creator | ~/.config/opencode/skills/skill-creator/SKILL.md |
| implementation, commit splitting, chained PRs, or keeping tests and docs with code | work-unit-commits | ~/.config/opencode/skills/work-unit-commits/SKILL.md |

## Compact Rules

Pre-digested rules per skill. Delegators copy matching blocks into sub-agent prompts as `## Project Standards (auto-resolved)`.

### branch-pr
- Every PR MUST link an approved issue with `status:approved` label — no exceptions
- Every PR MUST have exactly one `type:*` label
- Branch names MUST match `^(feat|fix|chore|docs|style|refactor|perf|test|build|ci|revert)\/[a-z0-9._-]+$`
- Commit messages MUST be conventional commits: `type(scope): description`
- PR body MUST include: linked issue, PR type (one checkbox), summary, changes table, test plan, contributor checklist
- Run `shellcheck` on modified scripts before pushing
- Automated checks must pass before merge: issue reference, approved label, type label, shellcheck
- No `Co-Authored-By` trailers in commit messages

### chained-pr
- Split PRs over **400 changed lines** unless maintainer accepts `size:exception`
- Keep each PR reviewable in ≤60 minutes
- One deliverable work unit per PR; tests/docs with the unit they verify
- State start, end, prior dependencies, follow-up, and out-of-scope in every chained PR body
- Every child PR must include a dependency diagram marking current PR with `📍`
- Stacked PRs: each PR targets main (independent); Feature Branch Chain: draft tracker PR + children chain on branches
- Never mix chain strategies after user chooses one
- Polluted diffs = base bugs: retarget or rebase until only current work unit appears

### cognitive-doc-design
- Lead with answer: put decision/action/outcome first, context after
- Progressive disclosure: happy path first, then details/edge cases/references
- Chunking: group related information in small sections; keep flat lists short
- Signposting: use headings, labels, callouts, summaries for easy navigation
- Recognition over recall: tables, checklists, examples, templates over prose
- Review empathy: design so reviewers verify intent without reconstructing the whole story

### comment-writer
- Start with actionable point — do not recap the whole PR before feedback
- Warm and direct: sound like a thoughtful teammate, not a corporate bot
- Keep it short: 1-3 paragraphs or a tight bullet list
- Explain WHY when asking for a change (technical reason)
- Avoid pile-ons: comment on highest-value issue only
- Match thread language: Spanish = Rioplatense voseo (`podés`, `tenés`, `fijate`)
- No em dashes — use commas, periods, or parentheses

### customize-opencode
- Use ONLY when editing opencode's own config: opencode.json, .opencode/, ~/.config/opencode/
- Also for agents, subagents, skills, plugins, MCP servers, permission rules
- Do NOT use for the user's own application code or projects not configuring opencode itself

### go-testing
- Prefer table-driven tests with `t.Run(tt.name, ...)` for multiple cases
- Test behavior and state transitions, not implementation trivia
- Use `t.TempDir()` for filesystem tests; never rely on real home directory
- Integration tests skippable with `testing.Short()` when they run external commands
- Bubbletea: test `Model.Update()` directly; `teatest` only for interactive flows
- Golden files must be deterministic; update via `-update` path, then rerun without it
- Use small mocks/interfaces around system or command execution boundaries

### issue-creation
- Blank issues disabled — MUST use template (bug_report.yml or feature_request.yml)
- Every issue gets `status:needs-review` automatically on creation
- Maintainer MUST add `status:approved` before any PR can be opened
- Questions go to Discussions, not issues
- Bug report required: pre-flight checks, description, steps, expected/actual, OS, agent, shell
- Feature request required: pre-flight checks, problem, proposed solution, affected area
- Always search for duplicates first before creating

### judgment-day
- Resolve project skills before launching: read registry, match compact rules, inject into both judge prompts
- Launch two blind judges in parallel with identical target and criteria — never review code yourself
- Wait for BOTH judges before synthesis; never accept partial verdict
- `WARNING (real)` only if normal intended use triggers it; otherwise downgrade to `INFO`
- Ask before fixing Round 1 confirmed issues; re-judge after fixes before commit/push/done
- Terminal states: `JUDGMENT: APPROVED` or `JUDGMENT: ESCALATED`
- After 2 fix iterations with remaining issues, ask user whether to continue

### skill-creator
- Skill = runtime instruction contract for LLM, not human documentation
- Keep body concise: 180-450 tokens target, 700 recommended max, 1000 hard max
- Frontmatter MUST have: name, description, license, metadata.author, metadata.version
- `description`: one physical line, quoted, YAML-safe, trigger words first, ≤250 chars
- Structure order: Activation Contract, Hard Rules, Decision Gates, Execution Steps, Output Contract, References
- Code templates/schemas → `assets/`; conceptual detail/edge cases → `references/`
- No `Keywords` section; preserve trigger words in `description`

### work-unit-commits
- Commit by work unit: one commit = one deliverable behavior/fix/migration/docs unit
- Do NOT commit by file type (models, then services, then tests separately)
- Keep tests with the code they verify, docs with the user-visible change they explain
- Reviewer should understand why each commit exists from diff + message alone
- Each commit should be a candidate chained PR if the change grows
- SDD guard: if tasks forecast >400-line change, group into chained PR slices before implementing

## Project Conventions

| File | Path | Notes |
|------|------|-------|
| AGENTS.md | ~/.config/opencode/AGENTS.md | User-level convention — Engram protocol + persona rules (referenced instructions) |

No project-level convention files found (greenfield project — directory is empty).

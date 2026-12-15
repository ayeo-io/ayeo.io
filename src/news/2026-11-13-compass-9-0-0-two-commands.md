---
title: "Compass 9.0.0: a change takes two commands, and Compass keeps the record"
subtitle: "Compass is our open-source plugin for Claude Code. In 9.0.0 the agent runs two commands for a change, every change owes the same evidence, and the record ships with the code."
summary: "Compass 9.0.0 for Claude Code cuts a change to two commands, gives every change the same evidence, and leaves a record a reviewer checks with sha256sum."
release:
  name: Compass 9.0.0
  url: https://github.com/ayeo-io/compass/releases/tag/v9.0.0
status: shipped
shipped: 2026-11-13
faq:
  - q: "Who is this for?"
    a: "Teams under change control that want to give code changes to an AI agent and still show a reviewer or an auditor what happened. ISO 27001 and SOC 2 both expect each change to be authorised and traceable. Compass keeps the records such a process reads. It has not been checked against a specific audit."
  - q: "Do I have to migrate?"
    a: "Only if you have a project on Compass 8.x. Run `compass migrate` to see what it would change, then `compass migrate --apply`. Copy `compass.yml`, `.compass/work` and `docs/compass` to a folder outside the project first. The [upgrade guide](https://docs.ayeo.io/compass/upgrade-9-0-0/) has the steps. On 6.x or 7.x, upgrade to 8.x first."
  - q: "What did 9.0.0 remove?"
    a: |
      A lot. The main parts:

      - The approaches that changed the process with the size and risk of a change. Every change now owes the same evidence.
      - The eight stages and their slash commands. One command, `/compass:go`, runs a change through four stages: assess, specify, build and ship.
      - The set of documents for each change. Compass now needs and checks one document, the acceptance criteria.
      - The four role entry points: `/compass:intent`, `/compass:position`, `/compass:design` and `/compass:consult`.
      - The Codex adapter. It stays on 8.x.

      The [upgrade guide](https://docs.ayeo.io/compass/upgrade-9-0-0/) lists every removed setting, command and check, and what replaces each one.
  - q: "Why remove so much?"
    a: "We measured it. Before the release we ran a candidate build of 9.0.0 on four tasks, beside a Claude Code session with no plugin. The candidate used 3.6 to 14.2 times the tokens, and its sessions ran 16 to 133 `compass` commands each. So Compass now keeps the record itself, and a session runs 3 to 14."
  - q: "What does it cost now?"
    a: "On the same four tasks, Compass 9.0.0 used 0.61 to 1.48 times the tokens of a session without it. It reached the target in 12 of 12 runs, against 11 of 12 without it, and left 12 of 12 records that pass a file-only checker. Each figure is a median of 3 runs, so the result does not show that Compass is cheaper, or that it makes the code better. It shows that the record costs at most about half as much again. The [results](https://github.com/ayeo-io/sdd-bench/blob/69f93b49af99ecb8af2e1fe64066d2d7fe686573/docs/results-2026-11-11-two-command-record.md) give every run."
  - q: "Does Compass still work in Codex?"
    a: "Not in 9.0.0, which supports Claude Code only. The Codex adapter stays on Compass 8.x, and 8.x gets security fixes only, for 90 days after 9.0.0."
  - q: "What is 9.0.1?"
    a: "A release of the docs alone, on 14 November 2026. The README, the safety contract and the quickstart are shorter and plainer. No command, setting, check or record changed."
---

Compass 9.0.0 changes what a session does for one change. The agent runs two commands. Compass writes the record of the change itself, and the record ships in the same commit as the code.

## The problem

Compass 8 asked the agent to keep the record: to register each scenario, each changed file and each piece of evidence with its own command. A larger or riskier change got a longer process, with more stages and more documents.

When we measured that, the bookkeeping cost more than the work. A candidate build of 9.0.0 used up to 14 times the tokens of a session with no plugin, on the same task.

## What's new

**Two commands.** `compass quick-fix start` opens the issue and records the request and who asked. The agent writes the scenarios, the tests and the code. `compass quick-fix finish` then does the rest in one call:

```text
compass quick-fix finish: 'fix-token-message' checked. Nothing is committed.
  red      : the tests fail on the base commit 956a3fbc (exit 1), with 1 test file(s) of the change
  green    : the tests pass on the working tree
  scenarios: TRC-001
  files    : 3 traced from git
next: stop and ask the person to type /compass:approve 1 (the ship approval).
```

`finish` runs the tests on a copy of the commit the issue started from, where they must fail. It runs them on the working tree, where they must pass. It reads the changed files from git. Then it stops and asks a person to approve. After the approval, the same command commits the change and its record.

**The same evidence for every change.** Every change owes the request, the scenarios, the failing run before the passing run, a passing suite and a person's approval. A change labelled `auth`, `payments`, `personal-data` or `migrations`, or with critical risk, also needs a person's approval of the scenarios before any code edit.

**An approval covers what the person saw.** The approval holds a digest of the code and the tests. When they change afterwards, `compass check` fails until a person approves the new state.

**A record a reviewer can check.** Each change leaves `trail.md`: who asked, what was agreed, the failing and passing runs, who approved and what shipped. It names each evidence file with a SHA-256 digest, so a reviewer checks it with `sha256sum`, without Compass installed.

## What it does not do

- It shows that the tests fail without the change. It does not show that a test was written before the code.
- It does not check who the requester is. The session records that claim.
- It does not replace your CI.

## Getting started

```
/plugin marketplace add ayeo-io/compass
/plugin install compass@compass
/compass:go "Add rate limiting to the public API"
```

The [five-minute walkthrough](https://docs.ayeo.io/compass/five-minutes/) takes one change from the request to the commit.

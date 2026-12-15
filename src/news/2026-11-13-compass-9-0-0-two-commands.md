---
title: "Compass 9.0.0: two commands for each change, and Compass keeps the record"
subtitle: "Compass is our open-source plugin for Claude Code. In 9.0.0 the agent runs two commands for each change, and Compass commits the record of the change with the code."
summary: "In Compass 9.0.0 for Claude Code, the agent runs two commands for each change. Compass commits a record with the code that a reviewer checks with sha256sum."
release:
  name: Compass 9.0.0
  url: https://github.com/ayeo-io/compass/releases/tag/v9.0.0
status: shipped
shipped: 2026-11-13
faq:
  - q: "Who is this for?"
    a: "Teams that must show a reviewer or an auditor how each change was made. ISO 27001 and SOC 2 both expect that someone authorises each change and that the change can be traced. Compass keeps the records for that. We have not checked Compass against a specific audit."
  - q: "Do I have to migrate?"
    a: "Only if your project uses Compass 8.x. First copy `compass.yml`, `.compass/work` and `docs/compass` to a folder outside the project. Then run `compass migrate` to see the changes, and `compass migrate --apply` to make them. The [upgrade guide](https://docs.ayeo.io/compass/upgrade-9-0-0/) has every step. From 6.x or 7.x, upgrade to 8.x first."
  - q: "What did 9.0.0 remove?"
    a: |
      The main parts:

      - The approaches, which gave a larger or riskier change more process. Compass now asks for the same evidence for every change.
      - The eight stages and their slash commands. `/compass:go` now takes a change through four stages: assess, specify, build and ship.
      - Most of the documents for each change. Compass now needs and checks one, the acceptance criteria.
      - The four role commands: `/compass:intent`, `/compass:position`, `/compass:design` and `/compass:consult`.
      - The Codex adapter, which stays in 8.x.

      The [upgrade guide](https://docs.ayeo.io/compass/upgrade-9-0-0/) lists every removed setting, command and check, and its replacement.
  - q: "Why remove so much?"
    a: "It cost too much. Before the release we ran an earlier build of 9.0.0 on four tasks, next to Claude Code sessions with no plugin. That build used 3.6 to 14.2 times the tokens, and its sessions ran 16 to 133 `compass` commands each. A 9.0.0 session runs 3 to 14."
  - q: "What does it cost now?"
    a: "On the same four tasks, a 9.0.0 session used 0.61 to 1.48 times the tokens of a session without Compass. It finished the task in 12 of 12 runs. Sessions without Compass finished 11 of 12. All 12 records passed a checker that reads only the files. Each figure is the median of 3 runs. That is too few to show that Compass is cheaper or that it makes the code better. The [results](https://github.com/ayeo-io/sdd-bench/blob/69f93b49af99ecb8af2e1fe64066d2d7fe686573/docs/results-2026-11-11-two-command-record.md) list every run."
  - q: "Does Compass still work in Codex?"
    a: "Not in 9.0.0, which supports Claude Code only. The Codex adapter is in Compass 8.x. Compass 8.x gets security fixes only, for 90 days after 9.0.0."
  - q: "What is 9.0.1?"
    a: "A release of the docs only, on 14 November 2026. The README, the safety contract and the quickstart are shorter. No command, setting, check or record changed."
---

In Compass 9.0.0 the agent runs two commands for each change. Compass writes the record of the change and commits it with the code.

## The problem

In Compass 8 the agent kept the record. It ran one command for each scenario, each changed file and each piece of evidence. A larger or riskier change had more stages and more documents.

That work cost more than the change. On one task, an earlier build of 9.0.0 used 14 times the tokens of a session with no plugin.

## What's new

**Two commands.** `compass quick-fix start` records the request and who asked. The agent writes the scenarios, the tests and the code. A scenario states one thing that must be true after the change. Then the agent runs `compass quick-fix finish`:

```text
compass quick-fix finish: 'fix-token-message' checked. Nothing is committed.
  red      : the tests fail on the base commit 956a3fbc (exit 1), with 1 test file(s) of the change
  green    : the tests pass on the working tree
  scenarios: TRC-001
  files    : 3 traced from git
next: stop and ask the person to type /compass:approve 1 (the ship approval).
```

`finish` does this:

1. It runs the tests on a copy of the commit the change started from. They must fail.
2. It runs the tests on the working tree. They must pass.
3. It reads the list of changed files from git.
4. It stops and asks a person to approve.

After the approval, the agent runs `finish` again and it commits the change and the record.

**The same evidence for every change.** Each change needs the request, the scenarios, a failing test run, a passing test run and a person's approval. For a change labelled `auth`, `payments`, `personal-data` or `migrations`, or one with critical risk, a person also approves the scenarios before any code.

**An approval covers one version of the change.** Compass stores a SHA-256 digest of the code and the tests with the approval. If they change later, `compass check` fails until a person approves again.

**A record that a reviewer can check.** Compass writes one file for each change, `trail.md`. It says who asked for the change, what the tests showed and who approved it. It gives a SHA-256 digest for each evidence file, so a reviewer checks them with `sha256sum` and does not need Compass.

## What it does not do

- It does not show which came first, the test or the code. It shows only that the tests fail without the change.
- It does not check who asked for the change. The session records the name that the agent gives.
- It does not replace your CI.

## Getting started

```
/plugin marketplace add ayeo-io/compass
/plugin install compass@compass
/compass:go "Add rate limiting to the public API"
```

The [five-minute walkthrough](https://docs.ayeo.io/compass/five-minutes/) follows one change from the request to the commit.

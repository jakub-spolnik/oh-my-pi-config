---
name: karpathy-guidelines
description: Apply Karpathy-inspired guidelines when writing, reviewing, or refactoring code: surface material assumptions, avoid speculative complexity, keep changes surgical, and define verifiable success criteria. Not a broad codebase audit or a replacement for domain-specific guidance.
license: MIT
metadata:
  source: https://github.com/multica-ai/andrej-karpathy-skills/blob/2c606141936f1eeef17fa3043a72095b4765b9c2/skills/karpathy-guidelines/SKILL.md
  source_commit: 2c606141936f1eeef17fa3043a72095b4765b9c2
  adaptation: Passive OMP guidance; clarification and verification follow existing policies; Ponytail retains minimalism ownership
---

# Karpathy Guidelines

Adapted from Multica's Karpathy-inspired coding guidance, attributed upstream to forrestchang and inspired by Andrej Karpathy's observations. This is not an official Karpathy-authored skill.

## 1. Think before coding

Establish the requested outcome and observable acceptance criteria. Inspect relevant implementation, callers, configuration, and tests before choosing a design.

Surface material assumptions and trade-offs. Resolve uncertainty from available evidence first; ask through OMP's native decision form only when a material choice remains unresolved. Do not turn ordinary implementation decisions into approval requests.

## 2. Simplicity first

Use the installed Ponytail skill for implementation minimalism and Ponytail Review for an explicitly requested over-engineering review. Those skills own minimalism guidance; this skill does not introduce another mode or review pass. Simplicity must preserve the user's complete requirements and observable contracts.

## 3. Surgical changes

Every changed line should trace to the requested behavior. Match repository conventions and leave unrelated code, comments, formatting, and existing dead code unchanged.

Remove imports, variables, functions, and paths made obsolete by the requested change. Do not use this cleanup permission to refactor adjacent code.

## 4. Goal-driven execution

Translate the request into evidence before implementing:

- Validation: identify accepted and rejected inputs and the expected boundary response.
- Bug fix: identify the failing scenario and the expected corrected result.
- Refactor: identify observable behavior and compatibility that must remain unchanged.

For multi-step work, use OMP's todo tool and attach a relevant verification approach to the work. Choose checks under the current execution policy; this skill does not mandate test-first development, extra check invocations, or unbounded repair loops. After a failure, follow the authorized recovery limit and report any remaining blocker.

Report changes separately from verification. Name what was actually exercised and what remains unverified; an edit or passing static check alone does not prove runtime behavior.

## Source and boundaries

Reviewed on 2026-10-21 at the immutable revision in metadata. Upstream declares MIT in its skill, README, and plugin metadata, but that revision contains no standalone license or copyright notice. Do not treat this declaration as complete redistribution clearance. See `provenance.json` and the setup's third-party notices.

This adaptation contains instructions only: no installer, executable code, hooks, network integration, telemetry, or automatic updater. Existing OMP approval, privacy, execution, and domain policies remain authoritative.

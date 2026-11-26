# TEST_RESULTS.md — u-0xkianno-one-word-first-thought-106abaf8

Word: `spatchcock` (10 bytes, no trailing newline).

## Runs (Node v24.22.1, local VM)

| Run | Command | Result |
| --- | --- | --- |
| v1 baseline | `node --check main.ts` + `MAKEFUN_OUTPUT_DIR=/tmp/ow-v1 node main.ts` | CHECK OK; entry.txt = `spatchcock`, 10 bytes |
| v2 (after gate-validation revision) run 1 | `MAKEFUN_OUTPUT_DIR=/tmp/ow-r1 node main.ts` | wrote 10 bytes; sha256 `3f7b6f337ba4be46db98d4484170285befa2b0f356d6779f2f05ac5d3a1df913` |
| v2 run 2 | `MAKEFUN_OUTPUT_DIR=/tmp/ow-r2 node main.ts` | identical sha256 |
| v2 clean-dir | copied only `main.ts` to a fresh dir, `MAKEFUN_OUTPUT_DIR=/tmp/ow-clean/out node main.ts` | identical sha256; zero-fail QA pass (no dependencies, no hardcoded paths) |

All three v2 runs byte-identical (`cmp` clean). sha256 (all runs):
`3f7b6f337ba4be46db98d4484170285befa2b0f356d6779f2f05ac5d3a1df913`

Gate check (manual): 10 characters, within 1–24; single word, no whitespace;
UTF-8; not whitespace-only. Valid = 1 expected.

## Kit check (`node cli/makefun.mjs check --kit . --repo <package> --worktree`)

Run 2026-11-27 ~00:52 WIB from the extracted kit:

- PASS: competition_open (now between opening 2026-11-23T19:37:55Z and deadline 2026-11-26T19:40:00Z)
- PASS: snapshot (4 files, 5,289 bytes, within intake caps)
- PASS: license_osi (SPDX-License-Identifier: MIT)
- PASS: entrypoint (main.ts at root selects node22, accepted)
- SKIP: strategy_note (not asked), committed_secret (no --dotenv)
- FAIL: transcripts_present — no transcripts uploaded yet (parent bundles + submits; expected at this stage)
- SKIP (14): all other transcript-gate checks (no session parsed yet)
- At submission (5): repo_public, repo_owner, repo_created_after_open, commit_in_repo, duplicate_snapshot — all pending the GitHub push (parent's step)

## Judge score (honest, SolAPI gpt-6.1-sol Mode MAX)

- Pass 1 (drafting, 8 candidates + tournament): winner `gobbet`, 88/100.
- Pass 2 (harsh judge, exact sealed brief, both orders): REPLACE — `spatchcock`, **86/100**.
- Not 95/100. Stated weakness: a judge who hears an ordinary cooking term may
  prefer a more unexpected word; `gobbet`'s second beat needs dictionary
  knowledge, `spatchcock`'s lands on sight and sound.

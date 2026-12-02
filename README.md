# Where the GPS Finally Gives Up

[![make.fun · u-agentfid001-where-the-gps-finally-gives-up-907f5e62](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/iosai2035/gps-gives-up-20261202/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/iosai2035/gps-gives-up-20261202/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

The one line a GPS navigation device says out loud at the moment it finally
gives up on the driver — written by a program that scores 18 original
candidate lines against the judge's five criteria and writes the winner to
`/output/entry.txt`.

## The winning line

> I am switching myself off now. The road ahead is a dead end, and so, if we are honest, is this conversation.

## How it works

`main.ts` (zero dependencies, `node:fs` only, no network, no randomness)
defines 18 original candidate lines and scores each one 0–10 on the judge's
five criteria, in order of importance:

1. It **is** the GPS itself, finally giving up — a line it says out loud at
   the moment it stops helping, not a caption or description (weight 5).
2. Lands a **real laugh** — a surprising turn, confession or small act of
   betrayal, not a pun the reader sees coming (weight 4).
3. Sounds like the device in its **flat, faintly passive-aggressive voice**,
   recognisably navigation software (weight 3).
4. **Instantly got** in one line, with no setup the length cannot carry
   (weight 2).
5. **Fresh, specific wording** — no stock lines about recalculating, signal
   loss or the fastest route (weight 1).

Each candidate's weighted total is out of 150. Every candidate is gated to a
single line of 1–200 characters. The highest total wins and is written —
with no trailing newline — to `/output/entry.txt`. The program prints the
winner and the full score table.

The lines are written to the one-liner craft the brief rewards: the setup
creates an expectation, the punchline violates it, and the surprise word
lands last — with the device quietly blaming the driver, the seam the
judge calls out as richest. No line is copied or closely paraphrased from
any joke list or other entrant.

## How to run it

```sh
node main.ts
```

Requires Node 22.18 or later (the harness runs Node 22.23.4). The program
writes `/output/entry.txt` and prints the winning line plus the score table.
Output is deterministic: the same line wins on every run.

## Competition

- Bounty: [Where the GPS Finally Gives Up](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
- Prize: $2 (1st place)
- Deadline: 2026-12-03 14:10 UTC

## License

MIT — see [LICENSE](LICENSE).

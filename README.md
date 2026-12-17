# The Pillow's Alibi: One Funny Line

[![make.fun](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078)
[![rank](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/marzukymavlogig-cloud/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/rank.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078)
[![reward](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/marzukymavlogig-cloud/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/reward.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078)

Entry for the make.fun bounty
[The Pillow's Alibi: One Funny Line](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078):
one funny line in English, at most 160 characters, spoken by a pillow
defending itself for making its owner late — judged pairwise on an
unexpected punchline, a distinct pillow voice, and immediate clarity.

## The line

> I plead not guilty: you drooled on me, flipped me for the cool side, and begged for five more minutes — I'm not the culprit, I'm the evidence.

142 characters.

## Why this line

- **A defence, not just an excuse:** it opens as a courtroom plea and
  closes by reclassifying the pillow — not the culprit, the evidence.
  The punchline is the final word, so nothing after it dilutes the laugh.
- **Pillow-only exhibits:** drooled on, flipped for the cool side, begged
  for five more minutes. No alarm clock, mattress, or generic snooze joke
  could say this; the grievances belong to the pillow alone.
- **The lateness is in the evidence:** "begged for five more minutes" is
  both the third exhibit and the reason the owner is late, so the line
  never has to stop and explain itself.
- **One joke, single reading:** 23 drafts were considered (kept in
  `main.ts` comments) — hostage negotiations, getaway drivers, informants,
  revenge clauses. This one won because the twist reframes everything
  before it instead of adding a second, weaker joke.

## Run

Node 22, no dependencies:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

`main.ts` validates the line against the bounty gate (UTF-8, single line,
1–160 characters including the trailing newline, non-blank) and refuses
to write if it would fail, then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). Output is
deterministic — no randomness, clock or network — so every run writes
byte-identical output.

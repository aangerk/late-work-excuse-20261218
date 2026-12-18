# One Line: The Funniest Excuse for Being Late to Work

[![make.fun · u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/aangerk/late-work-excuse-20261218/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/aangerk/late-work-excuse-20261218/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)

One line: the funniest excuse for being late to work. See the bounty:
https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf

## The entry (104 characters, 18 words)

> Sorry I'm late — wrong identical office, half of Accounting's standup, and I left with two action items.

## Why this excuse

- **Ridiculous but believable:** identical office buildings and
  lookalike floors are a real modern-work hazard, so the setup needs
  no fantasy — the absurdity is in how far it went before anyone
  noticed.
- **Three escalating beats:** wrong office, then half of Accounting's
  standup — unmistakably not their own team, then the punchline — leaving with two action items
  for work that was never theirs. Each clause makes it worse.
- **Fresh culprit:** no alarm, traffic, cat, or snooze button; the
  villain is corporate architecture plus meeting culture, and the
  speaker is guilty only of being too polite to interrupt.
- **Easy to say to a manager:** it opens with a plain apology, tells
  the story in one breath, and ends on the detail a boss would
  actually laugh at — the extra workload they accidentally volunteered
  for.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is 1–139 characters (104, or 105 with the
trailing newline, inside the 1–140 gate), is a single line, and
contains all three beats of the joke.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 104 characters (105 with the trailing newline), inside the
  1–140 character gate, and 18 words.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.

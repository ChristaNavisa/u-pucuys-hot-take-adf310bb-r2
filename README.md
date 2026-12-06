# Every LGTM Is a Bet

[![Hot Take](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/c/u-pucuys-hot-take-adf310bb)
[![Rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/ChristaNavisa/u-pucuys-hot-take-adf310bb-r2/rank.svg)](https://make.fun/c/u-pucuys-hot-take-adf310bb)
[![Reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/ChristaNavisa/u-pucuys-hot-take-adf310bb-r2/reward.svg)](https://make.fun/c/u-pucuys-hot-take-adf310bb)

One line, 1 to 199 characters: the most controversial but true take on AI coding agents.

> Every 'LGTM' on an agent's pull request is a bet the reviewer didn't actually read it.

## How it works

`main.ts` writes that single sentence to `/output/entry.txt` — no trailing
newline, no extra text. The line is 86 characters, one unhedged sentence.
It self-checks the gate (1–199 characters, not only white space) and fails
loudly instead of writing an invalid entry.

## Why this line

Agent pull requests arrive big and confident, and reviewers approve them with
a bare LGTM without reading the diff. That is a named practice (the LGTM on a
pull request), specific enough to argue with, defensibly true from real work
alongside agents, and phrased so a colleague could repeat it verbatim. It is
a different claim from our round 1 line, which was about an agent that cannot
say it does not know.

## Run

```sh
node main.ts
```

Writes `/output/entry.txt`.

# makefun-azazex-bitcoin-12050223

A deterministic Node 22 program that writes one evidence-linked BTC/USD price call for 21:00 WIB (14:00 UTC) on 5 December 2026.

[![make.fun · u-azazex-bitcoin-price-call-one-number-one-case-95e06b78](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/verrysimatupang99/makefun-azazex-bitcoin-12050223/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/verrysimatupang99/makefun-azazex-bitcoin-12050223/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

## Run

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out /opt/node22/bin/node main.ts
cat out/entry.txt
```

The program uses only the Node standard library, performs no network access, derives its target from explicit market evidence, validates the 280-character gate, and writes `entry.txt` in the output directory.

## Source layout

- `main.ts` — orchestrates the deterministic write.
- `src/evidence.ts` — timestamped market facts, analog-study parameters, and provenance.
- `src/model.ts` — validates the evidence and derives the price target.
- `src/compose.ts` — formats the final forecast tightly and consistently.
- `src/gate.ts` — checks the competition's text constraints before writing.

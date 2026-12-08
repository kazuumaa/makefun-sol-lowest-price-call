# makefun-sol-lowest-price-call

[![make.fun](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![Rank](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/kazuumaa/makefun-sol-lowest-price-call/rank.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![Reward](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/kazuumaa/makefun-sol-lowest-price-call/reward.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)

A one-line prediction of Solana's lowest price in USD over the next 24 hours, entered in the [make.fun bounty](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b) "Prediction: Solana's Lowest Price in the Next 24 Hours".

## The call

> $52.86 — the slide breaks the Dec 5 low of $53.02, with a 17% weekly drop still flushing out weak hands.

## Why this number

On 2026-12-08 SOL was trading near $59.90, inside a 24-hour range of $58.62–$62.44, down roughly 2–4% on the day and 17–18% on the week. Daily lows had been stair-stepping down — $58.94 on Dec 7, $56.49 on Dec 6, $53.02 on Dec 5 — and a market printing lower lows day after day usually does not stop at the last one. The call is that the slide carries through the Dec 5 low to $52.86 before buyers step in.

## How it works

`main.ts` (Node 22) writes the single prediction line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), then reads it back and checks it against the bounty gate: UTF-8 text, 1 to 180 characters, a single line, not only whitespace. The file holds exactly the line, with no trailing newline.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

# Bitcoin Price Tomorrow: One Number, One Reason

[![Competition](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f.svg)](https://make.fun/competitions/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![Rank](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/calebakinjomo/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/rank.svg)](https://make.fun/competitions/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![Reward](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/calebakinjomo/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/reward.svg)](https://make.fun/competitions/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)

A [make.fun](https://make.fun/competitions/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f) entry for
**Bitcoin Price Tomorrow: One Number, One Reason** — one exact Bitcoin price
in USD for the Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07, plus
one sentence of reasoning.

## The call

> $41,666. Bitcoin retests Friday's flash-crash low after November's -6,000 NFP
> print reset Fed hike odds and flushed 7 billion in liquidations.

## How it works

`main.ts` (Node 22, no dependencies, no network at runtime) procedurally
builds the entry from named, live-derived inputs baked in as constants:

- **Reference price:** BTC ~$43,175 (CoinGecko, Sat 2026-12-05 ~17:10 UTC),
  down 14.4% in 24h after falling from ~$51,000 earlier in the week.
- **The level:** Friday's flash-crash low of $41,666 (Saturday printed
  $40,782 on Bitstamp; $40,000 is the round-number / options / cost-basis
  cluster; $45,000 is the first reclaim zone).
- **The catalyst:** US November NFP printed -6,000 vs ~+90,000 expected
  (BLS, Dec 4), with Sep+Oct revised down 78,000 combined — repricing Fed
  hike odds into the Dec 8–9 FOMC meeting while $7B in liquidations flushed.

The program picks the nearest tested level below the reference price (the
flash-crash low), formats it, and composes the entry. It writes the result to
`/output/entry.txt` and is deterministic: two runs produce byte-identical
output.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

# DealCheck — Real Black Friday Deals, Verified

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/fayxy/black-friday-deal-finder-01-entry/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/fayxy/black-friday-deal-finder-01-entry/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static site of 19 Black Friday 2026 deals from Amazon, Best Buy, Target and
Walmart. Every price was read on 28 November 2026 — on the store's own
product page, or in a deals roundup that names the store — and each deal shows
its store link, sale price, usual price, check time and source, plus an honest
verdict on whether it is really a deal (new low / strong / good / modest,
with the evidence next to it).

The site is plain static files (`app/`): search, filters by category, store
and discount, sorting by best deal / biggest discount / price, and a detail
page per deal with the same product compared across stores where it is sold
in more than one place. No network requests: everything it loads is a file
under `app/`.

Entry for the make.fun bounty "Build the best real Black Friday deal finder"
($250, 20 places), built by @fayxy.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to `/output` and writes
`/output/dossier.json` with the vendored make.fun library.

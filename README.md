# Boost X — 2026-12-12 round

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261212-2000.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261212-2000/jekojek/boost-x-20261212/rank.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261212-2000/jekojek/boost-x-20261212/reward.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)

Entry for the [make.fun Boost X bounty](https://make.fun/bounty/boost-x-daily-20261212-2000):
four quote posts from [@nindimus](https://x.com/nindimus), each answering a
different @makefunai pool post, listed in `POSTS.json`.

`main.ts` validates the list (1–4 distinct X post URLs from one handle) and
copies `POSTS.json` to the output directory, byte for byte, exit 0.

Run locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

New to make.fun? Join with referral code `xesesfrd`: https://make.fun/?ref=xesesfrd

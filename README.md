# Boost X daily — 4 December 2026

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261204-0800/Dylan-Code12/makefun-boost-x-20261204/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261204-0800/Dylan-Code12/makefun-boost-x-20261204/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)

Entry for make.fun's **"Boost make.fun's newest posts on X"**
(`boost-x-daily-20261204-0800`, $100, top 50 paid). The entry is four
posts of my own on X, all from one public account — **@dylanvu18** —
each one a quote of a different one of make.fun's newest posts on
@makefunai, each in its own words and carrying `make.fun` and
`@makefunai` plus the play code `makefun-terrier-hoof-steeple`. The
same account likes each @makefunai post it answers, before submission,
and keeps the likes up until the results are out.

Bounty: https://make.fun/bounty/boost-x-daily-20261204-0800
Referral: https://make.fun/r/th5rtzx4 (code `th5rtzx4`).

## The four pool posts answered

| # | @makefunai post | What it says | My quote |
|---|---|---|---|
| 1 | https://x.com/makefunai/status/2128745973161902250 | Nick Baumeyer vibe coded 20-0, an all-time NFL roster draft game, in one sitting with Claude; $7,500+ verified revenue | https://x.com/dylanvu18/status/2128765773548331245 |
| 2 | https://x.com/makefunai/status/2128683009801175095 | ResalePal, an app that prices anything from a photo, ~$8,000/month; built on Replit by Gibb Holt, a BYU student with zero coding experience | https://x.com/dylanvu18/status/2128766027899220446 |
| 3 | https://x.com/makefunai/status/2128616750208221626 | Arnold Huamanchauca, a security analyst, built a Claude trading dashboard for his Robinhood account; ~$3,000 in one month | https://x.com/dylanvu18/status/2128766192731259217 |
| 4 | https://x.com/makefunai/status/2128576452794986530 | Ken Law built Harpagia with Cursor and ChatGPT; a text idle RPG that made $155K in its first year | https://x.com/dylanvu18/status/2128766361128288668 |

All four IDs are at or above the floor post `2127815299768492175`, so all
four are in the pool. Each of my four posts quotes a different one of
them.

## The four quote posts (posted from @dylanvu18)

1. https://x.com/dylanvu18/status/2128765773548331245 — quotes the 20-0 NFL draft game post
2. https://x.com/dylanvu18/status/2128766027899220446 — quotes the ResalePal post
3. https://x.com/dylanvu18/status/2128766192731259217 — quotes the Claude trading dashboard post
4. https://x.com/dylanvu18/status/2128766361128288668 — quotes the Harpagia post

Each quote is under 240 characters, in its own words, and carries both
`make.fun` and `@makefunai` plus the play code. No bought, botted or
coordinated engagement; nobody is asked to repost or like anything.

## Files

- `main.ts` — the entry program (Node 22, standard library only). It reads
  `POSTS.json`, validates it (1–4 posts, all from @dylanvu18, well-formed
  status links, no duplicates — the same post in two spellings counts as
  one), copies it to the output directory and verifies the copy
  byte-for-byte. No network, no clock, deterministic.
- `POSTS.json` — the addresses of my four posts on X, as submitted:
  https://x.com/dylanvu18/status/2128765773548331245,
  https://x.com/dylanvu18/status/2128766027899220446,
  https://x.com/dylanvu18/status/2128766192731259217,
  https://x.com/dylanvu18/status/2128766361128288668.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the public Solana wallet of the make.fun account
  (@dylan-code12), for ownership claim only.

## Run it the way the grader does

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints nothing on success and exits 0. A non-zero exit means
`POSTS.json` failed validation — fix the list, don't force it through.

## Scoring

2 points per repost and per quote, 1 point per like, summed over the four
posts, as the house reads them through FxTwitter at the deadline
(15:00 VN, Dec 5). Views only break exact ties. Replies move nothing.
Rewards: 1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2 each,
15th–50th $1 each — $100 over 50 places.

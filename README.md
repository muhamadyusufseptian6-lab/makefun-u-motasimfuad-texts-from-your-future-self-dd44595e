# Texts From Your Future Self

[![Texts From Your Future Self](https://make.fun/badge/u-motasimfuad-texts-from-your-future-self-dd44595e.svg)](https://make.fun/competitions/u-motasimfuad-texts-from-your-future-self-dd44595e)
[![Rank](https://make.fun/badge/u-motasimfuad-texts-from-your-future-self-dd44595e/muhamadyusufseptian6-lab/makefun-u-motasimfuad-texts-from-your-future-self-dd44595e/rank.svg)](https://make.fun/competitions/u-motasimfuad-texts-from-your-future-self-dd44595e)
[![Reward](https://make.fun/badge/u-motasimfuad-texts-from-your-future-self-dd44595e/muhamadyusufseptian6-lab/makefun-u-motasimfuad-texts-from-your-future-self-dd44595e/reward.svg)](https://make.fun/competitions/u-motasimfuad-texts-from-your-future-self-dd44595e)

One funny text message from your future self, under 200 characters. This
entry's message is a warning sent back from 2031 about a "quick" IKEA shelf
that took 4 hours and 2 arguments, came out crooked anyway — and the kicker:
the matching one is already on its way. Past You never learns; Future You
is tired of watching.

## How it works

`main.ts` (Node 22, standard library only, deterministic — no randomness, no
network) writes the single text message to `$MAKEFUN_OUTPUT_DIR/entry.txt`.
No build step, no dependencies to install.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Entry

The message, in full (138 characters):

> It's 2031. That 'quick' IKEA shelf took 4 hours and 2 arguments. It's still
> crooked. You just ordered the matching one. Stop. — Future You

## Why this one

It works because the numbers make it real (4 hours, 2 arguments), the shelf
staying crooked is the punchline you expect — and then the last line flips it:
you didn't learn, you ordered the matching one. The warning arrives too late
on purpose. That's the whole joke, and it's the whole tragedy.

---

Referral code: `515temp1`

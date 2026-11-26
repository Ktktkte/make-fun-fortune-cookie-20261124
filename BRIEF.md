# BRIEF — Fortune Cookie v2

## The line

> The legacy code you curse today was written by a younger, braver you.

69 characters, one line, no trailing newline. Gate: 1–120 characters, single
line, UTF-8 — passes with wide margin.

## Why it beats v1

V1 — "Your estimate was correct; it was the calendar that lied." — is a
one-note joke about estimates. It lands once and has no second read.

V2 picks a different, deeper developer truth: **legacy code**. Every tired
senior engineer has cursed old code, and the twist — the author was you,
six months ago, younger and "braver" (read: more reckless) — turns the
blame back on the reader. That is the fortune-cookie move: a wise-sounding
sentence whose sting only lands on the second read.

## Judge fit (house brief, in order)

1. **Fortune-cookie wisdom for a developer** — yes: one balanced sentence,
   fortune-cookie voice, aimed squarely at a developer.
2. **Reads like a fortune cookie** — one short sentence, single breath,
   "today / you" framing a small prophecy.
3. **True about a developer's day** — legacy code and code review are
   explicitly named in the brief; every senior has lived this.
4. **Fresh turn** — the usual legacy-code joke blames "the previous dev";
   here the previous dev is you. Not a familiar saying.
5. **Quiet twist / double meaning** — "younger, braver you" rewards a
   second read: braver = bolder, but also sloppier; the curse and the
   author are the same person.

## Program

`main.ts` (plain JavaScript, Node 22, no deps, no network) reads `entry.txt`
next to the script (resolved via `fileURLToPath` + `dirname`, never
`process.cwd()`), validates it in `validateEntry()` (non-empty, single line,
≤ 120 characters), and writes it byte-for-byte to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (`mkdirSync` recursive only, never
`rmSync` of the output dir; throws if `MAKEFUN_OUTPUT_DIR` is unset).
Deterministic. Verified with the mandatory `/tmp`-cwd test, twice,
byte-identical.

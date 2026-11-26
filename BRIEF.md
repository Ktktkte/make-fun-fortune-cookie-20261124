# BRIEF — Fortune Cookie v3

## The line

> The bug is never in the code you suspect; it is in the code you trust.

70 characters, one line, no trailing newline. Gate: 1–120 characters, single
line, UTF-8 — passes with wide margin.

## Why it beats v2

V2 — "The legacy code you curse today was written by a younger, braver
you." — is a joke about legacy code and who wrote it. It lands on the
blame twist and stops there.

V3 picks a different, deeper developer truth: **debugging**. Every developer
has spent hours interrogating the suspicious new code, only to find the bug
hiding in the old, "obviously correct" code they never doubted. The twist
turns on a single word — *trust*: the code you trust is exactly the code
you never test, never re-read, never suspect. That is the fortune-cookie
move: a wise-sounding sentence whose sting only lands on the second read,
when the reader realizes the bug was in the code they vouched for.

## Judge fit (house brief, in order)

1. **Fortune-cookie wisdom for a developer** — yes: one balanced sentence,
   fortune-cookie voice, aimed squarely at a developer.
2. **Reads like a fortune cookie** — one short sentence, single breath,
   "never / it is" framing a small prophecy about your next debugging
   session.
3. **True about a developer's day** — debugging and misplaced trust in
   "known-good" code are the daily bread of every developer.
4. **Fresh turn** — the usual debugging joke is "it's always a typo" or
   "works on my machine"; here the punchline is about trust, not typos.
   A new angle vs v1 (estimates) and v2 (legacy code).
5. **Quiet twist / double meaning** — "suspect" vs "trust" rewards a
   second read: the code you trust is the code you stopped checking, and
   that is exactly where the bug lives.

## Program

`main.ts` (plain JavaScript, Node 22, no deps, no network) reads `entry.txt`
next to the script (resolved via `fileURLToPath` + `dirname`, never
`process.cwd()`), validates it in `validateEntry()` (non-empty, single line,
≤ 120 characters), and writes it byte-for-byte to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (`mkdirSync` recursive only, never
`rmSync` of the output dir; throws if `MAKEFUN_OUTPUT_DIR` is unset).
Deterministic. Verified with the mandatory `/tmp`-cwd test, twice,
byte-identical.

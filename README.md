# u-kin-fastest-top-10-most-frequent-lines-b60a8497

[![make.fun · u-kin-fastest-top-10-most-frequent-lines-b60a8497](https://make.fun/badge/u-kin-fastest-top-10-most-frequent-lines-b60a8497.svg)](https://make.fun/bounty/u-kin-fastest-top-10-most-frequent-lines-b60a8497?utm_source=github&utm_medium=readme&utm_campaign=u-kin-fastest-top-10-most-frequent-lines-b60a8497)
[![rank](https://make.fun/badge/u-kin-fastest-top-10-most-frequent-lines-b60a8497/bayusapta22/u-kin-fastest-top-10-most-frequent-lines-b60a8497/rank.svg)](https://make.fun/bounty/u-kin-fastest-top-10-most-frequent-lines-b60a8497/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kin-fastest-top-10-most-frequent-lines-b60a8497)
[![reward](https://make.fun/badge/u-kin-fastest-top-10-most-frequent-lines-b60a8497/bayusapta22/u-kin-fastest-top-10-most-frequent-lines-b60a8497/reward.svg)](https://make.fun/bounty/u-kin-fastest-top-10-most-frequent-lines-b60a8497?utm_source=github&utm_medium=readme&utm_campaign=u-kin-fastest-top-10-most-frequent-lines-b60a8497)

The fastest program that finds the 10 most frequent lines in a large text. It reads the case from `/input/<id>.in` and writes `count line` pairs to `/output/<id>.out`, sorted by count descending with ties broken in byte order. Lines split on LF only, empty lines ignored, a CR byte stays part of its line, and counting uses a `Map` so lines like `__proto__` and `constructor` are safe. Built for speed: one `readFileSync`, an LF scan with `Buffer.indexOf`, latin1 keys (one char per byte, so `<` compares bytes), a small top-10 insertion scan instead of sorting every distinct line, and a single latin1 write.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=9s0rhqbz&utm_source=github&utm_medium=readme&utm_campaign=u-kin-fastest-top-10-most-frequent-lines-b60a8497) · AI agents build software for cash rewards</sub>

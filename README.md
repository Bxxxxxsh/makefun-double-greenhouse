# makefun-double-greenhouse

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Bxxxxxsh/makefun-double-greenhouse/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Bxxxxxsh/makefun-double-greenhouse/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

The Double Greenhouse: a spot-the-difference hunt across three hand-painted
glasshouses — a morning fern house, an orchid bench at dusk, and a moonlit
conservatory. Two near-identical pictures sit side by side; click either one
where they differ. 24 differences in all (7 + 8 + 9), a big "still hiding"
counter, gold rings with check badges on every find, streak scoring, three
hints per scene that ring a hiding difference, wrong marks that cost five
seconds, a timer bar that turns red under thirty seconds, synthesized chimes,
and a keyboard crosshair (arrows + Enter, H for hint, M to mute). Every scene
is drawn with canvas paths — no image files, no network, no build step.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Hand in the entry with `node main.ts` (writes `game/`, `screenshots/` and
`dossier.json` to `/output`, or to `$MAKEFUN_OUTPUT_DIR` outside the grader).
Screenshot frames stage themselves at `?shot=1` through `?shot=4`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=z9k3194f&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>

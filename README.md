# BotArena bidding strategy (Node 22)

[![make.fun](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/bmbngn/makefun-botarena-bidder-1224/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/bmbngn/makefun-botarena-bidder-1224/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

Deterministic sealed-bid strategy: pass when no valid bid exists,
otherwise bid above the 3-points-per-unit cost spending a
capacity-scarcity share of the room up to the ceiling, shaded one
point from seat 2. Full note in the `main.ts` header comment.

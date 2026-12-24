// BotArena bidding strategy (deterministic; first-to-pass).
//
// How the bid is chosen: a bid is only made when it can be valid -- the
// order fits in the capacity left and its ceiling is above the cost of
// 3 points per capacity unit -- otherwise the answer is pass.  When a
// bid is made it starts one point above cost and spends a share of the
// room between that floor and the ceiling.  The share grows when
// capacity is plentiful relative to the orders still to come (spend
// points to actually win orders before capacity is stranded) and when
// the order is large (big orders are the scarce chance to use
// capacity); it shrinks when capacity is scarce, keeping the bid cheap
// so the orders that are won leave margin.  Seat 2, which loses ties
// to seat 1, shades one point lower when there is room to do so.  The
// result is clamped into [cost + 1, ceiling], so every bid is a whole
// number above cost, at or under the ceiling, and within capacity.
// Nothing is random and nothing reads the clock: the same moment
// always gets the same answer.
const fs = require("fs");

function move(order, size, ceiling, capacity, seat) {
  const cost = 3 * size;
  if (size > capacity || ceiling <= cost) return "pass";
  const floor = cost + 1;
  const room = ceiling - floor;
  const ordersLeft = 31 - order; // this order included, 1..30
  // Capacity per remaining order, against a neutral 1 unit per order.
  const plenty = capacity / ordersLeft;
  let share = 0.3 + 0.12 * Math.min(plenty, 2) + 0.05 * (size - 1);
  if (share > 0.8) share = 0.8;
  let bid = floor + Math.floor(room * share);
  if (seat === 2 && bid > floor) bid -= 1;
  if (bid < floor) bid = floor;
  if (bid > ceiling) bid = ceiling;
  return String(bid);
}

function main() {
  const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const name = fs.readdirSync(inDir)[0];
  const text = fs.readFileSync(inDir + "/" + name, "utf8");
  const lines = text.split("\n");
  const n = parseInt(lines[0], 10);
  const answers = new Array(n);
  for (let i = 1; i <= n; i++) {
    // The input format is fixed: five whole numbers, single spaces.
    const p = lines[i].split(" ");
    answers[i - 1] = move(+p[0], +p[1], +p[2], +p[3], +p[4]);
  }
  fs.writeFileSync(outDir + "/" + name.slice(0, -2) + "out", answers.join("\n") + "\n");
}

main();

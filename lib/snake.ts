/** The rules of the Fusions section's Snake. Kept free of React and canvas so it stays easy to follow. */

export const COLS = 20;
export const ROWS = 24;

export type Twist = "none" | "rain" | "dark";
export interface Cell {
  x: number;
  y: number;
}
export interface Game {
  snake: Cell[];
  dir: Cell;
  /** Turns waiting to be taken, so two quick presses both count. */
  turns: Cell[];
  sparks: Cell[];
  thorns: Cell[];
  score: number;
  ticks: number;
  over: boolean;
}

const same = (a: Cell, b: Cell) => a.x === b.x && a.y === b.y;
const wrap = (c: Cell): Cell => ({ x: (c.x + COLS) % COLS, y: (c.y + ROWS) % ROWS });

function freeCell(g: Pick<Game, "snake" | "sparks" | "thorns">): Cell {
  const head = g.snake[0];
  for (;;) {
    const c = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) };
    const taken = [...g.snake, ...g.sparks, ...g.thorns].some((o) => same(o, c));
    if (!taken && Math.abs(c.x - head.x) + Math.abs(c.y - head.y) > 4) return c;
  }
}

export function newGame(twist: Twist): Game {
  const g: Game = {
    snake: Array.from({ length: 6 }, (_, i) => ({ x: 8 - i, y: 12 })),
    dir: { x: 1, y: 0 },
    turns: [],
    sparks: [],
    thorns: [],
    score: 0,
    ticks: 0,
    over: false,
  };
  g.sparks.push(freeCell(g));
  if (twist !== "rain") g.thorns.push(freeCell(g));
  return g;
}

export function turn(g: Game, dir: Cell) {
  const from = g.turns.at(-1) ?? g.dir;
  const reversing = from.x === -dir.x && from.y === -dir.y;
  if (g.turns.length < 2 && !reversing && !same(from, dir)) g.turns.push(dir);
}

export function step(g: Game, twist: Twist) {
  if (g.over) return;
  g.ticks++;
  g.dir = g.turns.shift() ?? g.dir;

  if (twist === "rain") {
    if (g.ticks % 2 === 0) {
      g.thorns = g.thorns.map((t) => ({ x: t.x, y: t.y + 1 })).filter((t) => t.y < ROWS);
      if (hitsThorn(g)) return;
    }
    if (g.ticks % 5 === 0) g.thorns.push({ x: Math.floor(Math.random() * COLS), y: 0 });
  }

  const head = wrap({ x: g.snake[0].x + g.dir.x, y: g.snake[0].y + g.dir.y });
  const eaten = g.sparks.findIndex((c) => same(c, head));
  const body = eaten < 0 ? g.snake.slice(0, -1) : g.snake;
  if (body.some((c) => same(c, head))) {
    g.over = true;
    return;
  }
  g.snake = [head, ...body];
  if (hitsThorn(g)) return;

  if (eaten >= 0) {
    g.score += 10;
    g.sparks.splice(eaten, 1);
    g.sparks.push(freeCell(g));
    if (twist !== "rain" && g.score % 30 === 0) g.thorns.push(freeCell(g));
  }
}

function hitsThorn(g: Game) {
  g.over = g.thorns.some((t) => same(t, g.snake[0]));
  return g.over;
}

/** Steers the preview: head for the spark, but never into something solid. */
export function autopilot(g: Game) {
  const head = g.snake[0];
  const target = g.sparks[0];
  const options = [g.dir, { x: g.dir.y, y: g.dir.x }, { x: -g.dir.y, y: -g.dir.x }]
    .map((d) => ({ d, to: wrap({ x: head.x + d.x, y: head.y + d.y }) }))
    .filter(
      ({ to }) =>
        !g.snake.some((c) => same(c, to)) &&
        !g.thorns.some((t) => same(t, to) || same({ x: t.x, y: t.y + 1 }, to))
    )
    .sort((a, b) => distance(a.to, target) - distance(b.to, target));
  if (options[0]) g.turns = [options[0].d];
}

const distance = (a: Cell, b: Cell) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

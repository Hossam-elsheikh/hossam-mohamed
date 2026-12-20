"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { COLS, ROWS, autopilot, newGame, step, turn, type Cell, type Game, type Twist } from "@/lib/snake";
import s from "./Fusions.module.css";

const CELL = 16;
const TICK = 115;
const SWIPE = 18;

const twists: { id: Twist; label: string; text: string }[] = [
  { id: "none", label: "No twist", text: "Just Snake. Eat the sparks, stay off the thorns." },
  { id: "rain", label: "Rain", text: "Thorns fall from above while you play." },
  { id: "dark", label: "Dark", text: "You only see what’s close to your head." },
];

const keys: Record<string, Cell> = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  w: { x: 0, y: -1 },
  s: { x: 0, y: 1 },
  a: { x: -1, y: 0 },
  d: { x: 1, y: 0 },
};

function draw(ctx: CanvasRenderingContext2D, g: Game, twist: Twist) {
  const W = COLS * CELL;
  const H = ROWS * CELL;
  const block = (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
  const plus = (c: Cell, color: string, core: string) => {
    const x = c.x * CELL;
    const y = c.y * CELL;
    ctx.shadowColor = color;
    ctx.shadowBlur = 14;
    block(x + 6, y + 2, 4, 12, color);
    block(x + 2, y + 6, 12, 4, color);
    ctx.shadowBlur = 0;
    block(x + 6, y + 6, 4, 4, core);
  };

  block(0, 0, W, H, "#0d0b1e");
  for (let x = 2; x < COLS; x += 4) for (let y = 2; y < ROWS; y += 4) block(x * CELL + 7, y * CELL + 7, 2, 2, "#322c5c");

  g.sparks.forEach((c) => plus(c, "#ffd24a", "#fffbe6"));
  g.thorns.forEach((c) => plus(c, "#ff4d6d", "#0d0b1e"));

  ctx.shadowColor = "#5cf2d6";
  g.snake.forEach((c, i) => {
    const pad = i === 0 ? 0 : Math.min(5, 1 + Math.floor((i / g.snake.length) * 5));
    ctx.shadowBlur = i === 0 ? 18 : 0;
    block(c.x * CELL + pad, c.y * CELL + pad, CELL - pad * 2, CELL - pad * 2, g.over ? "#ff4d6d" : "#5cf2d6");
  });
  ctx.shadowBlur = 0;
  const head = g.snake[0];
  block(head.x * CELL + 4, head.y * CELL + 5, 3, 3, "#0d0b1e");
  block(head.x * CELL + 10, head.y * CELL + 5, 3, 3, "#0d0b1e");

  if (twist === "dark" && !g.over) {
    const cx = (head.x + 0.5) * CELL;
    const cy = (head.y + 0.5) * CELL;
    const light = ctx.createRadialGradient(cx, cy, CELL * 2, cx, cy, CELL * 6.5);
    light.addColorStop(0, "rgb(6 5 15 / 0)");
    light.addColorStop(1, "rgb(6 5 15 / 0.97)");
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, W, H);
  }
}

/** A small Snake with a choice of twist, written for this page in the spirit of Fusions. */
export default function FusionsGame() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const game = useRef<Game | null>(null);
  const swipe = useRef<Cell | null>(null);
  const [twist, setTwist] = useState<Twist>("rain");
  const [mode, setMode] = useState<"preview" | "playing" | "paused" | "over">("preview");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  const start = () => {
    game.current = newGame(twist);
    setScore(0);
    setMode("playing");
    canvas.current?.focus({ preventScroll: true });
  };

  const resume = () => {
    setMode("playing");
    canvas.current?.focus({ preventScroll: true });
  };

  const choose = (next: Twist) => {
    setTwist(next);
    setMode("preview");
    setScore(0);
  };

  const steer = useCallback((dir: Cell) => {
    if (game.current) turn(game.current, dir);
  }, []);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;

    if (mode === "preview") game.current = newGame(twist);
    if (game.current) draw(ctx, game.current, twist);
    const still = mode === "preview" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (mode === "paused" || mode === "over" || still) return;

    let visible = false;
    const seen = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    seen.observe(el);

    const timer = setInterval(() => {
      const g = game.current;
      if (!visible || !g) return;
      if (mode === "preview") {
        if (g.over || g.snake.length > 26) game.current = newGame(twist);
        else autopilot(g);
      }
      step(game.current!, twist);
      draw(ctx, game.current!, twist);
      if (mode !== "playing") return;
      setScore(g.score);
      if (g.over) {
        setBest((b) => Math.max(b, g.score));
        setMode("over");
      }
    }, TICK);

    return () => {
      clearInterval(timer);
      seen.disconnect();
    };
  }, [mode, twist]);

  return (
    <div className={s.game}>
      <div className={s.screen}>
        <div className={s.hud}>
          <b>{score}</b>
          <span>Best {best}</span>
        </div>
        <div className={s.field}>
          <canvas
            ref={canvas}
            width={COLS * CELL}
            height={ROWS * CELL}
            tabIndex={0}
            role="application"
            aria-label="Snake. Steer with the arrow keys, or swipe."
            data-playing={mode === "playing" || undefined}
            onKeyDown={(e) => {
              const dir = keys[e.key];
              if (mode !== "playing") return;
              if (e.key === "Escape") setMode("paused");
              if (!dir) return;
              e.preventDefault();
              steer(dir);
            }}
            onBlur={() => setMode((m) => (m === "playing" ? "paused" : m))}
            onPointerDown={(e) => {
              if (mode !== "playing") return;
              swipe.current = { x: e.clientX, y: e.clientY };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (!swipe.current) return;
              const dx = e.clientX - swipe.current.x;
              const dy = e.clientY - swipe.current.y;
              if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE) return;
              steer(Math.abs(dx) > Math.abs(dy) ? { x: Math.sign(dx), y: 0 } : { x: 0, y: Math.sign(dy) });
              swipe.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerUp={() => (swipe.current = null)}
            onPointerCancel={() => (swipe.current = null)}
          />
          {mode !== "playing" && (
            <div className={s.overlay}>
              {mode === "over" && <p role="status">You scored {score}</p>}
              <button type="button" onClick={mode === "paused" ? resume : start}>
                {mode === "paused" ? "Keep playing" : mode === "over" ? "Play again" : "Play"}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className={s.mixer}>
        <p className={s.formula} aria-hidden="true">
          <span>Snake</span>
          <i>×</i>
          <span>{twists.find((t) => t.id === twist)!.label}</span>
        </p>
        <fieldset>
          <legend>Pick a twist for Snake</legend>
          {twists.map((t) => (
            <label key={t.id}>
              <input type="radio" name="twist" checked={twist === t.id} onChange={() => choose(t.id)} />
              <span>
                <b>{t.label}</b>
                {t.text}
              </span>
            </label>
          ))}
        </fieldset>
        <p className={s.how}>
          Steer with the arrow keys, or swipe on a phone. I wrote this small version for the page; the real game has
          more cores, more twists and a daily set.
        </p>
      </div>
    </div>
  );
}

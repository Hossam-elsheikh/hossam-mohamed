"use client";

import { useRef } from "react";
import type { Product } from "@/lib/content";
import { BackFace, FrontFace, SideFace, packInk } from "./PackArt";
import s from "./Shelf.module.css";

/** Pointer travel, in px, before a press counts as turning the pack instead of opening it. */
const TURN_THRESHOLD = 6;

/** A medicine box that can be dragged around its vertical axis, and opened with a click. */
export default function Pack({ product, index }: { product: Product; index: number }) {
  const { size, rest } = product;
  const ref = useRef<HTMLAnchorElement>(null);
  const angle = useRef(rest);
  const drag = useRef({ active: false, turned: false, startX: 0, startAngle: 0, lastX: 0, lastT: 0, v: 0 });

  const turnTo = (deg: number) => {
    angle.current = deg;
    ref.current?.style.setProperty("--ry", `${deg}deg`);
  };

  /** Come to rest on whichever printed face, English or Arabic, is nearest. */
  const settle = (deg: number) => turnTo(Math.round((deg - rest) / 180) * 180 + rest);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    drag.current = {
      active: true,
      turned: false,
      startX: e.clientX,
      startAngle: angle.current,
      lastX: e.clientX,
      lastT: e.timeStamp,
      v: 0,
    };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    if (!d.turned) {
      if (Math.abs(dx) < TURN_THRESHOLD) return;
      d.turned = true;
      ref.current?.setPointerCapture(e.pointerId);
      ref.current?.setAttribute("data-turning", "");
    }
    const dt = Math.max(1, e.timeStamp - d.lastT);
    d.v = (e.clientX - d.lastX) / dt;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
    turnTo(d.startAngle + dx * 0.9);
  };

  const onPointerUp = () => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    ref.current?.removeAttribute("data-turning");
    if (d.turned) settle(angle.current + d.v * 160);
  };

  return (
    <li
      className={s.item}
      style={
        {
          "--w": size.w,
          "--h": size.h,
          "--d": size.d,
          "--side": packInk[product.id].side,
          "--i": index,
        } as React.CSSProperties
      }
    >
      <a
        ref={ref}
        href={`#${product.id}`}
        className={s.link}
        style={{ "--ry": `${rest}deg` } as React.CSSProperties}
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClick={(e) => {
          if (drag.current.turned) e.preventDefault();
          drag.current.turned = false;
        }}
        onKeyDown={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          turnTo(angle.current + (e.key === "ArrowRight" ? 180 : -180));
        }}
      >
        <span className={s.pack}>
          <span className={s.shadow} />
          <span className={`${s.face} ${s.front}`}>
            <FrontFace product={product} />
          </span>
          <span className={`${s.face} ${s.back}`}>
            <BackFace product={product} />
          </span>
          <span className={`${s.face} ${s.right}`}>
            <SideFace product={product} />
          </span>
          <span className={`${s.face} ${s.left}`}>
            <SideFace product={product} />
          </span>
          <span className={`${s.face} ${s.top}`} />
        </span>
        <span className={s.ticket}>
          <strong>{product.name}</strong>
          <span>{product.tag}</span>
        </span>
      </a>
    </li>
  );
}

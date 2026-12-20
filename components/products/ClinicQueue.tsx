"use client";

import { useState } from "react";
import s from "./Tabibi.module.css";

const patients = ["Rehab", "Karim", "Dina", "Sherif", "Aya"];
const FIRST = 2;
/** Whose phone the third screen is. */
const MINE = 3;

const toArabic = (n: number) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]);

/** A small working copy of Tabibi’s queue: one press moves every screen at once. */
export default function ClinicQueue() {
  const [inside, setInside] = useState(0);
  const last = inside === patients.length - 1;
  const number = inside + FIRST;
  const ahead = MINE - inside;

  return (
    <div className={`wrap ${s.queue}`}>
      <div className={s.tv}>
        <p className={s.deviceName}>Waiting room</p>
        <p className={s.number} lang="ar" key={number}>
          {toArabic(number)}
        </p>
        <p className="sr-only" aria-live="polite">
          Now calling number {number}
        </p>
        <ul className={s.next} aria-label="Next in line">
          {patients.slice(inside + 1).map((name, i) => (
            <li key={name} lang="ar">
              {toArabic(number + i + 1)}
            </li>
          ))}
        </ul>
      </div>

      <div className={s.desk}>
        <p className={s.deviceName}>Reception</p>
        <ol>
          {patients.map((name, i) => (
            <li key={name} data-state={i < inside ? "done" : i === inside ? "inside" : "waiting"}>
              <b>{i + FIRST}</b>
              <span>{name}</span>
              <em>{i < inside ? "Done" : i === inside ? "With the doctor" : "Waiting"}</em>
            </li>
          ))}
        </ol>
      </div>

      <div className={s.phone}>
        <p className={s.deviceName}>{patients[MINE]}&rsquo;s phone</p>
        <p className={s.turn}>
          {ahead > 0 ? `${ahead} ahead of you` : ahead === 0 ? "It’s your turn" : "Get well soon"}
        </p>
        <span className={s.progress} style={{ "--p": Math.min(1, inside / MINE) } as React.CSSProperties} />
      </div>

      <div className={s.control}>
        <button type="button" onClick={() => setInside(last ? 0 : inside + 1)}>
          {last ? "Start the day again" : "Call the next patient"}
        </button>
        <p>
          One press, and every screen in the clinic moves together. This is a small copy of that idea; the live
          demo is the whole clinic.
        </p>
      </div>
    </div>
  );
}

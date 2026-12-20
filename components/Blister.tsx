"use client";

import Image from "next/image";
import { useState } from "react";
import { certificates } from "@/lib/content";
import s from "./Blister.module.css";

/** Eight certificates in a blister pack. Pressing one out shows it. */
export default function Blister() {
  const [popped, setPopped] = useState<number[]>([0]);
  const [active, setActive] = useState(0);
  const certificate = certificates[active];

  const press = (i: number) => {
    setActive(i);
    setPopped((p) => (p.includes(i) ? p : [...p, i]));
  };

  return (
    <section id="certificates" className={s.section} aria-labelledby="certificates-title">
      <div className={`wrap ${s.grid}`}>
        <div>
          <h2 id="certificates-title">Eight certificates</h2>
          <p className={s.intro}>Press one out of the pack to see it.</p>
          <ul className={s.foil}>
            {certificates.map((c, i) => (
              <li key={c.href}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  aria-label={`${c.title}, ${c.issuer}`}
                  data-popped={popped.includes(i) || undefined}
                  onClick={() => press(i)}
                  style={{ "--c": c.color } as React.CSSProperties}
                >
                  <span className={s.bubble}>
                    <span className={s.pill} />
                  </span>
                  <span className={s.name}>{c.short}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <figure className={s.certificate} key={certificate.href}>
          <a href={certificate.href} target="_blank" rel="noopener noreferrer" aria-label={`Verify ${certificate.title}`}>
            <Image
              src={certificate.image}
              alt={`Certificate for ${certificate.title}`}
              width={1200}
              height={900}
              sizes="(min-width: 60rem) 40vw, 100vw"
            />
          </a>
          <figcaption aria-live="polite">
            <strong>{certificate.title}</strong>
            <span>{certificate.issuer}</span>
            <a href={certificate.href} target="_blank" rel="noopener noreferrer">
              Open the original
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

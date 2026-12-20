"use client";

import Image from "next/image";
import { useState } from "react";
import { productById } from "@/lib/content";
import ProductSection from "./ProductSection";
import s from "./Nabih.module.css";

const areas = [
  { file: "today", label: "Today", says: "Whatever is due gathers on one screen, ordered by what is actually pressing.", color: "#2c2b29" },
  { file: "people", label: "Family and friends", says: "It’s been 9 days since you called Khaled. You usually call every 6.", color: "#a9522c" },
  { file: "books", label: "Books", says: "Four pages a day gets you there. You’re two days ahead.", color: "#69599f" },
  { file: "expenses", label: "Expenses", says: "1,580 left over 9 days. That’s 175 a day.", color: "#a9522c" },
  { file: "prayers", label: "Prayers", says: "Times are worked out on the phone, from a built-in list of more than six thousand cities.", color: "#3b6b54" },
  { file: "summary", label: "Weekly summary", says: "Reading moved from mornings to after dinner, and held better there.", color: "#3b6b54" },
];

export default function Nabih() {
  const [active, setActive] = useState(0);
  const [locale, setLocale] = useState<"en" | "ar">("en");
  const area = areas[active];

  return (
    <ProductSection
      product={productById("nabih")}
      lead="An offline personal assistant that gathers prayers, habits, reading and spending into one list for today. There’s no account and no server, and everything you record is encrypted on the phone."
      colors={{ bg: "#e7e2d9", fg: "#2c2b29", accent: "#3b6b54", onAccent: "#fdfbf6" }}
    >
      <div className={`wrap ${s.stage}`}>
        <div className={s.areas} role="group" aria-label="Choose a screen">
          {areas.map((a, i) => (
            <button
              key={a.file}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              style={{ "--c": a.color } as React.CSSProperties}
            >
              {a.label}
            </button>
          ))}
        </div>

        <div className={s.phone}>
          <Image
            key={`${locale}-${area.file}`}
            src={`/products/nabih/${locale}/${area.file}.png`}
            alt={`Nabih’s ${area.label.toLowerCase()} screen in ${locale === "en" ? "English" : "Arabic"}`}
            width={1080}
            height={1920}
            sizes="(min-width: 48rem) 22rem, 80vw"
          />
        </div>

        <div className={s.side}>
          <p className={s.says} key={area.file} style={{ color: area.color }} aria-live="polite">
            {area.says}
          </p>
          <div className={s.locale} role="group" aria-label="App language">
            <button type="button" aria-pressed={locale === "en"} onClick={() => setLocale("en")}>
              English
            </button>
            <button type="button" aria-pressed={locale === "ar"} onClick={() => setLocale("ar")} lang="ar">
              العربية
            </button>
          </div>
          <p className={s.note}>
            Nabih speaks Modern Standard Arabic and four dialects, plus English, French and German. The layout
            mirrors with the language.
          </p>
        </div>
      </div>
    </ProductSection>
  );
}

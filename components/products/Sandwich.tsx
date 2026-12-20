"use client";

import Image from "next/image";
import { useState } from "react";
import { productById } from "@/lib/content";
import ProductSection from "./ProductSection";
import s from "./Sandwich.module.css";

const layers = [
  { id: "bun", title: "Orders", text: "The call center, the branch counter and the online store all feed the same list of orders." },
  { id: "lettuce", title: "Point of sale", text: "The cashier’s screen at each branch, built to be ready for working offline." },
  { id: "cheese", title: "Kitchen", text: "An order moves from the cashier or the call center to the kitchen of the branch that will cook it." },
  { id: "tomato", title: "Delivery", text: "The same order is followed out of the door, all the way to the customer." },
  { id: "base", title: "Menu and reports", text: "The menu, the customers and the reports are managed in one place for every branch." },
] as const;

export default function Sandwich() {
  const [open, setOpen] = useState<number | null>(2);

  return (
    <ProductSection
      product={productById("sandwich")}
      lead="Every branch and every order channel in one system. It’s an Arabic-first platform for restaurants, covering the call center, point of sale, kitchen, delivery, online store, menu and reports."
      colors={{ bg: "#f5860f", fg: "#2a0e04", accent: "#2a0e04", onAccent: "#ffe9c4" }}
    >
      <div className={`wrap ${s.stage}`}>
        <div className={s.sandwich}>
          {layers.map((layer, i) => (
            <div key={layer.id} className={s.layer} data-layer={layer.id} data-open={open === i || undefined}>
              <h4>
                <button
                  type="button"
                  aria-expanded={open === i}
                  aria-controls={`layer-${layer.id}`}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  {layer.title}
                </button>
              </h4>
              <div className={s.filling} id={`layer-${layer.id}`} inert={open !== i}>
                <p>{layer.text}</p>
              </div>
            </div>
          ))}
        </div>

        <a
          className={s.video}
          href="https://www.youtube.com/watch?v=0nU3Qzp3mfo"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/products/sandwich/thumbnail.png"
            alt="The general manager’s dashboard in Sandwich, in Arabic, with sales, orders and branch performance."
            width={1280}
            height={720}
            sizes="(min-width: 56rem) 50vw, 100vw"
          />
          <span>Watch one order travel through the whole system, on YouTube</span>
        </a>
      </div>
    </ProductSection>
  );
}

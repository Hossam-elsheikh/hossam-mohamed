import Image from "next/image";
import { productById } from "@/lib/content";
import ProductSection from "./ProductSection";
import ClinicQueue from "./ClinicQueue";
import s from "./Tabibi.module.css";

const screens = [
  {
    file: "reception",
    title: "Reception",
    text: "Each doctor’s queue, the walk-ins and the arrivals, on one screen.",
    alt: "Tabibi’s reception screen in Arabic, with a queue for each doctor and the patients still to arrive.",
  },
  {
    file: "doctor",
    title: "Doctor",
    text: "The patient in the room, with the vitals the nurse has already recorded.",
    alt: "Tabibi’s doctor screen in Arabic, showing the current patient’s vitals beside the waiting queue.",
  },
  {
    file: "management",
    title: "Owner",
    text: "Today’s figures, and everything that is waiting for a decision.",
    alt: "Tabibi’s management board in Arabic, with today’s counts, collections and pending approvals.",
  },
];

export default function Tabibi() {
  return (
    <ProductSection
      product={productById("tabibi")}
      lead="The whole clinic in one place, from the booking to closing the day. Reception, the doctor, the nurse, the owner and the patient each get the screens that are theirs, on a server of the clinic’s own."
      colors={{ bg: "#0b3b37", fg: "#eafff8", accent: "#8ff5dc", onAccent: "#0b1f1c" }}
    >
      <ClinicQueue />
      <ul className={`wrap ${s.screens}`}>
        {screens.map((screen) => (
          <li key={screen.file}>
            <Image
              src={`/products/tabibi/${screen.file}.png`}
              alt={screen.alt}
              width={2880}
              height={1800}
              sizes="(min-width: 56rem) 60vw, 100vw"
            />
            <p>
              <strong>{screen.title}.</strong> {screen.text}
            </p>
          </li>
        ))}
      </ul>
    </ProductSection>
  );
}

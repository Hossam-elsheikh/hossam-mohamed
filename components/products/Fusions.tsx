import Image from "next/image";
import { productById } from "@/lib/content";
import FusionsGame from "./FusionsGame";
import ProductSection from "./ProductSection";
import s from "./Fusions.module.css";

const screens = [
  { file: "hub", alt: "The Fusions hub, with the Daily Lab and the collection of cores." },
  { file: "fusion-picker", alt: "Choosing a core and a twist in Fusions: Hop crossed with Rain." },
  { file: "snake", alt: "Snake in Fusions, with a score of 50." },
];

export default function Fusions() {
  return (
    <ProductSection
      product={productById("fusions")}
      lead="Short arcade games you can play with one finger, then fuse. Take the rules of one game, add the twist of another, and the run changes. It plays offline, with no account and no ads."
      colors={{ bg: "#131028", fg: "#f4f2ff", accent: "#5cf2d6", onAccent: "#131028" }}
    >
      <div className={`wrap ${s.stage}`}>
        <FusionsGame />
        <ul className={s.screens}>
          {screens.map((screen) => (
            <li key={screen.file}>
              <Image
                src={`/products/fusions/${screen.file}.png`}
                alt={screen.alt}
                width={1080}
                height={2160}
                sizes="(min-width: 64rem) 12rem, 33vw"
              />
            </li>
          ))}
        </ul>
      </div>
    </ProductSection>
  );
}

import { nojeedProductsUrl } from "@/lib/content";
import s from "./MadeAtNojeed.module.css";

export default function MadeAtNojeed() {
  return (
    <div className={`wrap ${s.band}`}>
      <h2>Made at Nojeed, where I&rsquo;m a member of the team.</h2>
      <p>
        All five boxes are Nojeed products. I took part in building them alongside the rest of the team, and each one
        below has a piece you can try right here.{" "}
        <a href={nojeedProductsUrl} target="_blank" rel="noopener noreferrer">
          See them on nojeed.me
        </a>
      </p>
    </div>
  );
}

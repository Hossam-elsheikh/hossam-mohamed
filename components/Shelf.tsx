import { products } from "@/lib/content";
import Pack from "./Pack";
import s from "./Shelf.module.css";

const nav = [
  { label: "Products", href: "#products" },
  { label: "Freelance", href: "#freelance" },
  { label: "Work", href: "#work" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

/** One wide shelf on a desktop, two shorter ones on a phone. */
const rows = [products.slice(0, 3), products.slice(3)];

export default function Shelf() {
  return (
    <div className={s.hero}>
      <header className={`wrap ${s.header}`}>
        <span className={s.me}>Hossam Mohamed Elsheikh</span>
        <nav aria-label="Main">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div className={`wrap ${s.intro}`}>
        <h1>
          <span>I came from pharmacy.</span> <span>Now I put software on the shelf.</span>
        </h1>
        <p>
          I&rsquo;m a full-stack and Odoo developer. Drag a box to turn it around, or click one to see how it
          works.
        </p>
      </div>

      <div className={s.shelf}>
        <span className={s.lip} aria-hidden="true" />
        <div className={s.scene}>
          <span className={s.board} aria-hidden="true" />
          {rows.map((row, r) => (
            <ul key={r} className={s.row}>
              {row.map((product, i) => (
                <Pack key={product.id} product={product} index={r * 3 + i} />
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

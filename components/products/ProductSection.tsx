import type { Product } from "@/lib/content";
import s from "./ProductSection.module.css";

interface Props {
  product: Product;
  /** The sentence that says what the product is. */
  lead: string;
  colors: { bg: string; fg: string; accent: string; onAccent: string };
  children: React.ReactNode;
}

/** The full-bleed frame every product shares: its name in two scripts, what it is, and where to find it. */
export default function ProductSection({ product, lead, colors, children }: Props) {
  return (
    <section
      id={product.id}
      className={s.section}
      aria-labelledby={`${product.id}-name`}
      style={
        {
          "--bg": colors.bg,
          "--fg": colors.fg,
          "--accent": colors.accent,
          "--on-accent": colors.onAccent,
          "--ar-size": `${product.arabicSize}vw`,
        } as React.CSSProperties
      }
    >
      <div className="wrap">
        <div className={s.names}>
          <h3 id={`${product.id}-name`}>{product.name}</h3>
          <span lang="ar" dir="rtl">
            {product.nameAr}
          </span>
        </div>

        <div className={s.about}>
          <p className={s.lead}>{lead}</p>
          <dl className={s.facts}>
            <div>
              <dt>Runs on</dt>
              <dd>{product.platform}</dd>
            </div>
            {product.builtWith && (
              <div>
                <dt>Built with</dt>
                <dd>{product.builtWith}</dd>
              </div>
            )}
            <div>
              <dt>Made by</dt>
              <dd>Nojeed, with me on the team</dd>
            </div>
          </dl>
          <ul className={s.links}>
            {product.links.map((link, i) => (
              <li key={link.href}>
                <a className={i === 0 ? s.primary : s.secondary} href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {children}
    </section>
  );
}

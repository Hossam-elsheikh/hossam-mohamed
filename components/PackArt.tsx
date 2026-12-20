import type { Product, ProductId } from "@/lib/content";

/**
 * The printed faces of each pack, drawn in the units of the box (1 shelf unit = 10 svg units)
 * so the artwork always fits the face it is printed on.
 */

interface Ink {
  ground: string;
  text: string;
  side: string;
  sideText: string;
}

export const packInk: Record<ProductId, Ink> = {
  tabibi: { ground: "#0f766e", text: "#f1fffa", side: "#0b1f1c", sideText: "#8ff5dc" },
  nabih: { ground: "#ebe5da", text: "#2c2b29", side: "#3b6b54", sideText: "#f4efe5" },
  sandwich: { ground: "#f5860f", text: "#2a0e04", side: "#2a0e04", sideText: "#ffc44d" },
  school360: { ground: "#0b5ce8", text: "#ffffff", side: "#0a1f4f", sideText: "#ffffff" },
  fusions: { ground: "#131028", text: "#ffffff", side: "#8e7bff", sideText: "#131028" },
};

const latin = { fontFamily: "var(--latin)", fontWeight: 700 } as const;
const arabic = { fontFamily: "var(--arabic)", fontWeight: 700 } as const;

/** The X from the Fusions icon, one square at a time. */
function PixelX({ x, y, s }: { x: number; y: number; s: number }) {
  const cells: React.ReactNode[] = [];
  for (let i = 0; i < 13; i++) {
    if (i > 4 && i < 8) continue;
    for (const o of [0, 1]) {
      const col = i < 5 ? i + o : i - o;
      cells.push(
        <rect key={`a${i}${o}`} x={x + col * s} y={y + i * s} width={s + 0.3} height={s + 0.3} fill="#5cf2d6" />,
        <rect key={`b${i}${o}`} x={x + (12 - col) * s} y={y + i * s} width={s + 0.3} height={s + 0.3} fill="#8e7bff" />
      );
    }
  }
  return (
    <g>
      {cells}
      <rect x={x + 5 * s} y={y + 4 * s} width={3 * s} height={5 * s} fill="#ffd24a" />
      <rect x={x + 4 * s} y={y + 5 * s} width={5 * s} height={3 * s} fill="#ffd24a" />
      <rect x={x + 6 * s} y={y + 6 * s} width={s} height={s} fill="#fffbe6" />
    </g>
  );
}

/** A progress ring, the shape half of Nabih is drawn with. */
function Ring({ cx, cy, r, done, color }: { cx: number; cy: number; r: number; done: number; color: string }) {
  const c = 2 * Math.PI * r;
  return (
    <g fill="none" strokeWidth={11}>
      <circle cx={cx} cy={cy} r={r} stroke="#cfc7b8" />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        stroke={color}
        strokeDasharray={`${(c * done).toFixed(2)} ${c.toFixed(2)}`}
        transform={`rotate(-90 ${cx} ${cy})`}
      />
    </g>
  );
}

function Artwork({ id }: { id: ProductId }) {
  switch (id) {
    case "tabibi":
      return (
        <g style={arabic}>
          <text x={176} y={214} fontSize={210} fill="#a9f5e1" textAnchor="end" direction="ltr">
            ٢
          </text>
          {["٣", "٤", "٥"].map((n, i) => (
            <g key={n}>
              <rect x={16} y={84 + i * 45} width={36} height={36} rx={7} fill="#0b4f4a" />
              <text x={34} y={110 + i * 45} fontSize={21} fill="#a9f5e1" textAnchor="middle">
                {n}
              </text>
            </g>
          ))}
        </g>
      );
    case "nabih":
      return (
        <g>
          <Ring cx={42} cy={140} r={27} done={0.72} color="#3b6b54" />
          <Ring cx={108} cy={140} r={27} done={0.4} color="#c0673f" />
          <path d="M67 133 q8 -10 16 0" fill="none" stroke="#2c2b29" strokeWidth={7} strokeLinecap="round" />
        </g>
      );
    case "sandwich":
      return (
        <g transform="translate(34 16)">
          <path d="M112 92 a74 50 0 0 1 148 0 z" fill="#ffc44d" />
          <path
            d="M104 92 h156 v12 q-10 10 -20 0 t-20 0 t-20 0 t-20 0 t-20 0 t-20 0 t-20 0 t-16 0 z"
            fill="#4f9a35"
          />
          <path d="M112 108 h148 v8 h-60 l-22 16 l-22 -16 h-44 z" fill="#fff0a8" />
          <rect x={108} y={118} width={152} height={11} rx={5} fill="#d7381d" opacity={0.95} />
          <path d="M112 133 h148 v22 h-130 a18 18 0 0 1 -18 -18 z" fill="#ffc44d" />
        </g>
      );
    case "school360":
      return (
        <g>
          <path d="M68 144 a44 44 0 0 0 88 0" fill="none" stroke="#9cc3ff" strokeWidth={18} />
          <path d="M112 58 L206 106 L112 154 L18 106 Z" fill="#0a1f4f" />
          <path d="M34 114 v42" stroke="#ffffff" strokeWidth={5} />
          <circle cx={34} cy={162} r={9} fill="#ffffff" />
        </g>
      );
    case "fusions":
      return <PixelX x={26} y={56} s={9} />;
  }
}

const nameSize: Record<ProductId, number> = {
  tabibi: 46,
  nabih: 42,
  sandwich: 44,
  school360: 41,
  fusions: 38,
};

const arabicNameSize: Record<ProductId, number> = {
  tabibi: 33,
  nabih: 38,
  sandwich: 37,
  school360: 29,
  fusions: 24,
};

export function FrontFace({ product }: { product: Product }) {
  const { w, h } = product.size;
  const { ground, text } = packInk[product.id];
  return (
    <svg viewBox={`0 0 ${w * 10} ${h * 10}`} aria-hidden="true">
      <rect width="100%" height="100%" fill={ground} />
      <Artwork id={product.id} />
      <text x={14} y={44} fontSize={nameSize[product.id]} fill={text} style={latin} letterSpacing="-0.05em">
        {product.name}
      </text>
      <text x={15} y={h * 10 - 15} fontSize={11.5} fill={text} style={{ ...latin, fontWeight: 560 }}>
        {product.tag}
      </text>
    </svg>
  );
}

export function BackFace({ product }: { product: Product }) {
  const { w, h } = product.size;
  const { ground, text } = packInk[product.id];
  /* The sandwich runs off the edge of its box, so the back mirrors it to leave the Arabic side clear. */
  const flip = product.id === "sandwich" ? `translate(${w * 10} 0) scale(-1 1)` : undefined;
  return (
    <svg viewBox={`0 0 ${w * 10} ${h * 10}`} aria-hidden="true">
      <rect width="100%" height="100%" fill={ground} />
      <g transform={flip}>
        <Artwork id={product.id} />
      </g>
      <text x={w * 10 - 14} y={38} fontSize={arabicNameSize[product.id]} fill={text} style={arabic} direction="rtl">
        {product.nameAr}
      </text>
      <text x={w * 10 - 14} y={h * 10 - 15} fontSize={11} fill={text} style={{ ...arabic, fontWeight: 500 }} direction="rtl">
        {product.tagAr}
      </text>
    </svg>
  );
}

export function SideFace({ product }: { product: Product }) {
  const { h, d } = product.size;
  const { side, sideText } = packInk[product.id];
  return (
    <svg viewBox={`0 0 ${d * 10} ${h * 10}`} aria-hidden="true">
      <rect width="100%" height="100%" fill={side} />
      <text
        transform={`translate(${d * 5 - 10} 14) rotate(90)`}
        fontSize={30}
        fill={sideText}
        style={latin}
        letterSpacing="-0.045em"
      >
        {product.name}
      </text>
    </svg>
  );
}

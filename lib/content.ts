export type ProductId = "tabibi" | "nabih" | "sandwich" | "school360" | "fusions";

export interface Product {
  id: ProductId;
  name: string;
  nameAr: string;
  /** Width-based size (vw) that lets the Arabic share a line with the Latin name. */
  arabicSize: number;
  tag: string;
  tagAr: string;
  platform: string;
  builtWith?: string;
  links: { label: string; href: string }[];
  /** Pack dimensions, in shelf units. */
  size: { w: number; h: number; d: number };
  /** The angle the pack sits at on the shelf, in degrees. */
  rest: number;
}

export const nojeedProductsUrl = "https://www.nojeed.me/en/products";

export const products: Product[] = [
  {
    id: "tabibi",
    name: "tabibi",
    nameAr: "طبيبي",
    arabicSize: 7.6,
    tag: "Clinic system",
    tagAr: "سيستم عيادات",
    platform: "Web and Android",
    links: [
      { label: "Try the live demo", href: "https://www.nojeed.me/demos/tabibi" },
      { label: "Watch the walkthrough", href: "https://www.youtube.com/watch?v=DEg6_9kWVm8" },
    ],
    size: { w: 19, h: 29, d: 8 },
    rest: -24,
  },
  {
    id: "nabih",
    name: "nabih",
    nameAr: "نبيه",
    arabicSize: 7.6,
    tag: "Personal assistant",
    tagAr: "تطبيق موبايل",
    platform: "Android, on Google Play",
    builtWith: "Flutter",
    links: [
      { label: "Get it on Google Play", href: "https://play.google.com/store/apps/details?id=com.nabih.app" },
      { label: "Visit nabih.nojeed.me", href: "https://nabih.nojeed.me" },
    ],
    size: { w: 15, h: 25, d: 6 },
    rest: 22,
  },
  {
    id: "sandwich",
    name: "sandwich",
    nameAr: "ساندويتش",
    arabicSize: 4.8,
    tag: "Restaurant platform",
    tagAr: "نظام تشغيل مطاعم",
    platform: "Web, for many branches",
    links: [
      { label: "Try the live demo", href: "https://sandwich.nojeed.me" },
      { label: "Watch the walkthrough", href: "https://www.youtube.com/watch?v=0nU3Qzp3mfo" },
    ],
    size: { w: 26, h: 17, d: 10 },
    rest: -14,
  },
  {
    id: "school360",
    name: "school 360",
    nameAr: "إدارة مدارس",
    arabicSize: 3,
    tag: "School management",
    tagAr: "بورتال ويب وتطبيق موبايل",
    platform: "Web portal and mobile app",
    builtWith: "Odoo 19",
    links: [{ label: "See it on nojeed.me", href: "https://www.nojeed.me/en/products/school-360" }],
    size: { w: 22, h: 23, d: 7 },
    rest: 20,
  },
  {
    id: "fusions",
    name: "fusions",
    nameAr: "لعبة أركيد",
    arabicSize: 6,
    tag: "Arcade game",
    tagAr: "تعمل دون إنترنت",
    platform: "Android, plays offline",
    builtWith: "Flutter",
    links: [{ label: "See it on nojeed.me", href: "https://www.nojeed.me/en/products/fusions" }],
    size: { w: 17, h: 21, d: 6 },
    rest: 30,
  },
];

export const productById = (id: ProductId) => products.find((p) => p.id === id)!;

export const freelance = [
  {
    title: "Pharma Solutions",
    description:
      "An online store for pharmacies, with a product catalog, order management and inventory tracking.",
    media: "pharma-solutions",
    width: 800,
    height: 450,
    href: "https://pharmasolutionskw.com/en",
  },
  {
    title: "CashLab",
    description:
      "A cashback platform for lab patients. They download their reports and collect points toward rewards.",
    media: "cashlab",
    width: 800,
    height: 468,
    href: "https://lap-bonus.vercel.app/ar/",
  },
  {
    title: "Beauty Center",
    description: "A landing page for Beauty Center, in Arabic.",
    media: "beauty-center",
    width: 600,
    height: 338,
    href: "https://beauty-center-v7ys.vercel.app/",
  },
];

export interface Job {
  company: string;
  role: string;
  period: string;
  description: string;
  stack: string[];
  links: { label: string; href: string }[];
}

export const jobs: Job[] = [
  {
    company: "Abdin Pharmacies",
    role: "Odoo Developer",
    // TODO: replace with the real dates, e.g. "2026 to present".
    period: "Most recent role",
    description:
      "Odoo development for a pharmacy company. It’s the field I started in, this time from the code side.",
    stack: [],
    links: [],
  },
  {
    company: "Nojeed Software Solutions",
    role: "Full Stack Developer",
    period: "2025 to present",
    description:
      "Web applications with Next.js and React, and a part in the five products on the shelf above.",
    stack: ["React", "Next.js", "TypeScript", "GraphQL", "Node.js", "NestJS", "PostgreSQL"],
    links: [
      { label: "Website", href: "https://www.nojeed.me/en" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/106983437" },
    ],
  },
  {
    company: "Robone",
    role: "Full Stack Developer",
    period: "2024 to 2025",
    description:
      "Worked with designers to build websites for high-profile clients, specializing in complex animation and interactive interfaces.",
    stack: ["React", "GSAP", "Sass", "Node.js", "Express", "NestJS", "PostgreSQL"],
    links: [
      { label: "Website", href: "https://www.robonero.com/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/robone-eg" },
    ],
  },
];

export const certificates = [
  {
    short: "MEARN",
    title: "Full Stack Web Development Using MEARN",
    issuer: "Information Technology Institute (ITI), Sohag",
    image: "/certificates/iti.jpg",
    href: "https://drive.google.com/file/d/1w4xhAuVK7zRcVNcEo-xXPM7kynH_qE_x/view?usp=sharing",
    color: "#d8352a",
  },
  {
    short: "NestJS",
    title: "NestJS Masterclass: Node.js Framework Backend Development",
    issuer: "Udemy",
    image: "/certificates/nest-udemy.jpg",
    href: "https://www.udemy.com/certificate/UC-44de9a50-f4ea-4a43-8f96-92b2c01ef2f9/",
    color: "#7a4fd6",
  },
  {
    short: "React",
    title: "React: The Complete Guide",
    issuer: "Udemy",
    image: "/certificates/react-udemy.jpg",
    href: "https://www.udemy.com/certificate/UC-3bb3c897-01ca-46e3-a5dd-7366acd42bfa/",
    color: "#7a4fd6",
  },
  {
    short: "SQL",
    title: "SQL and PostgreSQL: The Complete Developer’s Guide",
    issuer: "Udemy",
    image: "/certificates/sql-udemy.jpg",
    href: "https://www.udemy.com/certificate/UC-53e56135-6ba0-4706-93cd-8a8714fc0dfe/",
    color: "#7a4fd6",
  },
  {
    short: "Security",
    title: "Google Cybersecurity Professional Certificate V2",
    issuer: "Coursera",
    image: "/certificates/cyber.png",
    href: "https://www.credly.com/badges/26a0937e-f9ee-47c6-8fb2-2705e6d71320/linked_in_profile",
    color: "#f0a91b",
  },
  {
    short: "Patterns",
    title: "React: Design Patterns",
    issuer: "LinkedIn Learning",
    image: "/certificates/react-linkedin.jpg",
    href: "https://www.linkedin.com/learning/certificates/8bacd0853628a56039169d808a774319db9cef782077094510326502aa4b50e4",
    color: "#1769c7",
  },
  {
    short: "JavaScript",
    title: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    image: "/certificates/js.png",
    href: "https://freecodecamp.org/certification/fccab0dfc69-d48c-48b6-ac1a-d83e15d060bc/javascript-algorithms-and-data-structures-v8",
    color: "#12805c",
  },
  {
    short: "Responsive",
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    image: "/certificates/RWD.png",
    href: "https://freecodecamp.org/certification/hoss_am/responsive-web-design",
    color: "#12805c",
  },
];

export const ingredients = [
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "NestJS",
  "Express",
  "PostgreSQL",
  "GraphQL",
  "Odoo",
  "Tailwind CSS",
  "Sass",
];

export const contact = {
  email: "hossam.m.elsheikh@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/Hossam-elsheikh" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/hossam-elsheikh-5459a1166/" },
    { label: "Facebook", href: "https://www.facebook.com/hossam.elshie5" },
  ],
};

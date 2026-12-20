import type { Metadata, Viewport } from "next";
import { Alexandria, Archivo, Pixelify_Sans } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const alexandria = Alexandria({
  variable: "--font-alexandria",
  subsets: ["arabic"],
});

/** Only the Fusions section uses this one. */
const pixelify = Pixelify_Sans({
  variable: "--font-pixel",
  subsets: ["latin"],
  preload: false,
});

const title = "Hossam Mohamed Elsheikh | Full-stack and Odoo developer";
const description =
  "Hossam came to software from pharmacy. See the products he has helped build at Nojeed, his freelance projects and his work in Odoo, React and Next.js.";

export const metadata: Metadata = {
  metadataBase: new URL("https://hossam-portfolio.com"),
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#b9e2ca",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${alexandria.variable} ${pixelify.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

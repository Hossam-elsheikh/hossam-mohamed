import Link from "next/link";
import s from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={s.page}>
      <h1>This one isn&rsquo;t on the shelf.</h1>
      <div className={s.shelf} aria-hidden="true" />
      <p>
        The page you asked for doesn&rsquo;t exist. <Link href="/">Go back to the products</Link>
      </p>
    </main>
  );
}

import Image from "next/image";
import { contact, ingredients } from "@/lib/content";
import s from "./Leaflet.module.css";

/** About and contact, folded into the box like the leaflet that comes with any medicine. */
export default function Leaflet() {
  return (
    <section id="contact" className={s.section} aria-labelledby="leaflet-title">
      <div className={`wrap ${s.leaflet}`}>
        <div className={`${s.panel} ${s.first}`}>
          <h2 id="leaflet-title">Read all of this leaflet before you hire me</h2>
          <Image
            src="/profile-avatar.png"
            alt="An illustrated portrait of Hossam, smiling, with a short beard and a dark collared shirt"
            width={1024}
            height={1024}
            sizes="(min-width: 60rem) 24rem, 80vw"
          />
        </div>

        <div className={s.panel}>
          <h3>What I am and what I&rsquo;m used for</h3>
          <p>
            I&rsquo;m Hossam Mohamed Elsheikh, a software engineer. I design and build web applications and Odoo
            systems, from the screen people touch to the database behind it.
          </p>
          <h3>Where I come from</h3>
          <p>
            I started in the pharmaceutical field, where responsibility and attention to detail aren&rsquo;t optional.
            Technology kept pulling at me, so I changed careers. I followed the Open Source Society University path in
            computer science, then earned a certificate in web development from ITI.
          </p>
          <p>My latest role took me back to pharmacy, as an Odoo developer at Abdin Pharmacies.</p>
        </div>

        <div className={s.panel}>
          <h3>What I contain</h3>
          <ul className={s.ingredients}>
            {ingredients.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <h3>How to start</h3>
          <p>
            I&rsquo;m looking for new opportunities, and my inbox is open. Send me a question, a project or just a
            hello, and I&rsquo;ll do my best to get back to you.
          </p>
        </div>
      </div>

      <footer className={`wrap ${s.footer}`}>
        <a className={s.email} href={`mailto:${contact.email}`}>
          {contact.email.split("@")[0]}
          <wbr />@{contact.email.split("@")[1]}
        </a>
        <ul>
          {contact.socials.map((social) => (
            <li key={social.href}>
              <a href={social.href} target="_blank" rel="noopener noreferrer">
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </section>
  );
}

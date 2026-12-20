import { freelance } from "@/lib/content";
import ClipVideo from "./ClipVideo";
import s from "./Freelance.module.css";

export default function Freelance() {
  return (
    <section id="freelance" className={s.section} aria-labelledby="freelance-title">
      <div className="wrap">
        <h2 id="freelance-title">Made to order</h2>
        <p className={s.intro}>Freelance projects, built with React and Next.js for clients.</p>
        <ul className={s.list}>
          {freelance.map((project) => (
            <li key={project.media}>
              <a href={project.href} target="_blank" rel="noopener noreferrer">
                <ClipVideo
                  src={`/freelance/${project.media}.mp4`}
                  poster={`/freelance/${project.media}.png`}
                  width={project.width}
                  height={project.height}
                  label={`A recording of the ${project.title} site being used`}
                />
                <h3>{project.title}</h3>
              </a>
              <p>{project.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

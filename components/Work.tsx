import { jobs } from "@/lib/content";
import s from "./Work.module.css";

/** Jobs, printed as dispensing labels still on their backing strip. The newest one is lifting off. */
export default function Work() {
  return (
    <section id="work" className={s.section} aria-labelledby="work-title">
      <div className="wrap">
        <h2 id="work-title">Where I&rsquo;ve worked</h2>
      </div>
      <div className={s.strip}>
        <ol className={`wrap ${s.labels}`}>
          {jobs.map((job) => (
            <li key={job.company} className={s.label}>
              <div className={s.head}>
                <h3>{job.company}</h3>
                <p>{job.period}</p>
              </div>
              <p className={s.role}>{job.role}</p>
              <p>{job.description}</p>
              {job.stack.length > 0 && <p className={s.stack}>{job.stack.join(", ")}</p>}
              {job.links.length > 0 && (
                <p className={s.links}>
                  {job.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${job.company}: ${link.label}`}
                    >
                      {link.label}
                    </a>
                  ))}
                </p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

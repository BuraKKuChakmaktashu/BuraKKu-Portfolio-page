import { useState } from "react";
import { FaEnvelope, FaGithub, FaLinkedin, FaPause, FaPlay } from "react-icons/fa";
import portrait from "./assets/me.jpg";
import Companion from "./components/Companion";
import Scene from "./components/Scene";
import { contact, languages, profile } from "./data/profile";
import { companion, projects } from "./data/projects";
import { skills } from "./data/skills";
import { currentJob, internships } from "./data/work";

const sections = ["About", "Work", "Projects", "Skills", "Contact"];

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function App() {
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  return (
    <div className={paused ? "paused" : undefined}>
      <header className="bar">
        <nav aria-label="Sections">
          {sections.map((s) => (
            <a key={s} href={`#${s.toLowerCase()}`}>{s}</a>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play animations" : "Pause animations"}
        >
          {paused ? <FaPlay aria-hidden /> : <FaPause aria-hidden />}
        </button>
      </header>

      <main>
        <section className="hero">
          <Scene />
          <p className="katakana" lang="ja">{profile.nameJa}</p>
          <h1>{profile.name}</h1>
          <div className="hero-foot">
            <p>{profile.role}</p>
            <a className="button" href="#about">Meet me</a>
          </div>
        </section>

        <section id="about" className="band about">
          <img src={portrait} width="285" height="248" alt="Burak by the sea at sunset, wearing glasses and a dark T-shirt" />
          <div>
            <h2>About me</h2>
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <dl className="facts">
              {profile.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ul className="langs" aria-label="Languages I speak">
            {languages.map((l) => (
              <li key={l.name}>
                <p className="sample" lang={l.lang}>{l.sample}</p>
                <h3>{l.name}</h3>
                <p>{l.level}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="work" className="band raised">
          <h2>Work</h2>
          <div className="job-head">
            <h3>{currentJob.company}</h3>
            <p>{currentJob.role}</p>
            <p className="dim">{currentJob.period}</p>
          </div>
          <div className="areas">
            {currentJob.areas.map((a) => (
              <div key={a.title}>
                <h4>{a.title}</h4>
                <ul>
                  {a.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="interns">
            {internships.map((i) => (
              <article key={i.company}>
                <h3>{i.company}</h3>
                <p>{i.role}</p>
                <p className="dim">{i.period}</p>
                <p>{i.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="band">
          <h2>Projects</h2>
          <article className="feature">
            <Companion paused={paused} />
            <div>
              <h3>{companion.name}</h3>
              <p>{companion.summary}</p>
              <dl>
                {companion.features.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <Tags items={companion.stack} />
              <p className="dim">{companion.credit}</p>
            </div>
          </article>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.name}>
                <h3>{p.name}</h3>
                <p className="dim">{p.kind}</p>
                <p>{p.summary}</p>
                {p.stack.length > 0 && <Tags items={p.stack} />}
                {p.link && (
                  <a className="code-link" href={p.link}>
                    <FaGithub aria-hidden /> Code on GitHub
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="band raised">
          <h2>Skills</h2>
          <dl className="skills">
            {skills.map(([group, items]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd><Tags items={items} /></dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer id="contact" className="band contact">
        <h2>Contact</h2>
        <p>
          Email is the quickest way to reach me: <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
        <div className="links">
          <a href={`mailto:${contact.email}`}><FaEnvelope aria-hidden /> Email</a>
          <a href={contact.github}><FaGithub aria-hidden /> GitHub</a>
          <a href={contact.linkedin}><FaLinkedin aria-hidden /> LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}

import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from "react-icons/fa";
import { profile, about, highlights, skills, projects, experience, education, achievements } from "./data";
import photo from "./profile.jpeg";
import "./portfolio.css";

function Section({ id, title, children }) {
  return (
    <section className="pf-section" id={id}>
      <h2 className="pf-heading">{title}</h2>
      {children}
    </section>
  );
}

const external = { target: "_blank", rel: "noreferrer" };

function Intro() {
  return (
    <div className="pf-page">
      <header className="pf-hero">
        <div>
          <p className="pf-status">{profile.status}</p>
          <h1 className="pf-name">{profile.name}</h1>
          <p className="pf-role">{profile.role}</p>
          <p className="pf-intro">{profile.intro}</p>
          <div className="pf-actions">
            <a className="pf-btn pf-btn-solid" href={profile.resume} download>
              <FaDownload aria-hidden="true" /> Resume
            </a>
            <Link className="pf-btn" to="/#projects">View projects</Link>
          </div>
          <div className="pf-links">
            <a href={profile.github} {...external}><FaGithub aria-hidden="true" /> GitHub</a>
            <a href={profile.linkedin} {...external}><FaLinkedin aria-hidden="true" /> LinkedIn</a>
            <a href={`mailto:${profile.email}`}><FaEnvelope aria-hidden="true" /> Email</a>
          </div>
        </div>
        <img className="pf-photo" src={photo} alt={profile.name} />
      </header>

      <Section id="about" title="About">
        {about.map((text) => <p className="pf-text" key={text}>{text}</p>)}
        <dl className="pf-stats">
          {highlights.map(({ value, label }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="skills" title="Skills">
        {skills.map(({ group, items }) => (
          <div className="pf-skill-row" key={group}>
            <h3>{group}</h3>
            <ul className="pf-tags">{items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </Section>

      <Section id="projects" title="Projects">
        {projects.map((p) => (
          <article className="pf-card" key={p.title}>
            <div className="pf-card-top">
              <h3>{p.title}</h3>
              <a href={p.github} {...external} aria-label={`${p.title} code on GitHub`}>
                <FaGithub aria-hidden="true" /> Code
              </a>
            </div>
            <p className="pf-text">{p.summary}</p>
            <ul className="pf-points">{p.points.map((point) => <li key={point}>{point}</li>)}</ul>
            <ul className="pf-tags">{p.stack.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
        <p className="pf-text">
          More from my learning: <Link className="pf-inline" to="/playground">React practice apps →</Link>
        </p>
      </Section>

      <Section id="experience" title="Experience">
        {experience.map((e) => (
          <article className="pf-entry" key={e.role}>
            <p className="pf-period">{e.period}</p>
            <h3>{e.role}</h3>
            <p className="pf-org">{e.org}</p>
            <ul className="pf-points">{e.points.map((point) => <li key={point}>{point}</li>)}</ul>
            {e.link && <a className="pf-inline" href={e.link.href} {...external}>{e.link.label} →</a>}
          </article>
        ))}
      </Section>

      <Section id="education" title="Education">
        {education.map((e) => (
          <article className="pf-entry" key={e.title}>
            <p className="pf-period">{e.period}</p>
            <h3>{e.title}</h3>
            <p className="pf-org">{e.school} · {e.detail}</p>
          </article>
        ))}
      </Section>

      <Section id="achievements" title="Achievements">
        {achievements.map((a) => (
          <article className="pf-entry" key={a.title}>
            <h3>{a.title}</h3>
            <p className="pf-org">{a.detail}</p>
          </article>
        ))}
      </Section>

      <Section id="contact" title="Contact">
        <p className="pf-text">
          I'm looking for software development internships. Based in {profile.location}.
        </p>
        <div className="pf-actions">
          <a className="pf-btn pf-btn-solid" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="pf-btn" href={profile.linkedin} {...external}>Message on LinkedIn</a>
        </div>
      </Section>
    </div>
  );
}

export default Intro;

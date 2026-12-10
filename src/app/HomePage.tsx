import { profileLinks, profilePhoto } from "./profile";
import { cvByLang, homeContent, type Lang, type WorkItem } from "./homeContent";
import "./HomePage.css";

type ExternalLinkProps = { href: string; children: React.ReactNode; className?: string; newTab: string };

function ExternalLink({ href, children, className, newTab }: ExternalLinkProps) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span aria-hidden="true"> ↗</span>
      <span className="visually-hidden"> {newTab}</span>
    </a>
  );
}

function SectionLabel({ number, label, id, title }: { number: string; label: string; id: string; title: string }) {
  return (
    <div className="home-section-label">
      <p className="home-eyebrow"><span>{number}</span>{label}</p>
      <h2 id={id}>{title}</h2>
    </div>
  );
}

export default function HomePage({ lang = "es" }: { lang?: Lang }) {
  const t = homeContent[lang];
  const cv = cvByLang[lang];
  const Ext = (props: Omit<ExternalLinkProps, "newTab">) => <ExternalLink {...props} newTab={t.newTab} />;

  const WorkEntry = ({ item, index }: { item: WorkItem; index: number }) => {
    const titleId = `work-${item.id}-title`;
    return (
      <article className="home-work-item" aria-labelledby={titleId}>
        <header className="home-work-meta">
          <span className="home-work-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <ul className="home-status" aria-label={t.work.statusAria}>
            {item.status.map((status) => <li key={status}>{status}</li>)}
          </ul>
          <p>{item.statusNote}</p>
        </header>
        <div className="home-work-body">
          <p className="home-work-kind">{item.kind}</p>
          <h3 id={titleId}>{item.name}</h3>
          {item.image && (
            <figure className="home-work-image">
              <img src={item.image.src} width={item.image.width} height={item.image.height} alt={item.image.alt} loading="lazy" decoding="async" />
              <figcaption>{item.image.caption}</figcaption>
            </figure>
          )}
          <dl className="home-work-story">
            <div><dt>{t.work.labels[0]}</dt><dd>{item.problem}</dd></div>
            <div><dt>{t.work.labels[1]}</dt><dd>{item.responsibility}</dd></div>
            <div><dt>{t.work.labels[2]}</dt><dd>{item.solution}</dd></div>
            <div><dt>{t.work.labels[3]}</dt><dd>{item.result}</dd></div>
          </dl>
          <p className="home-work-stack"><span className="visually-hidden">{t.work.stackAria}</span>{item.stack}</p>
          <ul className="home-work-links">
            {item.links.map((link) => (
              <li key={link.href}>
                {link.external
                  ? <Ext href={link.href}>{link.label}</Ext>
                  : <a href={link.href}>{link.label} <span aria-hidden="true">→</span></a>}
              </li>
            ))}
          </ul>
        </div>
      </article>
    );
  };

  return (
    <div className="home" lang={t.htmlLang}>
      <a className="skip-link" href="#contenido">{t.skip}</a>

      <header className="home-header">
        <div className="home-container home-header-inner">
          <a className="home-brand" href="#inicio">
            <span className="home-brand-mark" aria-hidden="true">IB</span>
            <span>Iván Bozo Catalán</span>
          </a>
          <nav aria-label={t.nav.sections}>
            <ul>
              <li><a href="#trabajo">{t.nav.work}</a></li>
              <li><a href="#experiencia">{t.nav.experience}</a></li>
              <li><a href="#sobre-mi">{t.nav.about}</a></li>
              <li><a href="#eunomi">{t.nav.eunomi}</a></li>
              <li><a href="#contacto">{t.nav.contact}</a></li>
              <li><a className="home-lang-switch" href={t.langSwitch.href} hrefLang={lang === "es" ? "en" : "es"} aria-label={t.langSwitch.aria}>{t.langSwitch.label}</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="contenido">
        <section className="home-hero" id="inicio" aria-labelledby="hero-title">
          <div className="home-container home-hero-grid">
            <div className="home-hero-copy">
              <p className="home-hero-kicker">{t.hero.kicker}</p>
              <h1 id="hero-title">Iván Bozo Catalán</h1>
              <p className="home-hero-roles">
                {t.hero.role}
                <span className="home-hero-stack">{t.hero.stack}</span>
              </p>
              <p className="home-hero-lead">{t.hero.lead}</p>
              <p className="home-hero-availability">{t.hero.availability}</p>
              <div className="home-hero-actions">
                <a className="home-button home-button--primary" href={cv} download>{t.hero.cv} <span aria-hidden="true">↓</span></a>
                <a className="home-button home-button--ghost" href="#trabajo">{t.hero.seeWork}</a>
              </div>
              <ul className="home-profile-links" aria-label={t.hero.profiles}>
                <li><Ext href={profileLinks.linkedin}>LinkedIn</Ext></li>
                <li><Ext href={profileLinks.github}>GitHub</Ext></li>
                <li><a href={`mailto:${profileLinks.email}`}>{profileLinks.email}</a></li>
              </ul>
            </div>
            {profilePhoto && (
              <figure className="home-portrait">
                <img src={profilePhoto.src} width={profilePhoto.width} height={profilePhoto.height} alt={t.hero.photoAlt} fetchPriority="high" />
              </figure>
            )}
          </div>
          <div className="home-container">
            <dl className="home-highlights">
              {t.highlights.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}
            </dl>
          </div>
        </section>

        <section className="home-section" id="trabajo" aria-labelledby="work-title">
          <div className="home-container">
            <SectionLabel number="01" label={t.work.label} id="work-title" title={t.work.title} />
            <p className="home-section-intro">{t.work.intro}</p>
            <div className="home-work-list">
              {t.work.items.map((item, index) => <WorkEntry key={item.id} item={item} index={index} />)}
            </div>
            <div className="home-small-projects">
              <h3>{t.smallProjects.title}</h3>
              <ul>
                {t.smallProjects.items.map((project) => (
                  <li key={project.name}>
                    <p className="home-small-head"><strong>{project.name}</strong><span>{project.status}</span></p>
                    <p>{project.text}</p>
                    <p className="home-work-stack">{project.stack}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="home-section" id="experiencia" aria-labelledby="experience-title">
          <div className="home-container">
            <SectionLabel number="02" label={t.experience.label} id="experience-title" title={t.experience.title} />
            <ol className="home-timeline">
              {t.experience.items.map((item) => (
                <li key={item.org}>
                  <p className="home-timeline-period">{item.period}</p>
                  <div>
                    <h3>{item.org}</h3>
                    <p className="home-timeline-role">{item.role}</p>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="home-section" id="forma-de-trabajo" aria-labelledby="approach-title">
          <div className="home-container">
            <SectionLabel number="03" label={t.approach.label} id="approach-title" title={t.approach.title} />
            <div className="home-ai-note">
              <h3>{t.approach.aiTitle}</h3>
              <p>{t.approach.aiText}</p>
            </div>
            <p className="home-approach-steps">{t.approach.steps}</p>
          </div>
        </section>

        <section className="home-section home-section--tinted" id="sobre-mi" aria-labelledby="about-title">
          <div className="home-container">
            <SectionLabel number="04" label={t.about.label} id="about-title" title={t.about.title} />
            <div className="home-about-grid">
              <div className="home-prose">
                <p className="home-prose-lead">{t.about.lead}</p>
                {t.about.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 24)}>{paragraph}</p>)}
              </div>
              <dl className="home-facts">
                {t.about.facts.map((fact) => <div key={fact.term}><dt>{fact.term}</dt><dd>{fact.value}</dd></div>)}
              </dl>
            </div>
          </div>
        </section>

        <section className="home-section home-section--dark home-section--compact" id="eunomi" aria-labelledby="eunomi-title">
          <div className="home-container">
            <SectionLabel number="05" label={t.eunomi.label} id="eunomi-title" title={t.eunomi.title} />
            <div className="home-eunomi-cta">
              <p>{t.eunomi.text}</p>
              <Ext className="home-button home-button--light" href={profileLinks.eunomi}>{t.eunomi.link}</Ext>
            </div>
          </div>
        </section>

        <section className="home-section" id="capacidades" aria-labelledby="capabilities-title">
          <div className="home-container">
            <SectionLabel number="06" label={t.capabilities.label} id="capabilities-title" title={t.capabilities.title} />
            <dl className="home-capabilities">
              {t.capabilities.groups.map((group) => (
                <div key={group.area}>
                  <dt>{group.area}</dt>
                  <dd>{group.items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="home-section home-contact" id="contacto" aria-labelledby="contact-title">
          <div className="home-container">
            <SectionLabel number="07" label={t.contact.label} id="contact-title" title={t.contact.title} />
            <div className="home-contact-grid">
              <p className="home-prose-lead">{t.contact.lead}</p>
              <ul className="home-contact-list">
                <li><span>{t.contact.email}</span><a href={`mailto:${profileLinks.email}`}>{profileLinks.email}</a></li>
                <li><span>LinkedIn</span><Ext href={profileLinks.linkedin}>ivanbozocatalan</Ext></li>
                <li><span>GitHub</span><Ext href={profileLinks.github}>IvanBozoCa</Ext></li>
                <li><span>{t.contact.cv}</span><a href={cv} download>{t.hero.cv} <span aria-hidden="true">↓</span></a></li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <div className="home-container home-footer-inner">
          <p>© {new Date().getFullYear()} Iván Bozo Catalán · {t.footer.role}</p>
          <ul>
            <li><Ext href={profileLinks.linkedin}>LinkedIn</Ext></li>
            <li><Ext href={profileLinks.github}>GitHub</Ext></li>
            <li><Ext href={profileLinks.eunomi}>Eunomi</Ext></li>
            <li><a href="#inicio">{t.footer.top} <span aria-hidden="true">↑</span></a></li>
          </ul>
        </div>
      </footer>
    </div>
  );
}

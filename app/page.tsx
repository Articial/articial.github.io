import Link from "next/link";

const FEATURED_PROJECTS = [
  {
    slug: "mgj-operations",
    meta: "PT Multi Garmenjaya · Jun–Aug 2026",
    title: "MGJ Catalog Operations",
    summary:
      "Mapped five-channel catalog handoffs (Shopify, Jubelio, Shopee, Blibli, TikTok Shop) and built an Excel BOM description workflow.",
    visual: {
      src: "/visuals/mgj-handoff-diagram.svg",
      alt: "Five-channel catalog handoff workflow diagram from Excel BOM workbook through validation gate and Jubelio to Shopify, Shopee, Blibli, and TikTok Shop",
      width: 800,
      height: 500,
    },
    caseHref: "/work/mgj-operations/",
    repoHref: null,
  },
  {
    slug: "chat-saver",
    meta: "Chrome Extension MV3 · TypeScript",
    title: "Chat Saver",
    summary:
      "Local-first Chrome extension that exports the active-tab AI conversation as Markdown, JSON, plain text, or a ZIP archive.",
    visual: {
      src: "/visuals/chat-saver-popup.png",
      alt: "Chat Saver Chrome extension popup showing format selector, save options, and Download chat button",
      width: 800,
      height: 500,
    },
    caseHref: "/work/chat-saver/",
    repoHref: "https://github.com/Articial/chat-saver",
  },
  {
    slug: "whatsapp-hub",
    meta: "macOS Electron App · v0.2.0",
    title: "WhatsApp Hub",
    summary:
      "Multi-account macOS WhatsApp Web desktop app built on isolated Chromium session partitions with no relay server.",
    visual: {
      src: "/visuals/whatsapp-hub-architecture.svg",
      alt: "WhatsApp Hub multi-partition Electron architecture diagram with keyboard switching and isolated WebContentsView sessions",
      width: 800,
      height: 500,
    },
    caseHref: "/work/whatsapp-hub/",
    repoHref: "https://github.com/Articial/whatsapp-hub",
  },
] as const;

const EXPERIENCE = [
  {
    role: "E-commerce Operations Intern",
    org: "PT Multi Garmenjaya (Cardinal)",
    dates: "Jun–Aug 2026",
    line: "Mapped five-channel catalog handoffs, built an Excel BOM description workbook, and presented a storefront UX/CRO backlog and 12-month roadmap proposal.",
  },
  {
    role: "Teaching Assistant, Operations Management",
    org: "Telkom University",
    dates: "Jun 2026",
    line: "Supported practical POM-QM and Excel QM sessions across three classes and reviewed student assignments.",
  },
  {
    role: "Teaching Assistant, Quantitative Methods",
    org: "Telkom University",
    dates: "Oct 2025–Jan 2026",
    line: "Reviewed quantitative-methods assignments and guided students through solution steps.",
  },
  {
    role: "Organizing Committee Chair, LKKD FEB",
    org: "BEM FEB Telkom University",
    dates: "Feb–Dec 2024",
    line: "Coordinated cross-division schedules, handoffs, and external liaison logistics including Edelweiss Hospital.",
  },
  {
    role: "Chief Operating Officer",
    org: "Ternaktif (P2MW student venture)",
    dates: "2024",
    line: "Co-developed the operating plan converting food waste to livestock feed, coordinating processing handoffs, budget, and reporting.",
  },
] as const;

const CAPABILITIES = [
  {
    group: "Operations",
    items: "Process mapping · SOP documentation · Workflow handoffs · Backlog prioritization",
  },
  {
    group: "E-commerce",
    items: "Shopify · Jubelio · Shopee · Blibli · TikTok Shop · Catalog governance · UX/CRO audits",
  },
  {
    group: "Analysis",
    items: "Excel (BOM matching, lookups, validation) · Google Sheets · POM-QM · SPSS · EViews · MySQL · RStudio",
  },
  {
    group: "Tools & Languages",
    items: "TypeScript · React · Next.js · Electron · Chrome Extensions · Python · Notion · Figma · Indonesian (Native), English (Working)",
  },
] as const;

export default function Home() {
  return (
    <div className="shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header" id="top">
        <Link href="/" className="wordmark">
          <span>articial.me</span>
          <span className="wordmark-tag">/ Abay</span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
          <a
            href="/cv.pdf"
            download="Akbar-Alfa-Rizqy-CV.pdf"
            className="nav-cv"
          >
            CV
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="about" aria-labelledby="intro-title">
          <div className="hero-inner">
            <h1 id="intro-title">Akbar Alfa Rizqy</h1>
            <p className="hero-role">
              Business operations, e-commerce &amp; digital systems · Bandung, Indonesia
            </p>
            <p className="hero-summary">
              I&apos;m Abay, a Telkom University management undergraduate focused on e-commerce
              catalog workflows, project execution, and practical software tools.
            </p>
            <div className="hero-actions">
              <a
                href="/cv.pdf"
                download="Akbar-Alfa-Rizqy-CV.pdf"
                className="btn btn-primary"
              >
                Download CV (PDF)
              </a>
              <a href="mailto:akbar.alfa123@gmail.com" className="btn btn-secondary">
                akbar.alfa123@gmail.com
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="work" aria-labelledby="work-title">
          <div className="section-header">
            <h2 id="work-title" className="section-title">
              Selected work
            </h2>
            <span className="meta">01 — 03</span>
          </div>

          <div className="project-grid">
            {FEATURED_PROJECTS.map((project) => (
              <article className="project-card" key={project.slug}>
                <Link href={project.caseHref} className="project-visual">
                  <img
                    src={project.visual.src}
                    alt={project.visual.alt}
                    width={project.visual.width}
                    height={project.visual.height}
                  />
                </Link>
                <div className="project-body">
                  <p className="project-meta">{project.meta}</p>
                  <h3 className="project-title">
                    <Link href={project.caseHref}>{project.title}</Link>
                  </h3>
                  <p className="project-summary">{project.summary}</p>
                  <div className="project-links">
                    <Link href={project.caseHref} className="text-link">
                      Case study →
                    </Link>
                    {project.repoHref && (
                      <a
                        href={project.repoHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link text-link-muted"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="experience" aria-labelledby="experience-title">
          <div className="section-header">
            <h2 id="experience-title" className="section-title">
              Experience
            </h2>
            <a
              href="/cv.pdf"
              download="Akbar-Alfa-Rizqy-CV.pdf"
              className="text-link text-link-muted"
            >
              Full detail in CV →
            </a>
          </div>

          <div className="exp-list">
            {EXPERIENCE.map((item) => (
              <article className="exp-row" key={`${item.role}-${item.org}`}>
                <div className="exp-head">
                  <h3 className="exp-title">
                    {item.role} <span className="exp-org">· {item.org}</span>
                  </h3>
                  <span className="meta">{item.dates}</span>
                </div>
                <p className="exp-line">{item.line}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="background" aria-labelledby="background-title">
          <div className="section-header">
            <h2 id="background-title" className="section-title">
              Education &amp; capabilities
            </h2>
          </div>

          <div className="bg-stack">
            <dl className="ledger-dl">
              <div className="ledger-row">
                <dt>2023 – Expected 2027</dt>
                <dd>
                  <strong>Telkom University</strong> — B.Mgmt in Telecommunications &amp; Informatics
                  Business Management (Operations concentration · GPA 3.53/4.00 · 123 credits ·
                  EPrT 543). Undergraduate thesis examines satisfaction and intention to reuse MRT
                  Jakarta.
                </dd>
              </div>
              <div className="ledger-row">
                <dt>Jul 2026 – Jul 2029</dt>
                <dd>
                  <strong>Human Resources Staff (Staf SDM)</strong> — BNSP competency certification
                  issued by LSP MSDM Unggul Indonesia (job descriptions, wage &amp; social security
                  administration, HR policy administration).
                </dd>
              </div>
            </dl>

            <dl className="ledger-dl" aria-label="Capabilities and tools">
              {CAPABILITIES.map((row) => (
                <div className="ledger-row" key={row.group}>
                  <dt>{row.group}</dt>
                  <dd>{row.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section" id="contact" aria-labelledby="contact-title">
          <div className="section-header">
            <h2 id="contact-title" className="section-title">
              Contact
            </h2>
          </div>

          <div className="contact-block">
            <p className="contact-lead">
              Open to business operations, e-commerce systems, project coordination, and practical
              software roles.
            </p>
            <a className="contact-email" href="mailto:akbar.alfa123@gmail.com">
              akbar.alfa123@gmail.com
            </a>
            <div className="contact-links">
              <a
                href="/cv.pdf"
                download="Akbar-Alfa-Rizqy-CV.pdf"
                className="text-link"
              >
                Download CV (PDF)
              </a>
              <a
                href="https://linkedin.com/in/akbaralfa"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-link-muted"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/Articial"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-link-muted"
              >
                GitHub ↗
              </a>
              <a
                href="https://articial.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-link-muted"
              >
                articial.app ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>© 2026 Akbar Alfa Rizqy · Bandung, Indonesia</span>
        <div className="footer-links">
          <a href="https://articial.app">articial.app</a>
          <a href="#top">Top ↑</a>
        </div>
      </footer>
    </div>
  );
}

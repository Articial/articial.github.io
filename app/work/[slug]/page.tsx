import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${slug}/` },
    openGraph: {
      title: `${project.title} | Akbar Alfa Rizqy`,
      description: project.summary,
      url: `/work/${slug}/`,
      type: "article",
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: "Akbar Alfa Rizqy, operations and digital work, articial.me",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Akbar Alfa Rizqy`,
      description: project.summary,
      images: ["/og.png"],
    },
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <div className="shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header" id="top">
        <Link className="wordmark" href="/">
          <span>articial.me</span>
          <span className="wordmark-tag">/ Abay</span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <Link href="/#work">Work</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/#contact">Contact</Link>
          <a
            href="/cv.pdf"
            download="Akbar-Alfa-Rizqy-CV.pdf"
            className="nav-cv"
          >
            CV
          </a>
        </nav>
      </header>

      <main id="main" className="case-page">
        <div className="case-back">
          <Link className="text-link" href="/#work">
            ← Back to selected work
          </Link>
        </div>

        <div className="case-header">
          <p className="meta">
            {project.number} / {project.kind}
          </p>
          <h1>{project.title}</h1>
          <p className="case-context">{project.context}</p>
          <p className="case-intro">{project.intro}</p>
        </div>

        {project.visual && (
          <figure className="case-visual">
            <img
              src={project.visual.src}
              alt={project.visual.alt}
              width={project.visual.width}
              height={project.visual.height}
            />
            <figcaption>{project.visual.caption}</figcaption>
          </figure>
        )}

        <section className="case-role" aria-labelledby="role-title">
          <h2 id="role-title">My contribution</h2>
          <p>{project.role}</p>
        </section>

        <div className="case-body">
          {project.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </section>
          ))}

          <aside className="case-boundary" aria-labelledby="boundary-title">
            <h2 id="boundary-title">Scope &amp; boundaries</h2>
            <p>{project.limit}</p>
          </aside>

          <div className="case-actions">
            <Link className="btn btn-primary" href="/#work">
              All featured work
            </Link>
            {project.href && project.linkLabel && (
              <a
                className="btn btn-secondary"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.linkLabel}
              </a>
            )}
          </div>
        </div>

        <nav className="case-next" aria-label="More work">
          <Link className="text-link" href={`/work/${next.slug}/`}>
            Next case study: {next.title} →
          </Link>
          <a
            className="text-link text-link-muted"
            href="mailto:akbar.alfa123@gmail.com"
          >
            Talk with me about this work
          </a>
        </nav>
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

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../projects";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${slug}/` },
    openGraph: { title: `${project.title} | Akbar Alfa Rizqy`, description: project.summary, url: `/work/${slug}/`, type: "article", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Akbar Alfa Rizqy, operations and digital work, articial.me" }] },
    twitter: { card: "summary_large_image", title: `${project.title} | Akbar Alfa Rizqy`, description: project.summary, images: ["/og.png"] },
  };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header shell" id="top"><Link className="wordmark" href="/">Abay<span>/Articial</span></Link><nav aria-label="Main navigation"><Link href="/#experience">Experience</Link><Link href="/#work">All work</Link><Link href="/#contact">Contact</Link><a href="/cv.pdf">CV (PDF)</a></nav></header>
    <main id="main" className="case-page shell">
      <Link className="text-link back-link" href="/#work">← Back to selected work</Link>
      <div className="case-heading"><p className="eyebrow">{project.number} / {project.kind}</p><h1>{project.title}</h1><p className="case-context">{project.context}</p><p className="case-intro">{project.intro}</p></div>
      <section className="case-role" aria-labelledby="role-title"><h2 id="role-title">My contribution</h2><p>{project.role}</p></section>
      <div className="case-body">{project.sections.map((section) => <section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}
        <aside className="case-boundary" aria-labelledby="boundary-title"><h2 id="boundary-title">Scope & boundaries</h2><p>{project.limit}</p></aside>
        <div className="case-actions">
          <Link className="button button-primary" href="/#projects">Explore selected projects <span aria-hidden="true">↗</span></Link>
          {"href" in project && <a className="button button-secondary" href={project.href}>{project.linkLabel}</a>}
        </div>
      </div>
      <nav className="case-next" aria-label="More work"><Link className="text-link" href={`/work/${next.slug}/`}>Next account: {next.title} <span aria-hidden="true">↗</span></Link><a className="text-link" href="mailto:akbar.alfa123@gmail.com">Talk with me about this work</a></nav>
    </main>
    <footer className="site-footer shell"><span>© 2026 Akbar Alfa Rizqy · Bandung</span><span className="domain-links"><a href="https://articial.app">Applications · articial.app</a></span><a href="#top">Back to top ↑</a></footer>
  </>;
}

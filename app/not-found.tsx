import Link from "next/link";

export default function NotFound() {
  return <>
    <header className="site-header shell"><Link className="wordmark" href="/">articial<span>.me</span></Link></header>
    <main className="case-page shell"><p className="eyebrow">404 / Page not found</p><div className="case-heading"><h1>This page isn&apos;t here.</h1><p className="case-intro">The link may have changed. My background and selected work are on the homepage.</p></div><nav aria-label="Page recovery"><Link className="button" href="/">Return to my profile</Link></nav></main>
    <footer className="site-footer shell"><span>Akbar Alfa Rizqy · Bandung</span><a href="mailto:akbar.alfa123@gmail.com">Contact me</a></footer>
  </>;
}

import assert from "node:assert/strict";
import { readFileSync, statSync, existsSync } from "node:fs";
import { resolve, sep } from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";

const out = resolve("out");
const origin = "https://articial.me";
const cases = [
  ["/work/mgj-operations/", "Making catalog work clearer", ["E-commerce Operations Intern", "Shopify", "Excel", "not evidence of a production implementation"]],
  ["/work/sora-living/", "SORA Living", ["fictional", "browser-local", "separate local state", "not connected"]],
  ["/work/chat-saver/", "Chat Saver", ["rendered", "active tab", "Markdown", "best-effort"]],
];
const parser = String.raw`
from html.parser import HTMLParser
import json, sys
class Page(HTMLParser):
 def __init__(self):
  super().__init__(convert_charrefs=True)
  self.tags=[]; self.ids=[]; self.text=[]; self.headings=[]; self.main=[]; self.title=[]; self.stack=[]
 def handle_starttag(self, tag, attrs):
  a=dict(attrs); self.tags.append([tag,a]); self.stack.append(tag)
  if 'id' in a: self.ids.append(a['id'])
  if tag in ('h1','h2','h3','h4','h5','h6'): self.headings.append([tag,''])
  if tag in ('meta','link','img','input','br','hr','source','wbr'): self.stack.pop()
 def handle_startendtag(self,tag,attrs): self.handle_starttag(tag,attrs)
 def handle_endtag(self,tag):
  if tag in self.stack:
   self.stack=self.stack[:len(self.stack)-1-self.stack[::-1].index(tag)]
 def handle_data(self, data):
  if any(t in self.stack for t in ('script','style')): return
  self.text.append(data)
  if 'main' in self.stack: self.main.append(data)
  if 'title' in self.stack: self.title.append(data)
  if self.headings and any(t in self.stack for t in ('h1','h2','h3','h4','h5','h6')): self.headings[-1][1]+=data
p=Page(); p.feed(sys.stdin.read()); print(json.dumps({'tags':p.tags,'ids':p.ids,'text':' '.join(p.text),'main':' '.join(p.main),'title':''.join(p.title),'headings':p.headings}))
`;
const pages = new Map();
function localFile(path) {
  const decoded = decodeURIComponent(path);
  const file = resolve(out, `.${decoded.endsWith("/") ? `${decoded}index.html` : decoded}`);
  assert.ok(file.startsWith(out + sep), `Path escaped export: ${path}`);
  return file;
}
function page(route) {
  if (pages.has(route)) return pages.get(route);
  const file = localFile(route);
  assert.ok(existsSync(file), `Missing exported HTML ${file}; run npm run build first`);
  const html = readFileSync(file, "utf8");
  assert.match(html, /<!doctype html>/i);
  const parsed = spawnSync("python3", ["-c", parser], { input: html, encoding: "utf8" });
  assert.equal(parsed.status, 0, parsed.stderr);
  const data = JSON.parse(parsed.stdout);
  pages.set(route, data);
  return data;
}
function attrs(data, tag) { return data.tags.filter(([t]) => t === tag).map(([, a]) => a); }
function meta(data, key) { return attrs(data, "meta").find(a => a.name === key || a.property === key)?.content; }

for (const [route, title, facts] of [["/", "Akbar Alfa Rizqy", ["Bandung", "Expected 2027", "LSP MSDM Unggul Indonesia", "Oct 2025", "Jun 2026"]], ...cases]) {
  test(`${route}: real prerendered content, semantics and unique metadata`, () => {
    const data = page(route);
    assert.equal(attrs(data, "html")[0].lang, "en");
    assert.equal(data.title, route === "/" ? "Akbar Alfa Rizqy (Abay) | Operations, E-commerce & Digital Systems" : `${title} | Akbar Alfa Rizqy`);
    for (const landmark of ["header", "nav", "main", "footer"]) assert.ok(attrs(data, landmark).length, `Missing ${landmark}`);
    assert.equal(data.headings.filter(([tag]) => tag === "h1").length, 1);
    assert.ok(data.headings.find(([tag]) => tag === "h1")[1].includes(route === "/" ? "Akbar Alfa Rizqy" : title));
    assert.ok(data.main.length > 900, "Main content must be in HTML, not client-only data");
    for (const fact of facts) assert.ok(data.main.includes(fact), `Missing visible fact: ${fact}`);
    assert.doesNotMatch(data.text, /(?<!MRT )Jakarta|Agate|Sinergi|500-SKU|104 committee|500 participants|Autofix|Chickunyah|omnichannel product data reliability|\[REAL DATA\]/i);
    assert.equal(new Set(data.ids).size, data.ids.length, "Duplicate IDs");
    let previous = 0;
    for (const [tag] of data.headings) { const level = Number(tag[1]); assert.ok(level <= previous + 1, `Skipped heading ${tag}`); previous = level; }
    assert.equal(attrs(data, "link").find(a => a.rel === "canonical")?.href, origin + route);
    assert.equal(meta(data, "og:url"), origin + route);
    assert.ok(meta(data, "og:title")?.includes(route === "/" ? "Akbar Alfa Rizqy" : title));
    assert.ok(meta(data, "description")?.length > 60);
    assert.equal(meta(data, "twitter:card"), "summary_large_image");
    assert.equal(meta(data, "og:image"), origin + "/og.png");
    assert.equal(attrs(data, "link").find(a => a.rel.includes("icon"))?.href, "/favicon.svg");
    assert.ok(meta(data, "robots")?.includes("index"));
    assert.doesNotMatch(meta(data, "viewport") || "", /user-scalable=no|maximum-scale=1/);
    assert.ok(attrs(data, "a").some(a => a.href === "#main"), "Skip link missing");
  });
}

test("homepage preserves identity, verified CV evidence, and the simplified content hierarchy", () => {
  const home = page("/");
  assert.equal(home.headings[0][0], "h1");
  assert.ok(home.headings[0][1].includes("Akbar Alfa Rizqy"));
  assert.deepEqual(home.headings.filter(([tag]) => tag === "h2").map(([, text]) => text), ["Featured work", "Selected projects", "Experience", "Capabilities", "Education & credentials", "Contact"]);
  for (const fact of ["Akbar Alfa Rizqy", "Business operations, e-commerce & digital systems.", "project execution", "Bandung, Indonesia", "Expected 2027", "MRT Jakarta", "Ternaktif", "LKKD FEB"]) assert.ok(home.main.includes(fact), `Missing visible identity or scope: ${fact}`);
  const sections = attrs(home, "section");
  assert.equal(sections[0]["aria-labelledby"], "intro-title");
  assert.ok(sections.some(section => section.id === "about"), "About destination missing");
  assert.ok(sections.some(section => section.id === "work"), "Featured-work section missing");
  assert.ok(sections.some(section => section.id === "projects"), "Selected-projects section missing");
  assert.ok(sections.some(section => section.id === "experience"), "Professional experience section missing");
  assert.ok(sections.some(section => section.id === "capabilities"), "Capabilities section missing");
  assert.ok(sections.some(section => section.id === "education"), "Education and credentials section missing");
  assert.ok(sections.some(section => section.id === "contact"), "Contact section missing");
  assert.ok(home.main.indexOf("Selected projects") < home.main.indexOf("E-commerce Operations Intern"), "Selected projects precede experience");
  assert.ok(home.main.indexOf("Experience") < home.main.indexOf("Capabilities"));
  assert.ok(home.main.indexOf("Capabilities") < home.main.indexOf("Education & credentials"));
  assert.ok(attrs(home, "a").some(a => a.href === "/design-lab/whatsapp-hub-showcase/"), "WhatsApp walkthrough is missing");
  assert.ok(attrs(home, "a").some(a => a.href === "https://articial.app"), "Applications destination missing");
  assert.ok(attrs(home, "a").some(a => a.href === "#work"));
  assert.ok(attrs(home, "a").some(a => a.href === "/cv.pdf" && a.download === "Akbar-Alfa-Rizqy-CV.pdf"));
  assert.doesNotMatch(home.main, /agency, consultant with dozens of clients/i);
});

test("all exported navigation, fragments and local assets resolve", () => {
  for (const route of ["/", ...cases.map(([r]) => r)]) {
    const data = page(route);
    if (route !== "/") {
      assert.equal(attrs(data, "button").length, 0, "Static profile needs no dead buttons");
    }
    for (const [tag, attr] of data.tags) {
      const reference = tag === "a" || tag === "link" ? attr.href : ["script", "img", "source"].includes(tag) ? attr.src : undefined;
      if (!reference) continue;
      assert.doesNotMatch(reference, /^(javascript:|https?:\/\/[^/]*\.invalid)/);
      if (reference.startsWith("mailto:")) { assert.equal(reference, "mailto:akbar.alfa123@gmail.com"); continue; }
      const url = new URL(reference, origin + route);
      assert.equal(url.protocol, "https:");
      if (url.origin !== origin) continue;
      const target = localFile(url.pathname);
      assert.ok(existsSync(target), `${route}: missing target ${reference}`);
      assert.ok(statSync(target).size > 0, `Empty target ${reference}`);
      if (url.hash) assert.ok(page(url.pathname).ids.includes(decodeURIComponent(url.hash.slice(1))), `Missing fragment ${reference}`);
      if (tag === "img") { assert.ok("alt" in attr); assert.ok((attr.width && attr.height) || attr.style?.includes("aspect-ratio")); }
    }
  }
  const home = page("/");
  for (const href of ["/design-lab/whatsapp-hub-showcase/", "https://articial.app", "https://linkedin.com/in/akbaralfa", "mailto:akbar.alfa123@gmail.com", "/cv.pdf", ...cases.filter(([route]) => route !== "/work/sora-living/").map(([r]) => r)]) assert.ok(attrs(home, "a").some(a => a.href === href), `Missing destination ${href}`);
});

test("CV, OG and crawler assets are actual export files", () => {
  const pdf = readFileSync(localFile("/cv.pdf"));
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
  assert.ok(pdf.length > 10000);
  const png = readFileSync(localFile("/og.png"));
  assert.equal(png.subarray(1, 4).toString(), "PNG");
  assert.equal(png.readUInt32BE(16), 1200); assert.equal(png.readUInt32BE(20), 630);
  assert.equal(readFileSync(localFile("/CNAME"), "utf8").trim(), "articial.me");
  const robots = readFileSync(localFile("/robots.txt"), "utf8");
  assert.match(robots, /Allow: \/(\r?\n|$)/);
  assert.ok(robots.includes("Sitemap: https://articial.me/sitemap.xml"));
  const sitemap = readFileSync(localFile("/sitemap.xml"), "utf8");
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.ok(locations.includes("https://articial.me/"));
});

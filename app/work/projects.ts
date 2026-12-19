export interface CaseStudy {
  slug: string;
  number: string;
  title: string;
  context: string;
  kind: string;
  summary: string;
  intro: string;
  role: string;
  visual?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
  };
  sections: ReadonlyArray<{ title: string; text: string }>;
  limit: string;
  href?: string;
  linkLabel?: string;
}

export const projects: readonly CaseStudy[] = [
  {
    slug: "mgj-operations",
    number: "01",
    title: "Making catalog work clearer",
    context: "MGJ / Cardinal · Internship · Jun–Aug 2026",
    kind: "Operations process",
    summary:
      "Mapped five-channel catalog handoffs across Shopify, Jubelio, Shopee, Blibli, and TikTok Shop, paired with an Excel BOM description workflow and storefront UX/CRO review.",
    intro:
      "During my e-commerce operations internship at PT Multi Garmenjaya (Cardinal), I worked with the Marketing Online team to understand how product information moves from source records to storefronts.",
    role: "E-commerce Operations Intern, Marketing Online. My contribution covered workflow mapping, spreadsheet preparation, storefront review, and recommendations. I was not responsible for a company-wide production rollout.",
    visual: {
      src: "/visuals/mgj-handoff-diagram.svg",
      alt: "Five-channel e-commerce catalog handoff workflow from Excel BOM workbook through validation gate and Jubelio to Shopify, Shopee, Blibli, and TikTok Shop",
      width: 800,
      height: 500,
      caption: "Five-channel catalog handoff diagram built from the sanitized internship process account.",
    },
    sections: [
      {
        title: "Start with the handoffs",
        text: "I mapped product data and catalog workflows across Shopify, Jubelio, Shopee, Blibli, and TikTok Shop. I focused on where information came from, what needed checking, and what the next person needed to continue the work.",
      },
      {
        title: "Make preparation repeatable",
        text: "I designed an Excel-based product description workflow using item and BOM code matching, structured prompts, and validation checks. The aim was more consistent preparation, not an unreviewed automatic publishing pipeline.",
      },
      {
        title: "Turn observations into decisions",
        text: "I reviewed navigation, product pages, search, cart, and checkout, then organized observations into a prioritized improvement backlog. I also prepared a proof of concept and a digital operations roadmap, and presented recommendations to company leadership.",
      },
      {
        title: "What I took forward",
        text: "I learned to separate a useful recommendation from a production commitment. A clearer handoff, explicit source data, and a review step matter before adding more automation.",
      },
    ],
    limit:
      "This is a sanitized process account. I do not publish company datasets, internal figures, customer information, dashboards, or internship documents. Proof of concept and roadmap work are proposals, not evidence of a production implementation or measured business results.",
  },
  {
    slug: "chat-saver",
    number: "02",
    title: "Chat Saver",
    context: "Personal utility · Chat Bridge Exporter",
    kind: "Chrome extension",
    summary:
      "Local-first Chrome extension that exports the conversation visible in an active browser tab as Markdown, JSON, plain text, or a ZIP archive.",
    intro:
      "When I want to continue a conversation elsewhere, the useful context should be readable outside the original chat interface. Chat Saver, named Chat Bridge Exporter in its current source, focuses on that small task.",
    role: "Personal browser utility. I worked on active-tab extraction and export packaging, with output that can be inspected and reused instead of tied to another account service.",
    visual: {
      src: "/visuals/chat-saver-popup.png",
      alt: "Chat Saver Chrome extension popup showing format selector (Markdown, JSON, Plain text), save options, and Download chat action",
      width: 800,
      height: 500,
      caption: "Actual extension popup UI rendered from Articial/chat-saver (popup/popup.html).",
    },
    sections: [
      {
        title: "Read what is already visible",
        text: "The extension injects a content script into the active tab when requested. It reads the DOM that the browser has rendered, using provider selectors and generic message heuristics. It does not retrieve hidden server-side chat history.",
      },
      {
        title: "Keep the output portable",
        text: "Exports can be Markdown, JSON, plain text, or a ZIP bundle. The ZIP can include accessible detected attachments and an attachment manifest. If an original image is inaccessible, a visible preview may be saved instead.",
      },
      {
        title: "Design around the limits",
        text: "Virtualized conversations may require older turns to be brought into view. Attachment metadata alone cannot recover a file. Provider markup changes, so extraction is best-effort. I do not present this utility as an account backup or a way around platform access controls.",
      },
    ],
    limit:
      "Only rendered content and accessible attachments can be exported. Preview images can be lower resolution. Browser-extension end-to-end behavior has not been reverified for this portfolio release. This is a utility, not a hosted synchronization service.",
    href: "https://github.com/Articial/chat-saver",
    linkLabel: "View Chat Saver source on GitHub ↗",
  },
  {
    slug: "whatsapp-hub",
    number: "03",
    title: "WhatsApp Hub",
    context: "Personal utility · macOS Apple Silicon · Electron v0.2.0",
    kind: "Desktop app",
    summary:
      "Multi-account macOS WhatsApp Web desktop app built on isolated Chromium WebContentsView session partitions with no relay server.",
    intro:
      "Running separate personal, project, and community WhatsApp accounts in browser tabs quickly turns into session collisions and tab sprawl. WhatsApp Hub wraps official WhatsApp Web in isolated desktop partitions.",
    role: "Personal desktop utility built with Electron, TypeScript, React, and Vite. I designed the multi-partition account manager, keyboard switching, and strict navigation and permission guards.",
    visual: {
      src: "/visuals/whatsapp-hub-architecture.svg",
      alt: "WhatsApp Hub architecture diagram showing macOS sidebar shortcuts switching between isolated Electron WebContentsView partitions loading official web.whatsapp.com",
      width: 800,
      height: 500,
      caption: "Isolated WebContentsView partition architecture from Articial/whatsapp-hub.",
    },
    sections: [
      {
        title: "Isolate each account cleanly",
        text: "Each account runs inside its own Electron WebContentsView backed by a dedicated persistent Chromium partition (persist:whatsapp-<id>). Cookies, IndexedDB, LocalStorage, and service workers stay strictly separated across accounts.",
      },
      {
        title: "Wrap official WhatsApp Web directly",
        text: "The app loads https://web.whatsapp.com/ directly without DOM injection, message scraping, unofficial protocol clients, or a third-party relay server.",
      },
      {
        title: "Harden the desktop boundary",
        text: "Both the renderer shell and every account view run with nodeIntegration disabled, contextIsolation enabled, and sandboxing turned on. Navigation is allowlisted to official WhatsApp domains, while external links open in the default macOS browser.",
      },
    ],
    limit:
      "Local-first personal utility targeting macOS Apple Silicon. Does not add unofficial automation or server-side message syncing; relies on official WhatsApp Web session persistence.",
    href: "https://github.com/Articial/whatsapp-hub",
    linkLabel: "View WhatsApp Hub source on GitHub ↗",
  },
  {
    slug: "sora-living",
    number: "04",
    title: "SORA Living",
    context: "Personal concept · Fictional business",
    kind: "Browser-local prototype",
    summary:
      "I explored how a fictional interiors business could present its services, help people browse a collection, and make operational handoffs easier to understand.",
    intro:
      "I use SORA Living as a fictional business to explore connected business needs without presenting a real client or a live commerce integration. The project contains a Studio website, Shop, Operations, and Connect demonstrations.",
    role: "Personal concept and frontend implementation. I worked on the interface, content structure, and local interactions around a fictional interiors business. Licensed reference photography is illustration, not my completed interior work.",
    sections: [
      {
        title: "One business, different tasks",
        text: "Studio explains services and collections. Shop explores product discovery, details, and a local cart. Operations simulates inventory and order workflows. Connect simulates inquiry assignment, quotation approval, and follow-up.",
      },
      {
        title: "Keep the boundary visible",
        text: "I treated the Shop as a browser-local prototype and the internal tools as local simulations. Each demonstration keeps separate local state; shared fictional IDs do not mean live synchronization. Shopify and payment processing are not connected.",
      },
      {
        title: "What this lets me explore",
        text: "I can examine how a customer-facing interface relates to operational records, and where clear status, validation, and handoff language are needed. The work is an interface experiment, not a claim that a real business runs on this system.",
      },
    ],
    limit:
      "Nothing in these demonstrations sends messages, submits inquiries, places orders, or synchronizes external systems. No live checkout, Shopify, or ERP integration is claimed. The homepage shows the original public Studio preview for local review, not proof of completed client interiors or a live connected business. Pixel-safety review remains pending before publication.",
  },
];

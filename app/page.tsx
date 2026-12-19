"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { GooeyNav } from "@/components/ui/gooey-nav";
import { ScrollProgress, type ScrollProgressSection } from "@/components/ui/scroll-progress";
import "./homepage.css";

/* ─────────────────────────────────────────────────────────────
   NAVIGATION SECTIONS FOR RARE UI SCROLL PROGRESS
   ───────────────────────────────────────────────────────────── */

const PAGE_SECTIONS: ScrollProgressSection[] = [
  { id: "about", label: "About" },
  { id: "work", label: "Featured work" },
  { id: "projects", label: "Selected projects" },
  { id: "experience", label: "Experience" },
  { id: "capabilities", label: "Capabilities" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

/* ─────────────────────────────────────────────────────────────
   HEADLINE STATEMENTS & FEATURED WORK PERSPECTIVES
   ───────────────────────────────────────────────────────────── */

interface HeadlineStatement {
  id: string;
  label: string;
  contextLabel: string;
  problem: string;
  verb: string;
  solution: string;
}

const STATEMENTS: HeadlineStatement[] = [
  {
    id: "ecommerce-ops",
    label: "E-commerce operations",
    contextLabel: "E-commerce operations · Internship case study (PT Multi Garmenjaya)",
    problem: "product catalogs",
    verb: "work",
    solution: "workflows to validate their data.",
  },
  {
    id: "browser-tools",
    label: "Chat Saver",
    contextLabel: "Chat Saver · Personal browser utility",
    problem: "browser conversations",
    verb: "work",
    solution: "a tool to export them.",
  },
  {
    id: "messaging",
    label: "WhatsApp Hub",
    contextLabel: "WhatsApp Hub · Personal macOS utility",
    problem: "multi-account messaging",
    verb: "works",
    solution: "a Mac app to manage it.",
  },
];

/* ─────────────────────────────────────────────────────────────
   WHATSAPP HUB SHOWCASE DATA (FICTIONAL & PRIVACY-SAFE)
   ───────────────────────────────────────────────────────────── */

interface MessageItem {
  id: string;
  type: "inbound" | "outbound";
  text: string;
  time: string;
}

interface ChatItem {
  id: string;
  title: string;
  subLabel: string;
  snippet: string;
  time: string;
  unread: number;
  avatarColor: string;
  avatarText: string;
  messages: MessageItem[];
}

interface ShowcaseAccount {
  id: string;
  name: string;
  initials: string;
  color: string;
  partition: string;
  shortcut: string;
  userProfile: string;
  chats: ChatItem[];
}

const DEMO_ACCOUNTS: ShowcaseAccount[] = [
  {
    id: "whatsapp-1",
    name: "Personal Workspace",
    initials: "PW",
    color: "#25D366",
    partition: "persist:whatsapp-1",
    shortcut: "⌘1",
    userProfile: "Personal Workspace (Demo)",
    chats: [
      {
        id: "c1",
        title: "Saved Notes & Itinerary",
        subLabel: "Fictional demo conversation · Reconstructed UI",
        snippet: "Weekend logistics confirmed",
        time: "11:42",
        unread: 0,
        avatarColor: "#128C7E",
        avatarText: "SN",
        messages: [
          {
            id: "m1",
            type: "inbound",
            text: "Please verify the upcoming travel itinerary and packing checklist when convenient.",
            time: "11:38",
          },
          {
            id: "m2",
            type: "outbound",
            text: "Reviewed and confirmed. All details filed in persistent session partition 01.",
            time: "11:42",
          },
        ],
      },
      {
        id: "c2",
        title: "Home Network Support",
        subLabel: "Fictional demo conversation · Reconstructed UI",
        snippet: "Router firmware updated successfully",
        time: "09:15",
        unread: 1,
        avatarColor: "#007AFF",
        avatarText: "HN",
        messages: [
          {
            id: "m1b",
            type: "inbound",
            text: "Scheduled maintenance check completed on the local gateway.",
            time: "09:12",
          },
          {
            id: "m2b",
            type: "outbound",
            text: "Thanks. Connection stability looks clean from Bandung.",
            time: "09:15",
          },
        ],
      },
      {
        id: "c3",
        title: "Family Circle",
        subLabel: "Fictional demo conversation · Reconstructed UI",
        snippet: "See you on Sunday for dinner!",
        time: "Yesterday",
        unread: 0,
        avatarColor: "#AF52DE",
        avatarText: "FC",
        messages: [
          {
            id: "m1c",
            type: "inbound",
            text: "Are we still meeting on Sunday evening?",
            time: "Yesterday",
          },
          {
            id: "m2c",
            type: "outbound",
            text: "Yes, see you on Sunday for dinner!",
            time: "Yesterday",
          },
        ],
      },
    ],
  },
  {
    id: "whatsapp-2",
    name: "Project Collaboration",
    initials: "PC",
    color: "#007AFF",
    partition: "persist:whatsapp-2",
    shortcut: "⌘2",
    userProfile: "Project Collaboration (Demo)",
    chats: [
      {
        id: "c4",
        title: "Release & QA Desk",
        subLabel: "Fictional demo conversation · Reconstructed UI",
        snippet: "v0.2.0 arm64 build verification passed",
        time: "10:30",
        unread: 0,
        avatarColor: "#007AFF",
        avatarText: "RQ",
        messages: [
          {
            id: "m3",
            type: "inbound",
            text: "Can we confirm session persistence after app restart on macOS Sequoia?",
            time: "10:28",
          },
          {
            id: "m4",
            type: "outbound",
            text: "Verified across three independent partitions. Cookies and IndexedDB stay isolated.",
            time: "10:30",
          },
        ],
      },
      {
        id: "c5",
        title: "Documentation Sync",
        subLabel: "Fictional demo conversation · Reconstructed UI",
        snippet: "Updated partition storage notes",
        time: "08:24",
        unread: 2,
        avatarColor: "#FF9500",
        avatarText: "DS",
        messages: [
          {
            id: "m3b",
            type: "inbound",
            text: "Did we clarify the boundary between Chromium session storage and WhatsApp Web E2EE?",
            time: "08:20",
          },
          {
            id: "m4b",
            type: "outbound",
            text: "Updated partition storage notes so the security boundary is stated plainly.",
            time: "08:24",
          },
        ],
      },
      {
        id: "c6",
        title: "Design Review",
        subLabel: "Fictional demo conversation · Reconstructed UI",
        snippet: "Sidebar collapse animation approved",
        time: "Yesterday",
        unread: 0,
        avatarColor: "#34C759",
        avatarText: "DR",
        messages: [
          {
            id: "m3c",
            type: "inbound",
            text: "Checked ⌘B compact sidebar toggle at 76px width.",
            time: "Yesterday",
          },
          {
            id: "m4c",
            type: "outbound",
            text: "Sidebar collapse animation approved.",
            time: "Yesterday",
          },
        ],
      },
    ],
  },
  {
    id: "whatsapp-3",
    name: "Community Channel",
    initials: "CC",
    color: "#5856D6",
    partition: "persist:whatsapp-3",
    shortcut: "⌘3",
    userProfile: "Community Channel (Demo)",
    chats: [
      {
        id: "c7",
        title: "Open Source Contributors",
        subLabel: "Fictional demo conversation · Reconstructed UI",
        snippet: "PR #14: arm64 packaging workflow updated",
        time: "11:05",
        unread: 0,
        avatarColor: "#5856D6",
        avatarText: "OS",
        messages: [
          {
            id: "m5",
            type: "inbound",
            text: "New macOS Apple Silicon standalone build artifact is ready for validation.",
            time: "11:02",
          },
          {
            id: "m6",
            type: "outbound",
            text: "Running standalone test profile check now. Partition isolation confirmed.",
            time: "11:05",
          },
        ],
      },
      {
        id: "c8",
        title: "Design Systems Forum",
        subLabel: "Fictional demo conversation · Reconstructed UI",
        snippet: "Feedback on dark mode contrast tokens",
        time: "09:40",
        unread: 4,
        avatarColor: "#FF2D55",
        avatarText: "DS",
        messages: [
          {
            id: "m5b",
            type: "inbound",
            text: "Sharing notes on native macOS sidebar contrast and keyboard focus rings.",
            time: "09:36",
          },
          {
            id: "m6b",
            type: "outbound",
            text: "Appreciated. Keeping the chrome restrained so the workspace stays readable.",
            time: "09:40",
          },
        ],
      },
      {
        id: "c9",
        title: "General Discussion",
        subLabel: "Fictional demo conversation · Reconstructed UI",
        snippet: "Welcome all new repository contributors!",
        time: "Yesterday",
        unread: 0,
        avatarColor: "#00C7BE",
        avatarText: "GD",
        messages: [
          {
            id: "m5c",
            type: "inbound",
            text: "Welcome all new repository contributors!",
            time: "Yesterday",
          },
          {
            id: "m6c",
            type: "outbound",
            text: "Glad to have everyone testing the local builds.",
            time: "Yesterday",
          },
        ],
      },
    ],
  },
];

/* ─────────────────────────────────────────────────────────────
   MODE 2 & MODE 3 TRUTHFUL CASE PREVIEW DATA
   ───────────────────────────────────────────────────────────── */

interface ExportFormatPreview {
  id: "markdown" | "json" | "txt" | "zip";
  label: string;
  ext: string;
  note: string;
  sample: string;
}

const EXPORT_FORMAT_PREVIEWS: ExportFormatPreview[] = [
  {
    id: "markdown",
    label: "Markdown",
    ext: ".md",
    note: "Clean readable transcript with turn headings and code blocks preserved from the active tab.",
    sample: `# Active Tab Conversation Export
- Source: Rendered browser DOM (local active tab)
- Scope: Best-effort visible turns only

## User
How should we structure the catalog validation checks before marketplace upload?

## Assistant
Use a two-stage check in the workbook:
1. Verify item and BOM code pairing against source records.
2. Flag missing channel attributes before generating copy.`,
  },
  {
    id: "json",
    label: "JSON",
    ext: ".json",
    note: "Structured turn array for local indexing or script processing without any external relay.",
    sample: `{
  "schema": "chat-saver/v1",
  "captureScope": "active-tab-rendered-dom",
  "bestEffort": true,
  "turns": [
    {
      "role": "user",
      "text": "How should we structure the catalog validation checks?"
    },
    {
      "role": "assistant",
      "text": "Verify item and BOM code pairing against source records..."
    }
  ]
}`,
  },
  {
    id: "txt",
    label: "Plain text",
    ext: ".txt",
    note: "Plain text output for quick note archiving or pasting into documentation.",
    sample: `[Chat Saver — Local Active-Tab Export]
Scope: Rendered DOM turns only (best-effort)

[USER]
How should we structure the catalog validation checks before marketplace upload?

[ASSISTANT]
1. Verify item and BOM code pairing against source records.
2. Flag missing channel attributes before generating copy.`,
  },
  {
    id: "zip",
    label: "ZIP archive",
    ext: ".zip",
    note: "Local archive bundling the conversation transcript alongside accessible detected media.",
    sample: `chat-export-bundle.zip
├── conversation.md
├── conversation.json
└── attachments/
    ├── manifest.json   (accessible media log)
    └── preview-01.png  (visible preview fallback)`,
  },
];

interface OpsChannelDetail {
  id: string;
  channel: string;
  role: string;
  handoffFocus: string;
  checkNote: string;
}

const OPS_CHANNELS: OpsChannelDetail[] = [
  {
    id: "shopify",
    channel: "Shopify",
    role: "Brand storefront",
    handoffFocus:
      "Reviewed storefront navigation, product detail pages, search, filtering, cart, and checkout flow.",
    checkNote:
      "Documented product attribute gaps and organized findings into a prioritized UX/CRO backlog.",
  },
  {
    id: "jubelio",
    channel: "Jubelio",
    role: "Omnichannel catalog hub",
    handoffFocus:
      "Mapped how product attributes move from internal source records into connected marketplace listings.",
    checkNote:
      "Identified where manual re-entry occurred and where source fields needed pre-upload checks.",
  },
  {
    id: "shopee",
    channel: "Shopee",
    role: "Marketplace channel",
    handoffFocus:
      "Checked listing attribute completeness and repeatable product description formatting.",
    checkNote:
      "Prepared descriptions in Excel using item/BOM matching and validation formulas prior to human review.",
  },
  {
    id: "blibli",
    channel: "Blibli",
    role: "Marketplace channel",
    handoffFocus:
      "Aligned channel-specific specification fields with structured source workbook columns.",
    checkNote:
      "Flagged missing source specifications early so listings were not uploaded with incomplete data.",
  },
  {
    id: "tiktok-shop",
    channel: "TikTok Shop",
    role: "Social commerce channel",
    handoffFocus:
      "Adapted validated product descriptions and sizing notes for mobile catalog browsing.",
    checkNote:
      "Scoped within sanitized internship documentation and a 12-month roadmap proposal (not a production rollout).",
  },
];

/* ─────────────────────────────────────────────────────────────
   VERIFIED PORTFOLIO, EXPERIENCE & CAPABILITY DATA
   ───────────────────────────────────────────────────────────── */

const selectedWorks = [
  {
    slug: "mgj-operations",
    kind: "Professional experience · Internship",
    title: "E-commerce operations",
    meta: "PT Multi Garmenjaya (Cardinal) · Jun–Aug 2026",
    summary:
      "Five-channel catalog handoff mapping across Shopify, Jubelio, Shopee, Blibli, and TikTok Shop, paired with an Excel BOM description workflow and storefront UX/CRO review.",
    boundary:
      "Sanitized internship account; 12-month digital operations roadmap delivered as a proposal, not a production rollout.",
    localHref: "/work/mgj-operations/",
    techHref: "https://articial.tech/work/mgj-operations",
    linkLabel: "Process note →",
  },
  {
    slug: "sora-living",
    kind: "Fictional concept · Prototype",
    title: "SORA Living",
    meta: "Four-surface commerce & inventory prototype",
    summary:
      "Storefront, studio site, inventory workspace, and inquiry flow designed for a fictional interiors brand.",
    boundary: "Browser-local simulation for a fictional business — no real client or live commerce integration.",
    localHref: "/work/sora-living/",
    techHref: "https://articial.tech/work/sora",
    linkLabel: "Case study note →",
  },
  {
    slug: "chat-saver",
    kind: "Personal utility · Browser extension",
    title: "Chat Saver",
    meta: "Chrome Extension MV3 · TypeScript",
    summary:
      "Local browser extension that exports the AI conversation currently rendered in an active tab into Markdown, JSON, plain text, or a ZIP archive.",
    boundary: "Reads rendered tab DOM locally only; best-effort personal utility.",
    localHref: "/work/chat-saver/",
    techHref: "https://github.com/articial/chat-saver",
    linkLabel: "Process note →",
  },
  {
    slug: "whatsapp-hub",
    kind: "Personal utility · Desktop app",
    title: "WhatsApp Hub",
    meta: "macOS Apple Silicon · Electron · v0.2.0",
    summary:
      "Multi-account WhatsApp Web desktop app built on isolated Chromium session partitions. Keeps personal, project, and community sessions separate without browser tab sprawl.",
    boundary: "Wraps official WhatsApp Web directly; local-first personal utility with no relay server.",
    localHref: "/design-lab/whatsapp-hub-showcase/",
    techHref: "https://github.com/articial/whatsapp-hub",
    linkLabel: "Interactive walkthrough →",
  },
] as const;

const experienceEntries = [
  {
    date: "Jun–Aug 2026",
    role: "E-commerce Operations Intern",
    org: "PT Multi Garmenjaya (Cardinal) · Marketing Online",
    bullets: [
      "I mapped how catalog records moved across Shopify, Jubelio, Shopee, Blibli, and TikTok Shop, and identified the source fields needed before listings could move forward.",
      "I built an Excel workflow for matching item and BOM codes, validating source attributes, and preparing product descriptions for review.",
      "I audited the storefront from navigation and search through checkout. I presented a prioritized backlog, a proof of concept, and a proposed 12-month operations roadmap to leadership.",
    ],
    links: [
      { label: "Read the catalog workflow →", href: "/work/mgj-operations/", internal: true },
      { label: "Full case on articial.tech ↗", href: "https://articial.tech/work/mgj-operations", internal: false },
    ],
  },
  {
    date: "Jun 2026",
    role: "Teaching Assistant · Operations Management",
    org: "Telkom University",
    bullets: [
      "I supported practical sessions across three classes, helping students troubleshoot POM-QM and Excel QM exercises and reviewing assignments.",
    ],
    links: [],
  },
  {
    date: "Oct 2025–Jan 2026",
    role: "Teaching Assistant · Quantitative Methods",
    org: "Telkom University",
    bullets: [
      "I reviewed quantitative-methods exercises and assignments and guided students through the steps in their solutions.",
    ],
    links: [],
  },
  {
    date: "Feb–Dec 2024",
    role: "Organizing Committee Chair · LKKD FEB",
    org: "Leadership program · BEM FEB Telkom University",
    bullets: [
      "I coordinated committee schedules and handoffs across divisions, and handled speaker and external liaison logistics, including coordination with Edelweiss Hospital.",
    ],
    links: [],
  },
  {
    date: "2024",
    role: "Chief Operating Officer · Ternaktif",
    org: "P2MW student venture",
    bullets: [
      "I helped develop the operating plan for turning food waste into livestock feed, then coordinated processing handoffs and managed the operating budget and program reporting.",
    ],
    links: [],
  },
  {
    date: "",
    role: "Staff · PPM",
    org: "BEM FEB Telkom University",
    bullets: [],
    links: [],
  },
] as const;

const competencyGroups = [
  {
    group: "Operations & Management",
    items: "Process mapping · SOP documentation · Workflow handoffs · Backlog prioritization · Stakeholder coordination",
  },
  {
    group: "E-commerce",
    items: "Shopify · Jubelio · Shopee · Blibli · TikTok Shop · Catalog governance · UX/CRO audits",
  },
  {
    group: "Analysis & Data",
    items: "Microsoft Excel (BOM matching, lookups, validation) · Google Sheets · POM-QM · SPSS · EViews · MySQL · RStudio",
  },
  {
    group: "Tools & Engineering",
    items: "Notion · Figma · TypeScript · React · Next.js · Vite · Electron · Chrome Extensions · Python · HTML/CSS",
  },
  {
    group: "Languages",
    items: "Indonesian (Native) · English (Working proficiency)",
  },
] as const;

export default function Home() {
  const [statementIndex, setStatementIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isCyclePaused, setIsCyclePaused] = useState(true);
  const statementTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // WhatsApp Hub interactive state
  const [activeAccountId, setActiveAccountId] = useState("whatsapp-1");
  const [activeChatIdByAccount, setActiveChatIdByAccount] = useState<Record<string, string>>({
    "whatsapp-1": "c1",
    "whatsapp-2": "c4",
    "whatsapp-3": "c7",
  });
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Mode 2 & Mode 3 interactive preview state
  const [selectedExportId, setSelectedExportId] = useState<ExportFormatPreview["id"]>("markdown");
  const [selectedChannelId, setSelectedChannelId] = useState<string>("shopify");

  // Rotation is opt-in and yields as soon as the visitor starts exploring.
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || isCyclePaused) return;
    const pause = () => setIsCyclePaused(true);
    const pauseForInteraction = (event: Event) => {
      if (event.target instanceof Element && event.target.closest(".hp-cycle-toggle")) return;
      pause();
    };
    const timer = setInterval(() => {
      setStatementIndex((index) => (index + 1) % STATEMENTS.length);
    }, 8000);
    window.addEventListener("pointerdown", pauseForInteraction, true);
    window.addEventListener("keydown", pauseForInteraction, true);
    window.addEventListener("focusin", pauseForInteraction, true);
    window.addEventListener("blur", pause);
    document.addEventListener("visibilitychange", pause);
    media.addEventListener("change", pause);
    return () => {
      clearInterval(timer);
      window.removeEventListener("pointerdown", pauseForInteraction, true);
      window.removeEventListener("keydown", pauseForInteraction, true);
      window.removeEventListener("focusin", pauseForInteraction, true);
      window.removeEventListener("blur", pause);
      document.removeEventListener("visibilitychange", pause);
      media.removeEventListener("change", pause);
    };
  }, [isCyclePaused]);

  useEffect(() => () => clearTimeout(statementTimerRef.current), []);

  // Keyboard shortcuts for WhatsApp Hub when active
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "TEXTAREA") {
        return;
      }
      if (STATEMENTS[statementIndex].id === "messaging") {
        if (e.key === "1") {
          setIsCyclePaused(true);
          setActiveAccountId("whatsapp-1");
        } else if (e.key === "2") {
          setIsCyclePaused(true);
          setActiveAccountId("whatsapp-2");
        } else if (e.key === "3") {
          setIsCyclePaused(true);
          setActiveAccountId("whatsapp-3");
        } else if (e.key.toLowerCase() === "b" && (e.metaKey || e.ctrlKey)) {
          e.preventDefault();
          setIsCyclePaused(true);
          setIsSidebarCollapsed((prev) => !prev);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [statementIndex]);

  const switchStatement = (newIndex: number, pause = true) => {
    if (pause) setIsCyclePaused(true);
    clearTimeout(statementTimerRef.current);
    if (newIndex === statementIndex) {
      setIsAnimating(false);
      return;
    }
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setStatementIndex(newIndex);
      setIsAnimating(false);
      return;
    }
    setIsAnimating(true);
    statementTimerRef.current = setTimeout(() => {
      setStatementIndex(newIndex);
      setIsAnimating(false);
    }, 150);
  };

  const activeStatement = STATEMENTS[statementIndex];
  const activeHubAccount =
    DEMO_ACCOUNTS.find((a) => a.id === activeAccountId) || DEMO_ACCOUNTS[0];
  const activeChatId =
    activeChatIdByAccount[activeHubAccount.id] || activeHubAccount.chats[0].id;
  const activeChat =
    activeHubAccount.chats.find((c) => c.id === activeChatId) ||
    activeHubAccount.chats[0];
  const activeExportFormat =
    EXPORT_FORMAT_PREVIEWS.find((f) => f.id === selectedExportId) ||
    EXPORT_FORMAT_PREVIEWS[0];
  const activeOpsChannel =
    OPS_CHANNELS.find((c) => c.id === selectedChannelId) || OPS_CHANNELS[0];

  const gooeyItems = STATEMENTS.map((stmt) => ({
    label: stmt.label,
    id: `mode-tab-${stmt.id}`,
    ariaControls: "flagship-centerpiece",
  }));

  return (
    <div className="hp-root">
      <a className="hp-skip-link" href="#main">
        Skip to content
      </a>

      <div className="hp-shell">
        <header className="hp-header" id="top">
          <Link href="/" className="hp-wordmark" aria-label="Articial, Akbar Alfa Rizqy home">
            <span className="hp-seal" aria-hidden="true">AA /</span>
            <span className="hp-wordmark-title">articial.me</span>
          </Link>
          <nav className="hp-nav-links" aria-label="Main Navigation">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <a
              href="/cv.pdf"
              download="Akbar-Alfa-Rizqy-CV.pdf"
              className="hp-cv-btn"
            >
              CV
            </a>
          </nav>
        </header>

        <main id="main">
          <section className="hp-intro" id="about" aria-labelledby="intro-title">
            <h1 id="intro-title">Akbar Alfa Rizqy</h1>
            <p className="hp-intro-position">Business operations, e-commerce &amp; digital systems.</p>
            <p className="hp-intro-location">Bandung, Indonesia.</p>
            <p className="hp-intro-summary">
              I&apos;m Abay, a management undergraduate at Telkom University focused on operations and project execution.
              My work spans e-commerce catalog workflows, university teaching, and practical software tools.
              I study how everyday processes work, then build ways to make them clearer.
            </p>
          </section>

          <section className="hp-featured" id="work" aria-labelledby="featured-title">
            <div className="hp-featured-heading">
              <h2 id="featured-title" className="hp-section-title">Featured work</h2>
              <ScrollProgress inline sections={PAGE_SECTIONS} offset={150} />
            </div>

            {/* Paired Headline & Real Rare UI GooeyNav Project Selector */}
            <div className="hp-headline-block">
              <div className="hp-headline-kicker-stack">
                {STATEMENTS.map((stmt, idx) => {
                  const isCurrent = idx === statementIndex;
                  return (
                    <p
                      key={stmt.id}
                      className={`hp-headline-kicker ${isCurrent ? "" : "is-sizer"}`}
                      aria-hidden={!isCurrent ? "true" : undefined}
                    >
                      {stmt.contextLabel}
                    </p>
                  );
                })}
              </div>

              <div className="hp-headline-frame">
                {STATEMENTS.map((stmt, idx) => {
                  const isCurrent = idx === statementIndex;
                  return (
                    <div
                      key={stmt.id}
                      className={`hp-headline ${isCurrent ? "" : "is-sizer"} ${
                        isCurrent && isAnimating ? "is-animating" : ""
                      }`}
                      aria-hidden={!isCurrent ? "true" : undefined}
                    >
                      <span className="hp-problem-text">
                        I study how <span className="hp-problem-highlight">{stmt.problem}</span> {stmt.verb}.
                      </span>
                      <span className="hp-solution-text">
                        Then I build <em>{stmt.solution}</em>
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="hp-mode-selector">
                <GooeyNav
                  items={gooeyItems}
                  value={statementIndex}
                  onChange={(idx) => switchStatement(idx, true)}
                  size="sm"
                  activeColor="#111111"
                  inactiveColor="#F7F7F7"
                  activeLabelColor="#FFFFFF"
                  separation={12}
                  radius={10}
                  aria-label="Featured project perspectives"
                />
              </div>

              <button
                type="button"
                className="hp-cycle-toggle"
                aria-pressed={!isCyclePaused}
                onClick={() => setIsCyclePaused((paused) => !paused)}
              >
                {isCyclePaused ? "Start project rotation" : "Pause project rotation"}
              </button>
            </div>

            {/* Featured Work Stage */}
            <div
              className="hp-stage-wrap"
              id="flagship-centerpiece"
              role="tabpanel"
              aria-labelledby={`mode-tab-${activeStatement.id}`}
            >
              {activeStatement.id === "messaging" ? (
                /* Mode 1: Authentic Dark WhatsApp Hub Electron Showcase on White Page */
                <div>
                  <div className="hp-app-frame">
                    <div className="hp-window-body">
                      <aside
                        className={`hp-sidebar ${
                          isSidebarCollapsed ? "is-collapsed" : "is-expanded"
                        }`}
                        aria-label="WhatsApp Hub Sidebar"
                      >
                        <div className="hp-sidebar-header">
                          <div className="hp-traffic-zone" aria-hidden="true">
                            <span className="hp-traffic-dot close" />
                            <span className="hp-traffic-dot min" />
                            <span className="hp-traffic-dot max" />
                          </div>

                          {!isSidebarCollapsed && (
                            <span className="hp-app-identity">WhatsApp Hub</span>
                          )}

                          <button
                            type="button"
                            className="hp-sidebar-toggle-btn"
                            onClick={() => {
                              setIsCyclePaused(true);
                              setIsSidebarCollapsed((prev) => !prev);
                            }}
                            title={
                              isSidebarCollapsed
                                ? "Expand Sidebar (⌘B)"
                                : "Collapse Sidebar (⌘B)"
                            }
                            aria-label={
                              isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"
                            }
                          >
                            <svg
                              width="15"
                              height="15"
                              viewBox="0 0 16 16"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                            >
                              <rect
                                x="1.5"
                                y="2.5"
                                width="13"
                                height="11"
                                rx="2"
                                stroke="currentColor"
                                strokeWidth="1.3"
                              />
                              <line
                                x1="5.5"
                                y1="2.5"
                                x2="5.5"
                                y2="13.5"
                                stroke="currentColor"
                                strokeWidth="1.3"
                              />
                              <path
                                d={
                                  isSidebarCollapsed
                                    ? "M8.5 6L10.5 8L8.5 10"
                                    : "M10.5 6L8.5 8L10.5 10"
                                }
                                stroke="currentColor"
                                strokeWidth="1.3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </button>
                        </div>

                        <div
                          className="hp-accounts-list"
                          role="tablist"
                          aria-label="Configured WhatsApp Accounts"
                        >
                          {DEMO_ACCOUNTS.map((acc) => {
                            const isActive = acc.id === activeAccountId;
                            return (
                              <button
                                key={acc.id}
                                type="button"
                                role="tab"
                                id={`tab-${acc.id}`}
                                aria-label={`Switch to ${acc.name}`}
                                aria-selected={isActive}
                                className={`hp-account-item ${
                                  isActive ? "is-active" : ""
                                }`}
                                onClick={() => {
                                  setIsCyclePaused(true);
                                  setActiveAccountId(acc.id);
                                }}
                              >
                                {isActive && <span className="hp-active-pill" />}
                                <div
                                  className="hp-account-avatar"
                                  style={{ backgroundColor: acc.color }}
                                >
                                  {acc.initials}
                                  <span className="hp-status-dot ready" />
                                </div>
                                {!isSidebarCollapsed && (
                                  <>
                                    <div className="hp-account-meta">
                                      <span className="hp-account-name">
                                        {acc.name}
                                      </span>
                                      <span className="hp-account-sub">
                                        Simulated session
                                      </span>
                                    </div>
                                    <span className="hp-shortcut-hint">
                                      {acc.shortcut}
                                    </span>
                                  </>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        <div className="hp-sidebar-footer">
                          <button
                            type="button"
                            className="hp-footer-btn"
                            disabled
                            title="Add Account is available in the desktop app; this is a demo"
                          >
                            <span className="hp-footer-icon">＋</span>
                            {!isSidebarCollapsed && <span>Add Account</span>}
                          </button>
                          <button
                            type="button"
                            className="hp-footer-btn"
                            disabled
                            title="Reload View is available in the desktop app; this is a demo"
                          >
                            <span className="hp-footer-icon">↻</span>
                            {!isSidebarCollapsed && <span>Reload View</span>}
                          </button>
                          <button
                            type="button"
                            className="hp-footer-btn"
                            disabled
                            title="Settings are available in the desktop app; this is a demo"
                          >
                            <span className="hp-footer-icon">⚙</span>
                            {!isSidebarCollapsed && <span>Settings</span>}
                          </button>
                        </div>
                      </aside>

                      {/* Dual-Pane WhatsApp Web Workspace */}
                      <div className="hp-workspace-area">
                        <div className="hp-workspace-topbar">
                          <div className="hp-url-pill">
                            <span className="hp-lock-icon">🔒</span>
                            <span>https://web.whatsapp.com/ &middot; Reconstructed UI Demo</span>
                          </div>
                          <div className="hp-partition-chip">
                            <span className="hp-partition-dot" />
                            <span>{activeHubAccount.partition}</span>
                          </div>
                        </div>

                        <div className="hp-wa-viewport">
                          {/* Left Clickable Chat List */}
                          <div className="hp-wa-chats-pane">
                            <div className="hp-chats-header">
                              <div className="hp-user-profile">
                                <div
                                  className="hp-user-avatar"
                                  style={{ backgroundColor: activeHubAccount.color }}
                                >
                                  {activeHubAccount.initials}
                                </div>
                                <div className="hp-user-label-group">
                                  <span className="hp-user-name">
                                    {activeHubAccount.userProfile}
                                  </span>
                                  <span className="hp-user-status">Simulated demo</span>
                                </div>
                              </div>
                              <div className="hp-wa-header-icons" aria-hidden="true">
                                <span>💬</span>
                                <span>⋮</span>
                              </div>
                            </div>

                            <div className="hp-chats-search-bar">
                              <div className="hp-search-input-mock">
                                <span>🔍</span>
                                <span>Search or start new chat</span>
                              </div>
                            </div>

                            <div className="hp-chats-filter-row">
                              <span className="hp-filter-pill is-active">All</span>
                              <span className="hp-filter-pill">Unread</span>
                              <span className="hp-filter-pill">Groups</span>
                            </div>

                            <div className="hp-chat-items-list" role="list" aria-label="Demo conversations">
                              {activeHubAccount.chats.map((chat) => {
                                const isSelected = chat.id === activeChat.id;
                                return (
                                  <button
                                    key={chat.id}
                                    type="button"
                                    onClick={() => {
                                      setIsCyclePaused(true);
                                      setActiveChatIdByAccount((prev) => ({
                                        ...prev,
                                        [activeHubAccount.id]: chat.id,
                                      }));
                                    }}
                                    className={`hp-chat-row ${
                                      isSelected ? "is-selected" : ""
                                    }`}
                                  >
                                    <div
                                      className="hp-chat-avatar"
                                      style={{ backgroundColor: chat.avatarColor }}
                                    >
                                      {chat.avatarText}
                                    </div>
                                    <div className="hp-chat-content">
                                      <div className="hp-chat-row-top">
                                        <span className="hp-chat-title">
                                          {chat.title}
                                        </span>
                                        <span className="hp-chat-time">
                                          {chat.time}
                                        </span>
                                      </div>
                                      <div className="hp-chat-row-bottom">
                                        <span className="hp-chat-snippet">
                                          {chat.snippet}
                                        </span>
                                        {chat.unread > 0 && (
                                          <span className="hp-unread-badge">
                                            {chat.unread}
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Right Active Conversation */}
                          <div className="hp-wa-conversation-pane">
                            <div className="hp-conv-header">
                              <div className="hp-conv-contact-info">
                                <div
                                  className="hp-conv-avatar"
                                  style={{
                                    backgroundColor: activeChat.avatarColor,
                                  }}
                                >
                                  {activeChat.avatarText}
                                </div>
                                <div className="hp-conv-title-group">
                                  <span className="hp-conv-name">
                                    {activeChat.title}
                                  </span>
                                  <span className="hp-conv-sub">
                                    {activeChat.subLabel}
                                  </span>
                                </div>
                              </div>
                              <div className="hp-conv-header-actions" aria-hidden="true">
                                <span>🔍</span>
                                <span>📎</span>
                                <span>⋮</span>
                              </div>
                            </div>

                            <div className="hp-conv-messages">
                              <div className="hp-encryption-banner">
                                <span>🔒</span>
                                <span>
                                  Simulated demo conversation. Official WhatsApp Web handles end-to-end encryption; WhatsApp Hub only separates local Chromium storage partitions.
                                </span>
                              </div>

                              {activeChat.messages.map((msg) => (
                                <div key={msg.id} className={`hp-msg-row ${msg.type}`}>
                                  <div className="hp-bubble">
                                    <span>{msg.text}</span>
                                    <div className="hp-bubble-meta">
                                      <span>{msg.time}</span>
                                      {msg.type === "outbound" && (
                                        <span className="hp-blue-ticks">✓✓</span>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>

                            <div className="hp-conv-composer">
                              <span className="hp-composer-icon">😊</span>
                              <span className="hp-composer-icon">📎</span>
                              <div className="hp-composer-input-fake">
                                <span>Type a message</span>
                              </div>
                              <span className="hp-composer-icon">🎤</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="hp-stage-caption">
                    <p>
                      <strong>WhatsApp Hub</strong> · {selectedWorks[3].meta}. {selectedWorks[3].summary}{" "}
                      {selectedWorks[3].boundary} Interactive WebContentsView preview with fictional chats; current partition: <code>{activeHubAccount.partition}</code>.
                    </p>
                    <div className="hp-stage-caption-links">
                      <Link href="/design-lab/whatsapp-hub-showcase/" className="hp-text-link">
                        Interactive walkthrough &rarr;
                      </Link>
                      <a
                        href="https://github.com/articial/whatsapp-hub"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hp-text-link muted"
                      >
                        GitHub repository ↗
                      </a>
                    </div>
                  </div>
                </div>
              ) : activeStatement.id === "browser-tools" ? (
                /* Mode 2: Truthful Light Editorial Case Sheet for Chat Saver */
                <div className="hp-case-sheet">
                  <div className="hp-case-sheet-main">
                    <span className="hp-case-eyebrow">Browser extension · Chrome Manifest V3</span>
                    <p className="hp-case-title">Chat Saver</p>
                    <p className="hp-case-summary">
                      A local-first Chrome extension that exports the AI conversation currently visible in an active browser tab into Markdown, JSON, plain text, or a ZIP archive.
                    </p>

                    <dl className="hp-case-dl">
                      <div className="hp-case-dl-row">
                        <dt>How it works</dt>
                        <dd>
                          Reads the rendered DOM in the active tab on request using provider selectors and turn heuristics.
                        </dd>
                      </div>
                      <div className="hp-case-dl-row">
                        <dt>Output formats</dt>
                        <dd>
                          Packages visible turns and accessible detected attachments into Markdown, JSON, plain text, or a local ZIP bundle.
                        </dd>
                      </div>
                      <div className="hp-case-dl-row">
                        <dt>Scope boundary</dt>
                        <dd>
                          Best-effort local extraction without a backend server; does not fetch unrendered history or private account data.
                        </dd>
                      </div>
                    </dl>

                    <div className="hp-case-actions">
                      <Link href="/work/chat-saver/" className="hp-text-link">
                        Read process note &rarr;
                      </Link>
                      <a
                        href="https://github.com/articial/chat-saver"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hp-text-link muted"
                      >
                        GitHub repository ↗
                      </a>
                    </div>
                  </div>

                  <div className="hp-case-sheet-preview">
                    <div className="hp-preview-header">
                      <span className="hp-preview-title">Export format preview</span>
                      <div className="hp-preview-tabs" role="tablist" aria-label="Export output formats">
                        {EXPORT_FORMAT_PREVIEWS.map((fmt) => (
                          <button
                            key={fmt.id}
                            type="button"
                            role="tab"
                            aria-selected={selectedExportId === fmt.id}
                            className={`hp-preview-tab ${selectedExportId === fmt.id ? "is-active" : ""}`}
                            onClick={() => {
                              setIsCyclePaused(true);
                              setSelectedExportId(fmt.id);
                            }}
                          >
                            {fmt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <p className="hp-preview-note">{activeExportFormat.note}</p>
                    <pre className="hp-preview-code" aria-live="polite">
                      <code>{activeExportFormat.sample}</code>
                    </pre>
                  </div>
                </div>
              ) : (
                /* Mode 3: Truthful Light Editorial Workflow Summary for E-commerce Operations */
                <div className="hp-case-sheet">
                  <div className="hp-case-sheet-main">
                    <span className="hp-case-eyebrow">E-commerce operations · PT Multi Garmenjaya · Jun–Aug 2026</span>
                    <p className="hp-case-title">Catalog handoff mapping &amp; Excel description workflow</p>
                    <p className="hp-case-summary">
                      During my internship in Bandung, I mapped product data handoffs across five storefront channels, built a structured Excel description-preparation workbook, and audited storefront UX/CRO paths.
                    </p>

                    <dl className="hp-case-dl">
                      <div className="hp-case-dl-row">
                        <dt>Channel mapping</dt>
                        <dd>
                          Documented how product attributes travel across Shopify, Jubelio, Shopee, Blibli, and TikTok Shop, and where missing source fields caused friction.
                        </dd>
                      </div>
                      <div className="hp-case-dl-row">
                        <dt>Excel workflow</dt>
                        <dd>
                          Paired item and BOM codes with structured prompt templates and validation formulas so product copy could be reviewed consistently before upload.
                        </dd>
                      </div>
                      <div className="hp-case-dl-row">
                        <dt>Scope boundary</dt>
                        <dd>
                          Sanitized internship summary. The proof of concept and 12-month digital operations roadmap were delivered as recommendations, not a production rollout.
                        </dd>
                      </div>
                    </dl>

                    <div className="hp-case-actions">
                      <Link href="/work/mgj-operations/" className="hp-text-link">
                        Read case study &rarr;
                      </Link>
                      <a
                        href="https://articial.tech/work/mgj-operations"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hp-text-link muted"
                      >
                        Full writeup on articial.tech ↗
                      </a>
                    </div>
                  </div>

                  <div className="hp-case-sheet-preview">
                    <div className="hp-preview-header">
                      <span className="hp-preview-title">Five-channel handoff summary</span>
                      <div className="hp-preview-tabs" role="tablist" aria-label="Mapped storefront channels">
                        {OPS_CHANNELS.map((ch) => (
                          <button
                            key={ch.id}
                            type="button"
                            role="tab"
                            aria-selected={selectedChannelId === ch.id}
                            className={`hp-preview-tab ${selectedChannelId === ch.id ? "is-active" : ""}`}
                            onClick={() => {
                              setIsCyclePaused(true);
                              setSelectedChannelId(ch.id);
                            }}
                          >
                            {ch.channel}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="hp-channel-card" aria-live="polite">
                      <div className="hp-channel-head">
                        <span className="hp-channel-name">{activeOpsChannel.channel}</span>
                        <span className="hp-channel-role">{activeOpsChannel.role}</span>
                      </div>
                      <dl className="hp-channel-dl">
                        <div>
                          <dt>Handoff focus</dt>
                          <dd>{activeOpsChannel.handoffFocus}</dd>
                        </div>
                        <div>
                          <dt>Validation &amp; review</dt>
                          <dd>{activeOpsChannel.checkNote}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Section: Selected Work (#work) */}
          <section className="hp-section" id="projects" aria-labelledby="work-title">
            <div className="hp-section-head-split">
              <h2 id="work-title" className="hp-section-title">
                Selected projects
              </h2>
              <div className="hp-section-head-note">
                <p className="hp-section-lead">
                  Software builds, browser utilities, and e-commerce operations case studies. Extended writeups on{" "}
                  <a href="https://articial.tech" className="hp-text-link">articial.tech</a> and web tools at{" "}
                  <a href="https://articial.app" className="hp-text-link">articial.app</a>.
                </p>
                <a href="https://articial.tech" className="hp-text-link hp-archive-action">
                  Open articial.tech ↗
                </a>
              </div>
            </div>

            {/* Secondary Projects Index List (02–04) */}
            <div className="hp-work-list">
              {selectedWorks.slice(1).map((item, i) => (
                <article className="hp-work-row" key={item.slug}>
                  <div className="hp-work-row-id">
                    <span className="hp-work-index">0{i + 1}</span>
                    <div>
                      <h3 className="hp-work-title">{item.title}</h3>
                      <p className="hp-work-org">{item.meta}</p>
                    </div>
                  </div>
                  <p className="hp-work-summary">
                    {item.summary}{" "}
                    <span className="hp-work-note">{item.boundary}</span>
                  </p>
                  <div className="hp-work-links is-right">
                    {item.localHref && (
                      <Link href={item.localHref} className="hp-text-link">
                        {item.linkLabel}
                      </Link>
                    )}
                    <a
                      href={item.techHref}
                      target={item.techHref.startsWith("http") ? "_blank" : undefined}
                      rel={item.techHref.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="hp-text-link muted"
                    >
                      {item.techHref.includes("github.com") ? "GitHub ↗" : "Case study ↗"}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Section: Professional Experience (#experience) */}
          <section className="hp-section" id="experience" aria-labelledby="experience-title">
            <div className="hp-editorial-split">
              <div className="hp-split-aside">
                <h2 id="experience-title" className="hp-section-title">
                  Experience
                </h2>
                <p className="hp-section-lead">
                  My work spans catalog operations, practical teaching, and coordinating teams in student programs and ventures.
                </p>
              </div>

              <div className="hp-chronology">
                {experienceEntries.map((entry) => (
                  <article className="hp-chrono-item" key={`${entry.role}-${entry.org}`}>
                    <div className="hp-chrono-head">
                      <div>
                        <h3 className="hp-chrono-role">{entry.role}</h3>
                        <p className="hp-chrono-org">{entry.org}</p>
                      </div>
                      {entry.date && <span className="hp-chrono-date">{entry.date}</span>}
                    </div>
                    {entry.bullets.length > 0 && (
                      <ul className="hp-cv-bullets">
                        {entry.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                    {entry.links.length > 0 && (
                      <div className="hp-chrono-links">
                        {entry.links.map((link) =>
                          link.internal ? (
                            <Link href={link.href} key={link.href} className="hp-text-link">
                              {link.label}
                            </Link>
                          ) : (
                            <a href={link.href} key={link.href} className="hp-text-link muted">
                              {link.label}
                            </a>
                          )
                        )}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Section: Capabilities (#capabilities) */}
          <section className="hp-section" id="capabilities" aria-labelledby="capabilities-title">
            <div className="hp-editorial-split">
              <div className="hp-split-aside">
                <h2 id="capabilities-title" className="hp-section-title">
                  Capabilities
                </h2>
                <p className="hp-section-lead">
                  Grounded in operations coursework, e-commerce catalog work, and local software builds.
                </p>
              </div>

              <div className="hp-spec-list" aria-label="Tools and competencies">
                <dl className="hp-matrix-dl">
                  {competencyGroups.map((entry) => (
                    <div className="hp-matrix-row" key={entry.group}>
                      <dt>{entry.group}</dt>
                      <dd>{entry.items}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>

          {/* Section: Education & Credentials (#education) */}
          <section className="hp-section" id="education" aria-labelledby="learning-title">
            <div className="hp-editorial-split">
              <div className="hp-split-aside">
                <h2 id="learning-title" className="hp-section-title">
                  Education &amp; credentials
                </h2>
              </div>

              <div className="hp-edu-columns">
                <article className="hp-edu-item">
                  <span className="hp-edu-date">2023 &ndash; Expected 2027</span>
                  <h3>Telkom University</h3>
                  <p className="hp-edu-org">
                    Bachelor of Management in Telecommunications and Informatics Business Management
                  </p>
                  <p className="hp-edu-desc">
                    Operations Management concentration (GPA 3.53/4.00, 123 credits completed; Telkom University EPrT 543, valid until Nov 2028), with coursework in business data analytics, e-commerce, project management, supply chain management, and econometrics. My undergraduate research examines factors associated with satisfaction and intention to reuse MRT Jakarta.
                  </p>
                </article>

                <article className="hp-edu-item">
                  <span className="hp-edu-date">Issued 6 Jul 2026 &middot; Valid Jul 2029</span>
                  <h3>Human Resources Staff (Staf SDM)</h3>
                  <p className="hp-edu-org">
                    BNSP competency certification · Issued by LSP MSDM Unggul Indonesia
                  </p>
                  <p className="hp-edu-desc">
                    Four competency units cover job description development, wage administration, social security administration, and the administration of HR policy implementation.
                  </p>
                </article>
              </div>
            </div>
          </section>

          {/* Section: Contact & CV (#contact) */}
          <section className="hp-contact-section" id="contact" aria-labelledby="contact-title">
            <div className="hp-contact-open">
              <div className="hp-contact-intro">
                <h2 id="contact-title" className="hp-contact-title">
                  Contact
                </h2>
                <p className="hp-contact-lead">
                  Based in Bandung, Indonesia. Open to business operations roles, e-commerce systems, project coordination, and practical software builds.
                </p>
              </div>

              <div className="hp-contact-channels">
                <a className="hp-contact-email" href="mailto:akbar.alfa123@gmail.com">
                  akbar.alfa123@gmail.com
                </a>
                <div className="hp-contact-links">
                  <a href="/cv.pdf" download="Akbar-Alfa-Rizqy-CV.pdf">
                    Download CV (PDF)
                  </a>
                  <a href="https://linkedin.com/in/akbaralfa" target="_blank" rel="noopener noreferrer">
                    LinkedIn ↗
                  </a>
                  <a href="https://github.com/Articial" target="_blank" rel="noopener noreferrer">
                    GitHub ↗
                  </a>
                  <a href="https://articial.tech" target="_blank" rel="noopener noreferrer">
                    articial.tech ↗
                  </a>
                  <a href="https://articial.app" target="_blank" rel="noopener noreferrer">
                    articial.app ↗
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Site Footer with Rare UI Attribution */}
        <footer className="hp-footer" role="contentinfo">
          <div className="hp-footer-copy">
            <span>&copy; 2026 Akbar Alfa Rizqy &middot; Bandung, Indonesia</span>
            <span className="hp-footer-credit">
              UI components by{" "}
              <a href="https://rareui.com" target="_blank" rel="noopener noreferrer">
                Rare UI
              </a>
            </span>
          </div>
          <div className="hp-footer-links">
            <a href="https://articial.tech">articial.tech</a>
            <a href="https://articial.app">articial.app</a>
            <a href="#top">Top &uarr;</a>
          </div>
        </footer>
      </div>

    </div>
  );
}

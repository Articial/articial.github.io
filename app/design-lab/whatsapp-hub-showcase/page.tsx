"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import "./whatsapp-hub-showcase.css";

interface ChatItem {
  id: string;
  title: string;
  snippet: string;
  time: string;
  unread: number;
  avatarColor: string;
  avatarText: string;
}

interface MessageItem {
  id: string;
  type: "inbound" | "outbound";
  text: string;
  time: string;
}

interface ShowcaseAccount {
  id: string;
  name: string;
  initials: string;
  color: string;
  partition: string;
  shortcut: string;
  userProfile: string;
  activeChatTitle: string;
  activeChatSub: string;
  activeChatAvatar: string;
  storageMb: number;
  chats: ChatItem[];
  messages: MessageItem[];
}

const SHOWCASE_ACCOUNTS: ShowcaseAccount[] = [
  {
    id: "whatsapp-1",
    name: "Personal Workspace",
    initials: "PW",
    color: "#25D366",
    partition: "persist:whatsapp-1",
    shortcut: "⌘1",
    userProfile: "Akbar Alfa Rizqy",
    activeChatTitle: "Saved Notes & Itinerary",
    activeChatSub: "Simulated session · 1 participant",
    activeChatAvatar: "#128C7E",
    storageMb: 312,
    chats: [
      {
        id: "c1",
        title: "Saved Notes & Itinerary",
        snippet: "Weekend logistics confirmed",
        time: "11:42",
        unread: 0,
        avatarColor: "#128C7E",
        avatarText: "SN",
      },
      {
        id: "c2",
        title: "Home Network Support",
        snippet: "Router firmware updated successfully",
        time: "09:15",
        unread: 1,
        avatarColor: "#007AFF",
        avatarText: "HN",
      },
      {
        id: "c3",
        title: "Family Circle",
        snippet: "See you on Sunday for dinner!",
        time: "Yesterday",
        unread: 0,
        avatarColor: "#AF52DE",
        avatarText: "FC",
      },
    ],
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
    id: "whatsapp-2",
    name: "Project Collaboration",
    initials: "PC",
    color: "#007AFF",
    partition: "persist:whatsapp-2",
    shortcut: "⌘2",
    userProfile: "Operations Desk",
    activeChatTitle: "MGJ Catalog Operations",
    activeChatSub: "Simulated session · 4 participants",
    activeChatAvatar: "#007AFF",
    storageMb: 194,
    chats: [
      {
        id: "c4",
        title: "MGJ Catalog Operations",
        snippet: "BOM export validation passed for SKU batch",
        time: "10:30",
        unread: 0,
        avatarColor: "#007AFF",
        avatarText: "CO",
      },
      {
        id: "c5",
        title: "Warehouse Logistics Sync",
        snippet: "Inventory row discrepancy resolved",
        time: "08:24",
        unread: 2,
        avatarColor: "#FF9500",
        avatarText: "WL",
      },
      {
        id: "c6",
        title: "Architecture Review",
        snippet: "Desktop Electron build test complete",
        time: "Yesterday",
        unread: 0,
        avatarColor: "#34C759",
        avatarText: "AR",
      },
    ],
    messages: [
      {
        id: "m3",
        type: "inbound",
        text: "All 240 SKU entries synchronized with the Excel BOM automation pipeline.",
        time: "10:28",
      },
      {
        id: "m4",
        type: "outbound",
        text: "Audit complete. Zero discrepancies detected across multi-storefront catalogs.",
        time: "10:30",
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
    userProfile: "Community Lead",
    activeChatTitle: "Open Source Contributors",
    activeChatSub: "Simulated session · 18 participants",
    activeChatAvatar: "#5856D6",
    storageMb: 88,
    chats: [
      {
        id: "c7",
        title: "Open Source Contributors",
        snippet: "PR #14: arm64 packaging workflow updated",
        time: "11:05",
        unread: 0,
        avatarColor: "#5856D6",
        avatarText: "OS",
      },
      {
        id: "c8",
        title: "Design Systems Forum",
        snippet: "Feedback on dark mode contrast tokens",
        time: "09:40",
        unread: 4,
        avatarColor: "#FF2D55",
        avatarText: "DS",
      },
      {
        id: "c9",
        title: "General Discussion",
        snippet: "Welcome all new repository contributors!",
        time: "Yesterday",
        unread: 0,
        avatarColor: "#00C7BE",
        avatarText: "GD",
      },
    ],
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
];

export default function WhatsAppHubShowcasePage() {
  const [activeId, setActiveId] = useState("whatsapp-1");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isArchOpen, setIsArchOpen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const activeAccount =
    SHOWCASE_ACCOUNTS.find((a) => a.id === activeId) || SHOWCASE_ACCOUNTS[0];

  // Keyboard shortcut support (1, 2, 3 to switch accounts, ⌘B to toggle sidebar)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }

      if (e.key === "1") {
        setActiveId("whatsapp-1");
      } else if (e.key === "2") {
        setActiveId("whatsapp-2");
      } else if (e.key === "3") {
        setActiveId("whatsapp-3");
      } else if (e.key.toLowerCase() === "b" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsSidebarCollapsed((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const scrollToStage = () => {
    stageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="wh-root">
      <div className="wh-shell">
        {/* Navigation Bar */}
        <header className="wh-nav" role="banner">
          <div className="wh-nav-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/whatsapp-hub-icon.png"
              alt="WhatsApp Hub Icon"
              className="wh-nav-icon"
              width={32}
              height={32}
            />
            <span className="wh-nav-title">WhatsApp Hub</span>
            <span className="wh-nav-tag">macOS arm64</span>
          </div>

          <nav className="wh-nav-links" aria-label="Showcase Navigation">
            <Link href="/" className="wh-nav-link">
              Portfolio
            </Link>
            <Link href="/work/mgj-operations/" className="wh-nav-link">
              Catalog case study
            </Link>
          </nav>
        </header>

        {/* Hero Copywriting: Editorial Product Launch */}
        <section className="wh-hero" aria-label="Product Overview">
          <div className="wh-eyebrow">
            <span className="wh-eyebrow-dot" />
            <span>Personal Build / macOS</span>
          </div>

          <h1 className="wh-headline">
            Multiple accounts. <span className="italic">One workspace.</span>
          </h1>

          <p className="wh-subhead">
            A local-first Electron desktop client for managing independent
            WhatsApp Web sessions.
          </p>

          <div className="wh-actions">
            <button
              type="button"
              className="wh-btn-primary"
              onClick={scrollToStage}
            >
              Explore the interface &darr;
            </button>
          </div>
        </section>

        {/* The Visual Centerpiece: The Authentic macOS Application */}
        <section
          className="wh-stage-wrap"
          ref={stageRef}
          aria-label="Interactive Application Showcase"
        >
          <div className="wh-stage-pedestal" aria-hidden="true" />

          <div className="wh-app-frame">
            <div className="wh-window-body">
              {/* Authentic Electron Sidebar */}
              <aside
                className={`wh-sidebar ${
                  isSidebarCollapsed ? "is-collapsed" : "is-expanded"
                }`}
                aria-label="Application Sidebar"
              >
                {/* Header: Traffic Lights & Collapse Toggle */}
                <div className="wh-sidebar-header">
                  <div className="wh-traffic-zone" aria-hidden="true">
                    <span className="wh-traffic-dot close" />
                    <span className="wh-traffic-dot min" />
                    <span className="wh-traffic-dot max" />
                  </div>

                  {!isSidebarCollapsed && (
                    <span className="wh-app-identity">WhatsApp Hub</span>
                  )}

                  <button
                    type="button"
                    className="wh-sidebar-toggle-btn"
                    onClick={() => setIsSidebarCollapsed((prev) => !prev)}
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

                {/* Accounts List */}
                <div
                  className="wh-accounts-list"
                  role="tablist"
                  aria-label="Configured WhatsApp Accounts"
                >
                  {SHOWCASE_ACCOUNTS.map((acc) => {
                    const isActive = acc.id === activeId;
                    return (
                      <button
                        key={acc.id}
                        type="button"
                        role="tab"
                        id={`tab-${acc.id}`}
                        aria-selected={isActive}
                        aria-controls="workspace-contents"
                        className={`wh-account-item ${
                          isActive ? "is-active" : ""
                        }`}
                        onClick={() => setActiveId(acc.id)}
                      >
                        {isActive && <span className="wh-active-pill" />}
                        <div
                          className="wh-account-avatar"
                          style={{ backgroundColor: acc.color }}
                        >
                          {acc.initials}
                          <span className="wh-status-dot ready" />
                        </div>
                        {!isSidebarCollapsed && (
                          <>
                            <div className="wh-account-meta">
                              <span className="wh-account-name">
                                {acc.name}
                              </span>
                              <span className="wh-account-sub">
                                Isolated session
                              </span>
                            </div>
                            <span className="wh-shortcut-hint">
                              {acc.shortcut}
                            </span>
                          </>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Sidebar Footer */}
                <div className="wh-sidebar-footer">
                  <button
                    type="button"
                    className="wh-footer-btn"
                    title="Add Account (⌘N)"
                  >
                    <span className="wh-footer-icon">＋</span>
                    {!isSidebarCollapsed && <span>Add Account</span>}
                  </button>
                  <button
                    type="button"
                    className="wh-footer-btn"
                    title="Reload View (⌘R)"
                  >
                    <span className="wh-footer-icon">↻</span>
                    {!isSidebarCollapsed && <span>Reload View</span>}
                  </button>
                  <button
                    type="button"
                    className="wh-footer-btn"
                    title="Settings (⌘,)"
                  >
                    <span className="wh-footer-icon">⚙</span>
                    {!isSidebarCollapsed && <span>Settings</span>}
                  </button>
                </div>
              </aside>

              {/* WebContentsView Workspace: Dual-Pane Authentic WhatsApp Web Interface */}
              <main
                className="wh-workspace-area"
                id="workspace-contents"
                role="tabpanel"
                aria-labelledby={`tab-${activeAccount.id}`}
              >
                {/* Topbar: URL & Partition Tag */}
                <div className="wh-workspace-topbar">
                  <div className="wh-url-pill">
                    <span className="wh-lock-icon">🔒</span>
                    <span>https://web.whatsapp.com/</span>
                  </div>

                  <div className="wh-partition-chip">
                    <span className="wh-partition-dot" />
                    <span>{activeAccount.partition}</span>
                  </div>
                </div>

                {/* Dual-Pane Layout: Left Chat List + Right Active Conversation */}
                <div className="wh-wa-viewport">
                  {/* Pane 1: Session Chat Navigation */}
                  <div className="wh-wa-chats-pane">
                    <div className="wh-chats-header">
                      <div className="wh-user-profile">
                        <div
                          className="wh-user-avatar"
                          style={{ backgroundColor: activeAccount.color }}
                        >
                          {activeAccount.initials}
                        </div>
                        <div className="wh-user-label-group">
                          <span className="wh-user-name">
                            {activeAccount.userProfile}
                          </span>
                          <span className="wh-user-status">Online</span>
                        </div>
                      </div>

                      <div className="wh-wa-header-icons" aria-hidden="true">
                        <span>💬</span>
                        <span>⋮</span>
                      </div>
                    </div>

                    <div className="wh-chats-search-bar">
                      <div className="wh-search-input-mock">
                        <span>🔍</span>
                        <span>Search or start new chat</span>
                      </div>
                    </div>

                    <div className="wh-chats-filter-row">
                      <span className="wh-filter-pill is-active">All</span>
                      <span className="wh-filter-pill">Unread</span>
                      <span className="wh-filter-pill">Groups</span>
                    </div>

                    <div className="wh-chat-items-list" role="list">
                      {activeAccount.chats.map((chat, idx) => (
                        <div
                          key={chat.id}
                          className={`wh-chat-row ${
                            idx === 0 ? "is-selected" : ""
                          }`}
                        >
                          <div
                            className="wh-chat-avatar"
                            style={{ backgroundColor: chat.avatarColor }}
                          >
                            {chat.avatarText}
                          </div>
                          <div className="wh-chat-content">
                            <div className="wh-chat-row-top">
                              <span className="wh-chat-title">{chat.title}</span>
                              <span className="wh-chat-time">{chat.time}</span>
                            </div>
                            <div className="wh-chat-row-bottom">
                              <span className="wh-chat-snippet">
                                {chat.snippet}
                              </span>
                              {chat.unread > 0 && (
                                <span className="wh-unread-badge">
                                  {chat.unread}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pane 2: Active Conversation Canvas */}
                  <div className="wh-wa-conversation-pane">
                    <div className="wh-conv-header">
                      <div className="wh-conv-contact-info">
                        <div
                          className="wh-conv-avatar"
                          style={{
                            backgroundColor: activeAccount.activeChatAvatar,
                          }}
                        >
                          {activeAccount.chats[0]?.avatarText || "WA"}
                        </div>
                        <div className="wh-conv-title-group">
                          <span className="wh-conv-name">
                            {activeAccount.activeChatTitle}
                          </span>
                          <span className="wh-conv-sub">
                            {activeAccount.activeChatSub}
                          </span>
                        </div>
                      </div>

                      <div className="wh-conv-header-actions" aria-hidden="true">
                        <span>🔍</span>
                        <span>📎</span>
                        <span>⋮</span>
                      </div>
                    </div>

                    <div className="wh-conv-messages">
                      <div className="wh-encryption-banner">
                        <span>🔒</span>
                        <span>
                          Messages are end-to-end encrypted across independent
                          browser contexts.
                        </span>
                      </div>

                      {activeAccount.messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`wh-msg-row ${msg.type}`}
                        >
                          <div className="wh-bubble">
                            <span>{msg.text}</span>
                            <div className="wh-bubble-meta">
                              <span>{msg.time}</span>
                              {msg.type === "outbound" && (
                                <span className="wh-blue-ticks">✓✓</span>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="wh-conv-composer">
                      <span className="wh-composer-icon">😊</span>
                      <span className="wh-composer-icon">📎</span>
                      <div className="wh-composer-input-fake">
                        <span>Type a message</span>
                      </div>
                      <span className="wh-composer-icon">🎤</span>
                    </div>
                  </div>
                </div>
              </main>
            </div>

            {/* Window Footer Status Bar */}
            <footer className="wh-window-footer">
              <div className="wh-footer-left">
                <span className="wh-engine-tag">
                  Engineered with <strong>Electron</strong>,{" "}
                  <strong>WebContentsView</strong>, and{" "}
                  <strong>macOS AppKit</strong>
                </span>
              </div>
              <div className="wh-footer-kbd-hint">
                Switch account: <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> &middot; Toggle sidebar: <kbd>⌘B</kbd>
              </div>
            </footer>
          </div>

          {/* Discreet Expandable Architecture Drawer */}
          <div className="wh-arch-toggle-wrap">
            <button
              type="button"
              className="wh-arch-toggle-btn"
              onClick={() => setIsArchOpen((prev) => !prev)}
              aria-expanded={isArchOpen}
            >
              <span>{isArchOpen ? "Hide" : "Show"} Architecture &amp; Partition Details</span>
              <span>{isArchOpen ? "↑" : "↓"}</span>
            </button>

            {isArchOpen && (
              <div className="wh-arch-drawer" aria-label="Architecture Details">
                <div className="wh-arch-stat">
                  <span className="wh-arch-label">Session ID</span>
                  <span className="wh-arch-val">{activeAccount.partition}</span>
                </div>
                <div className="wh-arch-stat">
                  <span className="wh-arch-label">Storage Partition</span>
                  <span className="wh-arch-val">
                    Partitions/{activeAccount.id}/ (~{activeAccount.storageMb} MB)
                  </span>
                </div>
                <div className="wh-arch-stat">
                  <span className="wh-arch-label">Runtime Engine</span>
                  <span className="wh-arch-val">Electron 44 (Chromium 152)</span>
                </div>
                <div className="wh-arch-stat">
                  <span className="wh-arch-label">Process Model</span>
                  <span className="wh-arch-val">Isolated WebContentsView Child</span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Short Product Narrative & Case Study Link (Replaces Template Cards) */}
        <section className="wh-narrative-section" aria-label="Product Narrative">
          <div className="wh-narrative-block">
            <span className="wh-narrative-eyebrow">The Origin</span>
            <p className="wh-narrative-quote">
              &ldquo;Running multiple WhatsApp accounts typically requires juggling
              browser profiles, incognito windows, or secondary phones.{" "}
              <strong>WhatsApp Hub consolidates them into one desktop workspace</strong>{" "}
              <em>without session bleed or browser clutter.</em>&rdquo;
            </p>
            <p className="wh-narrative-meta">
              Built on macOS Apple Silicon using Electron&apos;s WebContentsView API.
              Each account maintains its own independent Chromium storage partition
              in Application Support, ensuring clean segregation between personal,
              operational, and community communication.
            </p>

            <div className="wh-narrative-links">
              <Link href="/work/mgj-operations/" className="wh-link-pill ghost">
                Read E-Commerce Operations Case Study ↗
              </Link>
              <Link href="/" className="wh-link-pill ghost">
                Back to Personal Portfolio ↗
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

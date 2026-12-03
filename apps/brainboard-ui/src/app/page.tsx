"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Circle,
  Grid3X3,
  Layers,
  MousePointer,
  PenTool,
  Square,
  StickyNote,
  Users,
  Zap,
} from "lucide-react";
import Footer from "../components/layout/Footer";
import ThemeToggle from "../components/theme/ThemeToggle";

type CanvasTool = "select" | "rect" | "circle" | "pen" | "note";
type ToolkitTab = "shapes" | "freehand" | "notes" | "export";

const TOOLKIT_CONTENT: Record<
  ToolkitTab,
  { title: string; summary: string; badge: string; detail: string }
> = {
  shapes: {
    title: "Crisp geometry & connectors",
    summary:
      "Snap rectangles, diamonds, circles, and directional arrows into clean system diagrams.",
    badge: "Vector precision",
    detail: "Auto-aligned strokes with editable labels",
  },
  freehand: {
    title: "Expressive freehand ink",
    summary:
      "Sketch rough wireframes and annotations naturally with pressure-smooth strokes.",
    badge: "60fps rendering",
    detail: "Zero-lag local drawing with instant broadcast",
  },
  notes: {
    title: "Collaborative sticky notes",
    summary:
      "Drop quick thoughts, cluster feedback, and organize sprint retros on one infinite sheet.",
    badge: "Multiplayer",
    detail: "Live cursor presence for every teammate",
  },
  export: {
    title: "Portable room state",
    summary:
      "Every shape is persisted to your room automatically and ready whenever you return.",
    badge: "Cloud saved",
    detail: "PostgreSQL-backed rooms with instant reload",
  },
};

const CANVAS_SCENES = [
  {
    id: "architecture",
    label: "System Flow",
    nodes: ["Client UI", "WS Sync", "PostgreSQL"],
    note: "Sync latency < 30ms across active rooms",
    cursorName: "Anand",
  },
  {
    id: "sprint",
    label: "Product Sprint",
    nodes: ["Research", "Wireframe", "Ship"],
    note: "Finalize canvas toolbar & room sharing",
    cursorName: "Maya",
  },
];

export default function HomePage() {
  const [activeTool, setActiveTool] = useState<CanvasTool>("select");
  const [showGrid, setShowGrid] = useState(true);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<ToolkitTab>("shapes");

  const scene = CANVAS_SCENES[sceneIdx] ?? CANVAS_SCENES[0]!;
  const toolkit = TOOLKIT_CONTENT[activeTab];

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Navigation */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-semibold tracking-tight text-[var(--text-primary)]"
          >
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#FF4D00]" />
            sketchdraw.
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-[var(--text-secondary)] md:flex">
            <a
              href="#canvas-preview"
              className="transition hover:text-[var(--text-primary)]"
            >
              Canvas
            </a>
            <a
              href="#workflow"
              className="transition hover:text-[var(--text-primary)]"
            >
              How it works
            </a>
            <Link
              href="/pricing"
              className="transition hover:text-[var(--text-primary)]"
            >
              Pricing
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Link
              href="/signin"
              className="hidden rounded-full px-3.5 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)] sm:inline-flex"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-4 py-2 text-sm font-medium text-[var(--btn-primary-text)] transition hover:bg-[var(--btn-primary-hover)]"
            >
              Start drawing
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-16 pt-12 lg:px-8 lg:pt-16">
        {/* Editorial Hero */}
        <section className="mb-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
              Live multiplayer canvas · Real-time sync
            </div>

            <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              Think visually. Sketch together in real time.
            </h1>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Sketchdraw gives your team a fast, distraction-free whiteboard for
              diagrams, wireframes, and shared thinking.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF4D00] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#E04400]"
              >
                Create free board
                <ArrowUpRight size={16} />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--text-primary)]"
              >
                Open dashboard
              </Link>
            </div>
          </div>
        </section>

        {/* Bento Grid */}
        <section
          id="canvas-preview"
          className="grid grid-cols-1 gap-4 md:grid-cols-12"
        >
          {/* Bento Card 1: Interactive Canvas Preview (8 cols) */}
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 md:col-span-8 sm:p-6">
            {/* Top bar */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] p-1">
                {(
                  [
                    { id: "select", icon: MousePointer, label: "Select" },
                    { id: "rect", icon: Square, label: "Rectangle" },
                    { id: "circle", icon: Circle, label: "Circle" },
                    { id: "pen", icon: PenTool, label: "Draw" },
                    { id: "note", icon: StickyNote, label: "Note" },
                  ] as const
                ).map((tool) => {
                  const Icon = tool.icon;
                  const active = activeTool === tool.id;
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => setActiveTool(tool.id)}
                      title={tool.label}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <Icon size={13} />
                      <span className="hidden sm:inline">{tool.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSceneIdx((i) => (i + 1) % CANVAS_SCENES.length)
                  }
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  Scene: {scene.label}
                </button>
                <button
                  type="button"
                  onClick={() => setShowGrid((g) => !g)}
                  aria-label="Toggle grid"
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition ${
                    showGrid
                      ? "border-[var(--btn-primary-bg)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-secondary)]"
                  }`}
                >
                  <Grid3X3 size={14} />
                </button>
              </div>
            </div>

            {/* Canvas surface */}
            <div className="relative h-72 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--canvas-bg)] sm:h-80">
              {showGrid && (
                <div
                  className="absolute inset-0 opacity-70"
                  style={{
                    backgroundImage:
                      "radial-gradient(var(--canvas-grid) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />
              )}

              {/* Active tool indicator */}
              <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />
                Tool: {activeTool}
              </div>

              {/* Sticky note */}
              <div className="absolute left-[7%] top-[24%] w-40 -rotate-2 rounded-xl border border-[#E4C95A] bg-[#FEF08A] p-3.5 text-left shadow-sm sm:w-48">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#715B0E]">
                  Note
                </p>
                <p className="mt-1.5 text-xs font-medium leading-snug text-[#2A2204]">
                  {scene.note}
                </p>
              </div>

              {/* Flow diagram */}
              <div className="absolute right-[7%] top-[26%] flex items-center gap-2 sm:gap-3">
                {scene.nodes.map((node, idx) => (
                  <div key={node} className="flex items-center gap-2 sm:gap-3">
                    <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] shadow-xs sm:px-4 sm:py-2.5">
                      {node}
                    </div>
                    {idx < scene.nodes.length - 1 && (
                      <div className="h-px w-4 bg-[var(--text-muted)] sm:w-7" />
                    )}
                  </div>
                ))}
              </div>

              {/* Freehand stroke accent */}
              <svg
                className="pointer-events-none absolute bottom-10 left-[14%] h-14 w-44 text-[#FF4D00]"
                viewBox="0 0 180 50"
                fill="none"
              >
                <path
                  d="M6 38C36 14 78 44 114 20C136 6 156 16 172 10"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>

              {/* Live cursor */}
              <div className="absolute bottom-[18%] right-[16%] flex items-start gap-1">
                <MousePointer
                  size={16}
                  className="fill-[#FF4D00] text-[#FF4D00]"
                />
                <span className="mt-3 rounded-full bg-[var(--btn-primary-bg)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--btn-primary-text)]">
                  {scene.cursorName}
                </span>
              </div>
            </div>
          </div>

          {/* Bento Card 2: High-Contrast Metrics Card (4 cols) */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#26262A] bg-[#111111] p-6 text-[#F5F5F2] md:col-span-4 sm:p-7">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-white/60">
                  Engineered for speed
                </span>
                <Zap size={16} className="text-[#D9FF72]" />
              </div>

              <div className="mt-8 space-y-6">
                <div className="border-b border-white/10 pb-5">
                  <div className="text-3xl font-semibold tracking-tight text-white">
                    &lt; 30ms
                  </div>
                  <p className="mt-1 text-xs text-white/60">
                    WebSocket broadcast latency between collaborators
                  </p>
                </div>

                <div className="border-b border-white/10 pb-5">
                  <div className="text-3xl font-semibold tracking-tight text-white">
                    Infinite
                  </div>
                  <p className="mt-1 text-xs text-white/60">
                    Pan and zoom workspace for sprawling diagrams
                  </p>
                </div>

                <div>
                  <div className="text-3xl font-semibold tracking-tight text-[#D9FF72]">
                    Auto-saved
                  </div>
                  <p className="mt-1 text-xs text-white/60">
                    Every stroke and shape persisted per room
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/signup"
              className="mt-8 inline-flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/15"
            >
              Launch a room now
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Bento Card 3: Interactive Toolkit Switcher (5 cols) */}
          <div className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 md:col-span-5 sm:p-7">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  Toolkit
                </span>
                <Layers size={16} className="text-[var(--text-secondary)]" />
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "shapes", label: "Shapes" },
                    { id: "freehand", label: "Freehand" },
                    { id: "notes", label: "Notes" },
                    { id: "export", label: "Storage" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                      activeTab === tab.id
                        ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]"
                        : "bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <h2 className="mt-6 text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                {toolkit.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {toolkit.summary}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-4 py-3">
              <span className="text-xs font-medium text-[var(--text-primary)]">
                {toolkit.detail}
              </span>
              <span className="rounded-full bg-[#FF4D00]/12 px-2.5 py-1 text-[11px] font-medium text-[#FF4D00]">
                {toolkit.badge}
              </span>
            </div>
          </div>

          {/* Bento Card 4: How It Works (4 cols) */}
          <div
            id="workflow"
            className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 md:col-span-4 sm:p-7"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  How it works
                </span>
                <Users size={16} className="text-[var(--text-secondary)]" />
              </div>

              <div className="mt-6 space-y-5">
                {[
                  {
                    step: "01",
                    title: "Create a room",
                    desc: "Pick a room name from your dashboard in seconds.",
                  },
                  {
                    step: "02",
                    title: "Share the URL",
                    desc: "Teammates join the same canvas with live sync.",
                  },
                  {
                    step: "03",
                    title: "Iterate together",
                    desc: "Draw, move, and refine ideas without page reloads.",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-3.5">
                    <span className="mt-0.5 text-xs font-semibold text-[#FF4D00]">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bento Card 5: Pricing & Quick Start (3 cols) */}
          <div className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-6 md:col-span-3 sm:p-7">
            <div>
              <span className="inline-block rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]">
                Free to start
              </span>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                Built for solo thinkers &amp; teams.
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                Start sketching for free with up to 5 boards, or upgrade when
                your team grows.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-4 py-2.5 text-xs font-medium text-[var(--btn-primary-text)] transition hover:bg-[var(--btn-primary-hover)]"
              >
                Get started free
                <ArrowUpRight size={14} />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--text-primary)]"
              >
                View pricing
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

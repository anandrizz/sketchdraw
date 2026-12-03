import { ArrowUpRight, Check, Minus } from "lucide-react";
import Link from "next/link";
import Footer from "../../components/layout/Footer";
import ThemeToggle from "../../components/theme/ThemeToggle";

const PRO_PAYMENT_LINK = "https://rzp.io/rzp/sketchdraw-pro";

const sections = [
  {
    title: "Canvas",
    features: [
      ["Infinite canvas", true, true],
      ["Sticky notes, shapes & connectors", true, true],
      ["Freehand drawing", true, true],
      ["Text & rich media embeds", true, true],
      ["Presentation mode", true, true],
      ["AI-assisted brainstorming", "—", "Unlimited"],
    ],
  },
  {
    title: "Collaboration",
    features: [
      ["Share board via link", true, true],
      ["View-only guest access", true, true],
      ["Live multiplayer editing", true, true],
      ["Cursor presence", true, true],
      ["Comments & reactions", true, true],
      ["Voice & screen sharing", false, true],
    ],
  },
  {
    title: "Workspace",
    features: [
      ["Boards", "Up to 5", "Unlimited"],
      ["Cloud sync", true, true],
      ["Version history", "7 days", "90 days"],
      ["Team workspace", false, true],
      ["Member management", false, true],
      ["Board collections & folders", false, true],
    ],
  },
  {
    title: "Export & Share",
    features: [
      ["PNG & SVG export", true, true],
      ["JSON export", true, true],
      ["PDF & PPTX export", false, true],
      ["Embeddable read-only link", true, true],
      ["Custom share permissions", false, true],
    ],
  },
];

function FeatureValue({
  value,
  highlight = false,
}: {
  value: boolean | string;
  highlight?: boolean;
}) {
  if (value === true) {
    return (
      <span
        className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${
          highlight
            ? "bg-[#FF4D00]/15 text-[#FF4D00]"
            : "bg-[var(--bg-surface-alt)] text-[var(--text-primary)]"
        }`}
      >
        <Check size={13} strokeWidth={2.5} />
      </span>
    );
  }

  if (value === false) {
    return <Minus size={14} className="text-[var(--text-muted)]" />;
  }

  return (
    <span
      className={`text-xs font-medium ${
        highlight ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]"
      }`}
    >
      {value}
    </span>
  );
}

export default function Pricing() {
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
            <Link
              href="/#canvas-preview"
              className="transition hover:text-[var(--text-primary)]"
            >
              Canvas
            </Link>
            <Link
              href="/#workflow"
              className="transition hover:text-[var(--text-primary)]"
            >
              How it works
            </Link>
            <Link
              href="/pricing"
              className="font-medium text-[var(--text-primary)]"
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
        {/* Header */}
        <section className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
              <span className="h-2 w-2 rounded-full bg-[#FF4D00]" />
              Transparent pricing · No setup fees
            </div>
            <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              One plan for teams. Free for everyone else.
            </h1>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Sketchdraw is free to use. Upgrade to Pro when your team needs
              more boards, deeper history, and room to grow.
            </p>
          </div>
        </section>

        {/* Pricing Bento Cards */}
        <section className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Free */}
          <div className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 sm:p-9">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  Free plan
                </span>
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                  Personal
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
                  ₹0
                </span>
                <span className="text-sm text-[var(--text-secondary)]">
                  forever
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                Up to 5 boards, 7-day history, and full canvas access. No credit
                card required.
              </p>

              <ul className="mt-7 space-y-3 border-t border-[var(--border-subtle)] pt-6">
                {[
                  "5 boards",
                  "7-day version history",
                  "Unlimited collaborators",
                  "PNG & SVG export",
                ].map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2.5 text-sm text-[var(--text-primary)]"
                  >
                    <Check
                      size={14}
                      strokeWidth={2.5}
                      className="shrink-0 text-[var(--text-secondary)]"
                    />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/signup"
              className="mt-8 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-muted)] py-3 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--text-primary)]"
            >
              Get started free
              <ArrowUpRight size={15} />
            </Link>
          </div>

          {/* Pro */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#26262A] bg-[#111111] p-7 text-[#F5F5F2] sm:p-9">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-white/60">
                  For teams
                </span>
                <span className="rounded-full bg-[#D9FF72] px-3 py-1 text-[11px] font-semibold text-[#111111]">
                  Pro
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-4xl font-semibold tracking-tight text-white">
                  ₹499
                </span>
                <span className="text-sm text-white/60">/ month</span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-white/65">
                Unlimited boards, 90-day history, team workspace, and everything
                in Free.
              </p>

              <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
                {[
                  "Unlimited boards",
                  "90-day version history",
                  "Team workspace & folders",
                  "Voice & screen sharing",
                  "PDF & PPTX export",
                  "Unlimited AI assistance",
                ].map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2.5 text-sm text-white/90"
                  >
                    <Check
                      size={14}
                      strokeWidth={2.5}
                      className="shrink-0 text-[#D9FF72]"
                    />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={PRO_PAYMENT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#FF4D00] py-3 text-sm font-medium text-white transition hover:bg-[#E04400]"
            >
              Upgrade to Pro
              <ArrowUpRight size={15} />
            </a>
          </div>
        </section>

        {/* Feature comparison */}
        <section className="mb-6 overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <div className="grid grid-cols-[1fr_96px_96px] border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] sm:grid-cols-[1fr_140px_140px]">
            <div className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Feature
            </div>
            <div className="border-l border-[var(--border-subtle)] px-3 py-4 text-center text-xs font-semibold text-[var(--text-secondary)]">
              Free
            </div>
            <div className="border-l border-[var(--border-subtle)] px-3 py-4 text-center text-xs font-semibold text-[#FF4D00]">
              Pro
            </div>
          </div>

          {sections.map((section) => (
            <div key={section.title}>
              <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/70 px-6 py-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  {section.title}
                </h3>
              </div>

              {section.features.map(([name, free, pro]) => (
                <div
                  key={name as string}
                  className="grid grid-cols-[1fr_96px_96px] border-b border-[var(--border-subtle)]/70 last:border-b-0 sm:grid-cols-[1fr_140px_140px]"
                >
                  <div className="flex items-center px-6 py-4 text-sm text-[var(--text-primary)]">
                    {name as string}
                  </div>
                  <div className="flex items-center justify-center border-l border-[var(--border-subtle)]/70">
                    <FeatureValue value={free as boolean | string} />
                  </div>
                  <div className="flex items-center justify-center border-l border-[var(--border-subtle)]/70">
                    <FeatureValue
                      value={pro as boolean | string}
                      highlight
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </section>

        {/* Bottom CTA */}
        <section className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Ready to think together?
            </h2>
            <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)]">
              Start free. No setup, no installs. Open a board and get to work.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-5 py-3 text-sm font-medium text-[var(--btn-primary-text)] transition hover:bg-[var(--btn-primary-hover)]"
            >
              Start drawing free
              <ArrowUpRight size={15} />
            </Link>
            <a
              href={PRO_PAYMENT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--text-primary)]"
            >
              Upgrade to Pro
              <ArrowUpRight size={15} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

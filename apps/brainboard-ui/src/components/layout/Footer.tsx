import Link from "next/link";

const links = [
  { label: "GitHub", href: "https://github.com/anshumancodes/sketchdraw" },
  { label: "Pricing", href: "/pricing" },
  { label: "Dashboard", href: "/dashboard" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 mx-auto w-full max-w-6xl border-t border-[var(--border-subtle)] px-6 pb-8 pt-6 lg:px-8">
      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[var(--text-secondary)]">
          © {new Date().getFullYear()} Sketchdraw. Think together.
        </p>

        <div className="flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-xs text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

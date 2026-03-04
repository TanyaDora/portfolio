"use client";

import { useActiveSection } from "@/components/useActiveSection";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const active = useActiveSection(links.map((l) => l.id));

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur"
      style={{
        borderColor: "rgb(var(--border))",
        background: "rgba(var(--bg), 0.75)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <a href="#home" className="font-semibold tracking-tight">
          Portfolio<span style={{ color: "rgb(var(--muted))" }}>.</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const isActive = active === l.id;
            return (
              <a
                key={l.id}
                href={`#${l.id}`}
                className="rounded-2xl px-3 py-2 text-sm transition"
                style={{
                  color: isActive ? "rgb(var(--fg))" : "rgb(var(--muted))",
                  background: isActive ? "rgba(var(--fg), 0.06)" : "transparent",
                  border: isActive
                    ? "1px solid rgba(var(--fg), 0.10)"
                    : "1px solid transparent",
                }}
              >
                {l.label}
              </a>
            );
          })}
        </nav>

        {/* keep right side spacing consistent */}
        <div className="w-[44px]" />
      </div>
    </header>
  );
}
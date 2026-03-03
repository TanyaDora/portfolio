"use client";

import { profile } from "@/components/data";
import { useState } from "react";

function CopyRow({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // Clipboard may be blocked in some browsers — ignore gracefully
    }
  }

  return (
    <div
      className="flex flex-col gap-2 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between"
      style={{ borderColor: "rgb(var(--border))" }}
    >
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="text-sm" style={{ color: "rgb(var(--muted))" }}>
          {value}
        </p>
      </div>

      <button
        onClick={copy}
        className="rounded-2xl border px-4 py-2 text-sm transition hover:scale-[1.02]"
        style={{ borderColor: "rgb(var(--border))" }}
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

export default function ContactCard() {
  return (
    <div
      className="rounded-2xl border p-6 sm:p-8"
      style={{
        borderColor: "rgb(var(--border))",
        background: "rgb(var(--card))",
      }}
    >
      <div className="grid gap-3">
        <CopyRow label="Email" value={profile.email} />
        <CopyRow label="Phone" value={profile.phone} />
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          className="rounded-2xl border px-4 py-2 text-sm transition hover:scale-[1.02]"
          style={{ borderColor: "rgb(var(--border))" }}
          href={`mailto:${profile.email}`}
        >
          Email me
        </a>
        <a
          className="rounded-2xl border px-4 py-2 text-sm transition hover:scale-[1.02]"
          style={{ borderColor: "rgb(var(--border))" }}
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
        <a
          className="rounded-2xl border px-4 py-2 text-sm transition hover:scale-[1.02]"
          style={{ borderColor: "rgb(var(--border))" }}
          href={profile.github}
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
      </div>
    </div>
  );
}
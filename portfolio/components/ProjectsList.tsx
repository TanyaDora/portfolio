"use client";

import { projects } from "@/components/data";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import ProjectModal from "@/components/ProjectModal";

function getAllTags() {
  const s = new Set<string>();
  projects.forEach((p) => p.tags.forEach((t) => s.add(t)));
  return ["All", ...Array.from(s).sort((a, b) => a.localeCompare(b))];
}

export default function ProjectsList() {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState("All");

  const [open, setOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const tags = useMemo(() => getAllTags(), []);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesQuery =
        !query ||
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.bullets.some((b) => b.toLowerCase().includes(query)) ||
        p.tags.some((t) => t.toLowerCase().includes(query));

      const matchesTag = tag === "All" || p.tags.includes(tag);
      return matchesQuery && matchesTag;
    });
  }, [q, tag]);

  const selectedProject =
    selectedIndex === null ? null : filtered[selectedIndex] ?? null;

  function openProject(i: number) {
    setSelectedIndex(i);
    setOpen(true);
  }

  function closeProject() {
    setOpen(false);
    setSelectedIndex(null);
  }

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search projects (e.g., PyTorch, RL, Azure)…"
          className="w-full rounded-2xl border px-4 py-2 text-sm outline-none"
          style={{
            borderColor: "rgb(var(--border))",
            background: "rgb(var(--card))",
          }}
        />

        <select
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          className="rounded-2xl border px-4 py-2 text-sm"
          style={{
            borderColor: "rgb(var(--border))",
            background: "rgb(var(--card))",
          }}
        >
          {tags.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((p, idx) => (
          <motion.button
            key={p.title}
            type="button"
            onClick={() => openProject(idx)}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.35, delay: idx * 0.04 }}
            className="text-left rounded-2xl border p-6 transition hover:scale-[1.01]"
            style={{
              borderColor: "rgb(var(--border))",
              background: "rgb(var(--card))",
            }}
          >
            <div>
              <h3 className="text-base font-semibold">{p.title}</h3>
              {p.when ? (
                <p
                  className="mt-1 text-xs"
                  style={{ color: "rgb(var(--muted))" }}
                >
                  {p.when}
                </p>
              ) : null}
            </div>

            <p className="mt-3 text-sm" style={{ color: "rgb(var(--muted))" }}>
              {p.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {p.tags.slice(0, 6).map((t) => (
                <span
                  key={t}
                  className="rounded-2xl border px-3 py-1 text-xs"
                  style={{ borderColor: "rgb(var(--border))" }}
                >
                  {t}
                </span>
              ))}
              {p.tags.length > 6 ? (
                <span
                  className="rounded-2xl border px-3 py-1 text-xs"
                  style={{ borderColor: "rgb(var(--border))" }}
                >
                  +{p.tags.length - 6} more
                </span>
              ) : null}
            </div>

            <p className="mt-4 text-xs" style={{ color: "rgb(var(--muted))" }}>
              Click to view details
            </p>
          </motion.button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-6 text-sm" style={{ color: "rgb(var(--muted))" }}>
          No projects match your search.
        </p>
      ) : null}

      <ProjectModal open={open} project={selectedProject} onClose={closeProject} />
    </div>
  );
}
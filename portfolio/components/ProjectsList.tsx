"use client";

import { projects } from "@/components/data";
import { motion } from "framer-motion";
import { useState } from "react";
import ProjectModal from "@/components/ProjectModal";

export default function ProjectsList() {
  const [open, setOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedProject = selectedIndex === null ? null : projects[selectedIndex] ?? null;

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
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((p, idx) => (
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
                <p className="mt-1 text-xs" style={{ color: "rgb(var(--muted))" }}>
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

      <ProjectModal open={open} project={selectedProject} onClose={closeProject} />
    </div>
  );
}
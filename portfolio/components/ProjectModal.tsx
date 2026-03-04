"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { ProjectItem } from "@/components/data";
import { useEffect } from "react";

export default function ProjectModal({
  open,
  project,
  onClose,
}: {
  open: boolean;
  project: ProjectItem | null;
  onClose: () => void;
}) {
  // Close on ESC
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && project ? (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[60]"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ background: "rgba(0,0,0,0.60)" }}
          />

          {/* Centered container that never crops */}
          <div className="fixed inset-0 z-[70] grid place-items-center p-4 sm:p-6" onClick={onClose}>
            <motion.div
              role="dialog"
              aria-modal="true"
              // max height ensures it never goes off-screen
              className="w-full max-w-2xl"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
            >
              <div
                className="rounded-2xl border"
                style={{
                  borderColor: "rgb(var(--border))",
                  background: "rgb(var(--card))",
                }}
              >
                {/* Header */}
                <div
                  className="flex items-start justify-between gap-4 border-b p-6 sm:p-8"
                  style={{ borderColor: "rgba(var(--fg),0.08)" }}
                >
                  <div>
                    <h3 className="text-lg font-semibold">{project.title}</h3>
                    {project.when ? (
                      <p className="mt-1 text-xs" style={{ color: "rgb(var(--muted))" }}>
                        {project.when}
                      </p>
                    ) : null}
                  </div>

                  <button
                    onClick={onClose}
                    className="rounded-2xl border px-3 py-2 text-sm transition hover:scale-[1.02]"
                    style={{ borderColor: "rgb(var(--border))" }}
                  >
                    X
                  </button>
                </div>

                {/* Scrollable body (THIS fixes cropping) */}
                <div className="max-h-[70vh] overflow-y-auto p-6 sm:p-8">
                  <p className="text-sm" style={{ color: "rgb(var(--muted))" }}>
                    {project.description}
                  </p>

                  <h4 className="mt-6 text-sm font-semibold">Highlights</h4>
                  <ul
                    className="mt-3 list-disc space-y-2 pl-5 text-sm"
                    style={{ color: "rgb(var(--muted))" }}
                  >
                    {project.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>

                  <h4 className="mt-6 text-sm font-semibold">Tags</h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-2xl border px-3 py-1 text-xs"
                        style={{ borderColor: "rgb(var(--border))" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* GitHub button */}
                  {project.github ? (
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-2xl border px-4 py-2 text-sm transition hover:scale-[1.02]"
                        style={{ borderColor: "rgb(var(--border))" }}
                      >
                        View on GitHub ↗
                      </a>
                    </div>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
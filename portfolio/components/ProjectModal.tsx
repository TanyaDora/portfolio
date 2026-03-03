"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { ProjectItem } from "@/components/data";

export default function ProjectModal({
  open,
  project,
  onClose,
}: {
  open: boolean;
  project: ProjectItem | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && project ? (
        <>
          {/* Backdrop */}
          <motion.button
            aria-label="Close modal"
            className="fixed inset-0 z-[60] cursor-default"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ background: "rgba(0,0,0,0.55)" }}
          />

          {/* Dialog */}
          <motion.div
            role="dialog"
            aria-modal="true"
            className="fixed left-1/2 top-1/2 z-[70] w-[92vw] max-w-2xl -translate-x-1/2 -translate-y-1/2"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className="rounded-2xl border p-6 sm:p-8"
              style={{
                borderColor: "rgb(var(--border))",
                background: "rgb(var(--card))",
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                  {project.when ? (
                    <p
                      className="mt-1 text-xs"
                      style={{ color: "rgb(var(--muted))" }}
                    >
                      {project.when}
                    </p>
                  ) : null}
                </div>

                <button
                  onClick={onClose}
                  className="rounded-2xl border px-3 py-2 text-sm transition hover:scale-[1.02]"
                  style={{ borderColor: "rgb(var(--border))" }}
                >
                  Close
                </button>
              </div>

              <p className="mt-4 text-sm" style={{ color: "rgb(var(--muted))" }}>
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

              <p className="mt-6 text-xs" style={{ color: "rgb(var(--muted))" }}>
                Tip: later we can add GitHub/demo links per project.
              </p>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
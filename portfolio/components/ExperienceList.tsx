"use client";

import { experiences } from "@/components/data";
import { motion } from "framer-motion";

export default function ExperienceList() {
  return (
    <div className="grid gap-4">
      {experiences.map((e, idx) => (
        <motion.div
          key={`${e.company}-${e.role}`}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.35, delay: idx * 0.05 }}
          className="rounded-2xl border p-6"
          style={{
            borderColor: "rgb(var(--border))",
            background: "rgb(var(--card))",
          }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="text-lg font-semibold">{e.role}</h3>
              <p className="text-sm" style={{ color: "rgb(var(--muted))" }}>
                {e.company} • {e.location}
              </p>
            </div>
            <p className="text-sm" style={{ color: "rgb(var(--muted))" }}>
              {e.start} — {e.end}
            </p>
          </div>

          <ul
            className="mt-4 list-disc space-y-2 pl-5 text-sm"
            style={{ color: "rgb(var(--muted))" }}
          >
            {e.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-2">
            {e.tags.map((t) => (
              <span
                key={t}
                className="rounded-2xl border px-3 py-1 text-xs"
                style={{ borderColor: "rgb(var(--border))" }}
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
"use client";

import Navbar from "@/components/Navbar";
import Section from "@/components/Section";
import ExperienceList from "@/components/ExperienceList";
import ProjectsList from "@/components/ProjectsList";
import ContactCard from "@/components/ContactCard";
import InteractiveBackground from "@/components/InteractiveBackground";
import FancyCursor from "@/components/FancyCursor";
import { profile, skills } from "@/components/data";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

function Chip({ label }: { label: string }) {
  return (
    <span
      className="rounded-2xl border px-3 py-1 text-xs"
      style={{ borderColor: "rgb(var(--border))" }}
    >
      {label}
    </span>
  );
}

function RotatingLine({ items }: { items: string[] }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % items.length), 2600);
    return () => clearInterval(t);
  }, [items.length]);

  return (
    <div className="mt-4 h-[28px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.p
          key={items[i]}
          initial={{ opacity: 0, y: 10, filter: "blur(2px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -8, filter: "blur(2px)" }}
          transition={{ duration: 0.35 }}
          className="text-sm sm:text-base"
          style={{ color: "rgb(var(--muted))" }}
        >
          {items[i]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

export default function Page() {
  const rotating = useMemo(
    () => [
      "Multi-agent LLM workflows • LangGraph • Azure",
      "Backend APIs • FastAPI • CI/CD",
      "Applied ML • PyTorch • Production systems",
      "Automation & tooling • Enterprise delivery",
    ],
    []
  );

  return (
    <main>
      <InteractiveBackground />
      <FancyCursor />
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-10 left-10 h-56 w-56 rounded-full orb"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(99,102,241,0.75), transparent 60%)",
          }}
        />
        <div
          className="pointer-events-none absolute top-24 right-10 h-64 w-64 rounded-full orb"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(16,185,129,0.6), transparent 60%)",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
            {/* Left */}
            <div>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-sm"
                style={{ color: "rgb(var(--muted))" }}
              >
                Hi, I'm
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05 }}
                className="mt-3 text-4xl font-semibold h-title sm:text-6xl"
              >
                {profile.name}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-4 max-w-2xl text-base sm:text-lg"
                style={{ color: "rgb(var(--muted))" }}
              >
                {profile.headline}
              </motion.p>

              {/* Rotating line */}
              <RotatingLine items={rotating} />
            </div>

            {/* Right: photo */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mx-auto md:mx-0 flex flex-col items-center"
            >
              <div className="relative h-72 w-72 sm:h-80 sm:w-80">
                <Image
                  src="/profile.jpg"
                  alt={`${profile.name} profile photo`}
                  fill
                  priority
                  className="object-cover object-top rounded-2xl"
                />
              </div>

              <p className="mt-4 text-sm" style={{ color: "rgb(var(--muted))" }}>
                {profile.title}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <Section
        id="about"
        title="About"
        subtitle="A quick overview of what I build and how I work."
      >
        <div
          className="rounded-2xl border p-6 sm:p-8"
          style={{
            borderColor: "rgb(var(--border))",
            background: "rgb(var(--card))",
          }}
        >
          <p className="leading-relaxed" style={{ color: "rgb(var(--muted))" }}>
            I build production-grade AI and backend systems — from LLM workflow automation to
            reliable APIs, pipelines, and deployments. I enjoy turning research ideas into
            scalable, maintainable products with measurable impact.
          </p>
        </div>
      </Section>

      {/* EXPERIENCE */}
      <Section
        id="experience"
        title="Experience"
        subtitle="Roles and impact across enterprise and R&D environments."
      >
        <ExperienceList />
      </Section>

      {/* PROJECTS */}
      <Section id="projects" title="Projects" subtitle="Search and filter by topic.">
        <ProjectsList />
      </Section>

      {/* SKILLS */}
      <Section id="skills" title="Skills" subtitle="Tooling and tech I use frequently.">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { title: "Programming", items: skills.programming },
            { title: "Machine Learning & AI", items: skills.ai },
            { title: "LLM & GenAI", items: skills.llm },
            { title: "Cloud & MLOps", items: skills.cloud },
          ].map((g) => (
            <div
              key={g.title}
              className="rounded-2xl border p-6"
              style={{
                borderColor: "rgb(var(--border))",
                background: "rgb(var(--card))",
              }}
            >
              <h3 className="text-base font-semibold">{g.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <Chip key={s} label={s} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CONTACT */}
      <Section
        id="contact"
        title="Contact"
        subtitle="Want to collaborate or discuss roles? Send a message."
      >
        <ContactCard />
      </Section>

      <footer className="border-t py-10" style={{ borderColor: "rgb(var(--border))" }}>
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm" style={{ color: "rgb(var(--muted))" }}>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="text-sm" style={{ color: "rgb(var(--muted))" }}>
            Built with Next.js, Tailwind, Framer Motion
          </p>
        </div>
      </footer>
    </main>
  );
}
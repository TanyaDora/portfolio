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
    <div className="mt-5 h-[26px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.p
          key={items[i]}
          initial={{ opacity: 0, y: 10, filter: "blur(2px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -8, filter: "blur(2px)" }}
          transition={{ duration: 0.35 }}
          className="text-sm tracking-wide"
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
      "LLM systems • LangGraph • Azure",
      "Backend APIs • FastAPI • CI/CD",
      "Applied ML • PyTorch • Production",
      "Enterprise automation • measurable impact",
    ],
    []
  );

  return (
    <main>
      <InteractiveBackground />
      <FancyCursor />
      <Navbar />

      {/* HOME / HERO (full screen) */}
      <section id="home" className="relative">
        {/* Full viewport so About starts after scroll */}
        <div
          id="hero"
          className="relative mx-auto flex min-h-[100svh] max-w-6xl items-center justify-center px-4 pt-12"
        >
          <div className="mx-auto max-w-4xl text-center">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xs tracking-[0.35em] uppercase"
              style={{ color: "rgb(var(--muted))" }}
            >
              Hi, I’m
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05 }}
              className="mt-5 text-6xl font-semibold h-title sm:text-7xl md:text-8xl"
              style={{ letterSpacing: "0.02em" }}
            >
              {profile.name.toUpperCase()}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-6 text-sm sm:text-base"
              style={{
                color: "rgb(var(--muted))",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
              }}
            >
              {profile.title}
            </motion.p>

            <RotatingLine items={rotating} />

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-10 flex flex-wrap justify-center gap-3"
            >
            </motion.div>

            {/* Scroll hint */}
            <motion.a
              href="#about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.4 }}
              className="mt-12 inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase"
              style={{ color: "rgb(var(--muted))" }}
            >
              Scroll
              <span className="inline-block animate-bounce">↓</span>
            </motion.a>
          </div>
        </div>
      </section>

      {/* ABOUT (now below fold) */}
      <Section
        id="about"
        title="About"
        subtitle="Analytical | Curious | Innovation-driven | Systems Thinker | AI-focused"
      >
        <div className="grid gap-6 md:grid-cols-[320px_1fr] md:items-stretch">
        {/* Left: Profile card */}
        <div
          className="rounded-2xl border p-5"
          style={{
            borderColor: "rgb(var(--border))",
            background: "rgb(var(--card))",
          }}
        >
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl">
            <Image
              src="/profile.jpg"
              alt={`${profile.name} photo`}
              fill
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover object-top"
              priority={false}
            />
          </div>

          <div className="mt-5 space-y-3 text-sm" style={{ color: "rgb(var(--muted))" }}>
          </div>
        </div>

        {/* Right: About bullets */}
        <div
          className="rounded-2xl border p-6 sm:p-8"
          style={{
            borderColor: "rgb(var(--border))",
            background: "rgb(var(--card))",
          }}
        >
          <h3 className="text-base font-semibold">Problem Solver with a Curiosity for "What’s Next."</h3>

          <ul
            className="mt-5 space-y-3 text-sm sm:text-base"
            style={{ color: "rgb(var(--muted))" }}
          >
            <li>
              • I am a <strong>Software Engineer</strong> specializing in <strong>Artificial Intelligence</strong> with over 4 years of enterprise experience building real-world systems. From the R&D at <strong>Samsung</strong> to the industrial-scale engineering at <strong>STIHL</strong>, I’ve focused on bridging the gap between complex backend architectures and cutting-edge AI.
            </li>
            <li>
              • I build production-grade software across the full lifecycle from scalable <strong>APIs</strong> and <strong>LLM-based multi-agent systems</strong> to <strong>cloud CI/CD pipelines</strong>—focusing on reliability, maintainability, and measurable business impact.
            </li>
            <li>
              • I enjoy complex technical challenges. If it involves high-scale architecture or the next frontier of Generative AI, I’m probably already thinking about how to make it better.
            </li>
          </ul>
        </div>
        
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
      <Section id="projects" title="Projects" subtitle="Build and Research Highlights">
        <ProjectsList />
      </Section>

      {/* SKILLS */}
      <Section
        id="skills"
        title="Skills"
        subtitle="Technologies and tools I work with across AI systems, backend engineering, and cloud deployments."
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Programming", items: skills.programming },
            { title: "AI & Machine Learning", items: skills.ai },
            { title: "LLM & GenAI Systems", items: skills.llm },
            { title: "Backend Engineering", items: skills.backend },
            { title: "Cloud & DevOps", items: skills.cloud },
            { title: "Data & ML Tooling", items: skills.data },
            { title: "Web Development", items: skills.web },
            { title: "Mobile Development", items: skills.mobile },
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
            Built with Next.js
          </p>
        </div>
      </footer>
    </main>
  );
}
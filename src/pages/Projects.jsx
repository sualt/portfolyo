import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard, { cardVariants } from "../components/ProjectCard";
import { projects } from "../data/projects";

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const statuses = ["all", "live", "repo", "case-study"];

  const filtered = filter === "all" ? projects : projects.filter((p) => p.status === filter);

  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <p className="mono-tag text-signal">~/projeler</p>
      <h1 className="mt-2 text-3xl font-semibold">Tüm projeler</h1>

      <div className="mt-6 flex gap-2 font-mono text-xs">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`rounded border px-3 py-1.5 transition-colors ${
              filter === s ? "border-signal text-signal" : "border-ink/10 text-muted hover:border-ink/30"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          className="mt-8 grid gap-5 md:grid-cols-2"
          variants={gridVariants}
          initial="hidden"
          animate="visible"
        >
          {filtered.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
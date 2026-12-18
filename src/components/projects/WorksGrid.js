"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { projectCategories } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function WorksGrid({ projects }) {
  const [filter, setFilter] = useState("all");
  const reduce = useReducedMotion();
  const list = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const count = (id) => (id === "all" ? projects.length : projects.filter((p) => p.category === id).length);

  return (
    <div>
      <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-3">
        {projectCategories.map((c) => {
          const active = filter === c.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(c.id)}
              className={`relative px-6 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] transition-colors duration-500 ${
                active ? "text-ink" : "border border-line text-ivory/75 hover:border-gold hover:text-gold"
              }`}
            >
              {active && <motion.span layoutId="works-filter" className="absolute inset-0 bg-gold" transition={{ duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }} />}
              <span className="relative">
                {c.label} <span className={active ? "text-ink/60" : "text-ivory/40"}>({count(c.id)})</span>
              </span>
            </button>
          );
        })}
      </div>

      <motion.ul layout={!reduce} className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.li
              key={p.slug}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={p} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}

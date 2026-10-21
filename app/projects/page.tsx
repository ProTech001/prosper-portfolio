"use client";

import { useState } from "react";
import { motion } from "motion/react";
import PageTransition from "@/components/PageTransition";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

export default function ProjectsPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <PageTransition>
      <div className="min-h-screen px-6 md:px-12 lg:px-16 py-12 lg:py-20 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary tracking-tight">
            Projects
          </h1>
          <p className="mt-3 text-text-secondary max-w-xl">
            Selected work in human-AI systems, interactive design, and applied research.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.4 }}
              className={expandedId === project.id ? "col-span-full" : ""}
            >
              <ProjectCard
                project={project}
                isExpanded={expandedId === project.id}
                onToggle={() =>
                  setExpandedId(
                    expandedId === project.id ? null : project.id
                  )
                }
              />
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}

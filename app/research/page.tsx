"use client";

import { motion } from "motion/react";
import PageTransition from "@/components/PageTransition";
import KnowledgeMap from "@/components/KnowledgeMap";

export default function ResearchPage() {
  return (
    <PageTransition>
      <div className="min-h-screen px-6 md:px-12 lg:px-16 py-12 lg:py-20 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary tracking-tight">
            Research
          </h1>
          <p className="mt-3 text-text-secondary max-w-xl">
            Trustworthy and explainable AI, experimental evaluation of
            machine-learning systems, LLMs, and model-driven engineering. Hover
            over nodes to explore.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-10"
        >
          <KnowledgeMap />
        </motion.div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 flex flex-wrap gap-6"
        >
          {[
            { color: "bg-accent-cyan", label: "Human-AI & Explainability" },
            { color: "bg-accent-purple", label: "Design & Visualization" },
            { color: "bg-accent-teal", label: "Systems & Models" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span
                className={`w-3 h-3 rounded-full ${item.color} opacity-70`}
              />
              <span className="text-xs text-text-secondary">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </PageTransition>
  );
}

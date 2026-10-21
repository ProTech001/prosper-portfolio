"use client";

import { motion } from "motion/react";
import PageTransition from "@/components/PageTransition";
import SkillBlock from "@/components/SkillBlock";
import { skillCategories } from "@/lib/data";

export default function SkillsPage() {
  return (
    <PageTransition>
      <div className="min-h-screen px-6 md:px-12 lg:px-16 py-12 lg:py-20 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary tracking-tight">
            Skills
          </h1>
          <p className="mt-3 text-text-secondary max-w-xl">
            A systems-level view of my technical and design capabilities.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, i) => (
            <SkillBlock key={category.category} category={category} index={i} />
          ))}
        </div>
      </div>
    </PageTransition>
  );
}

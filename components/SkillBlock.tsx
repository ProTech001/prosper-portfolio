"use client";

import { motion } from "motion/react";
import type { SkillCategory } from "@/lib/data";

const accentMap = {
  cyan: {
    border: "border-accent-cyan/30",
    label: "text-accent-cyan",
    barFrom: "from-accent-cyan/80",
    barTo: "to-accent-cyan/40",
    bg: "bg-accent-cyan",
  },
  purple: {
    border: "border-accent-purple/30",
    label: "text-accent-purple",
    barFrom: "from-accent-purple/80",
    barTo: "to-accent-purple/40",
    bg: "bg-accent-purple",
  },
  teal: {
    border: "border-accent-teal/30",
    label: "text-accent-teal",
    barFrom: "from-accent-teal/80",
    barTo: "to-accent-teal/40",
    bg: "bg-accent-teal",
  },
};

interface SkillBlockProps {
  category: SkillCategory;
  index: number;
}

export default function SkillBlock({ category, index }: SkillBlockProps) {
  const colors = accentMap[category.accent];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className={`bg-surface border border-surface-border rounded-xl p-6 relative overflow-hidden`}
    >
      <div
        className={`absolute left-0 top-0 bottom-0 w-[3px] ${colors.bg} opacity-60`}
      />

      <h3
        className={`text-xs font-mono uppercase tracking-widest ${colors.label} mb-5`}
      >
        {category.category}
      </h3>

      <div className="space-y-4">
        {category.skills.map((skill, i) => (
          <div key={skill.name}>
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-sm text-text-primary">{skill.name}</span>
              <span className="text-xs font-mono text-text-secondary">
                {skill.level}%
              </span>
            </div>
            <div className="h-2 bg-bg-primary rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.2 + i * 0.08,
                  duration: 0.8,
                  ease: "easeOut",
                }}
                className={`h-full rounded-full bg-gradient-to-r ${colors.barFrom} ${colors.barTo}`}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

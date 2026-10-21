"use client";

import { motion } from "motion/react";
import type { TimelineEntry } from "@/lib/data";

interface TimelineProps {
  entries: TimelineEntry[];
}

export default function Timeline({ entries }: TimelineProps) {
  return (
    <div className="relative">
      {/* Center line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-accent-cyan/20 md:-translate-x-px" />

      <div className="space-y-12">
        {entries.map((entry, i) => {
          const isLeft = i % 2 === 0;

          return (
            <motion.div
              key={`${entry.year}-${entry.title}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative"
            >
              {/* Node dot */}
              <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 z-10">
                <div className="w-3 h-3 rounded-full bg-accent-cyan shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
              </div>

              {/* Content card */}
              <div
                className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                  isLeft ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
                }`}
              >
                <div className="bg-surface border border-surface-border rounded-xl p-5">
                  <span className="inline-block px-3 py-1 text-xs font-mono font-bold bg-accent-cyan/15 text-accent-cyan rounded-full mb-3">
                    {entry.year}
                  </span>
                  <h3 className="text-base font-semibold text-text-primary">
                    {entry.title}
                  </h3>
                  <p className="text-sm text-text-secondary mt-1.5 leading-relaxed">
                    {entry.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

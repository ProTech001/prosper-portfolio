"use client";

import { motion } from "motion/react";
import { statusCard } from "@/lib/data";

export default function SystemStatusCard() {
  const entries = [
    { label: "Status", value: statusCard.status, hasIndicator: true },
    { label: "Focus", value: statusCard.focus },
    { label: "Current Work", value: statusCard.currentWork },
    { label: "Location", value: statusCard.location },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="bg-surface border border-surface-border rounded-xl p-6 relative overflow-hidden"
    >
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-accent-cyan shadow-[0_0_10px_rgba(34,211,238,0.4)]" />

      <h3 className="text-xs font-mono uppercase tracking-widest text-accent-cyan mb-4">
        System Status
      </h3>

      <div className="space-y-3">
        {entries.map((entry) => (
          <div key={entry.label} className="flex items-center gap-3">
            <span className="text-xs font-mono text-text-secondary w-28 shrink-0">
              {entry.label}
            </span>
            <span className="text-sm text-text-primary flex items-center gap-2">
              {entry.hasIndicator && (
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-teal opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-teal" />
                </span>
              )}
              {entry.value}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

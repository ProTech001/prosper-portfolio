"use client";

import { motion } from "motion/react";

const lines = [
  { text: "> approach.system_design()", isCommand: true },
  { text: "" },
  { text: "- Understand human needs" },
  { text: "- Model the problem space" },
  { text: "- Design interaction loops" },
  { text: "- Integrate intelligent systems" },
  { text: "- Iterate with feedback" },
];

export default function TerminalPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.5 }}
      className="bg-surface border border-surface-border rounded-xl overflow-hidden"
    >
      {/* Terminal top bar */}
      <div className="flex items-center gap-2 px-4 py-3 bg-bg-sidebar border-b border-surface-border">
        <span className="w-3 h-3 rounded-full bg-red-500/80" />
        <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
        <span className="w-3 h-3 rounded-full bg-green-500/80" />
        <span className="ml-3 text-xs font-mono text-text-secondary">
          how_i_think.sh
        </span>
      </div>

      {/* Terminal content */}
      <div className="p-6 font-mono text-sm">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + i * 0.12, duration: 0.3 }}
            className={`${
              line.isCommand
                ? "text-accent-cyan font-semibold"
                : "text-text-secondary"
            } ${line.text === "" ? "h-4" : "leading-7"}`}
          >
            {line.text}
          </motion.div>
        ))}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ delay: 2, duration: 1, repeat: Infinity }}
          className="inline-block w-2 h-4 bg-accent-cyan mt-1"
        />
      </div>
    </motion.div>
  );
}

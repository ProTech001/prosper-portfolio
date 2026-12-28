"use client";

import { motion, AnimatePresence } from "motion/react";
import { Download, ExternalLink, Star, X } from "lucide-react";
import type { Project } from "@/lib/data";

interface ProjectCardProps {
  project: Project;
  isExpanded: boolean;
  onToggle: () => void;
}

const tagColors: Record<string, string> = {
  AI: "bg-accent-cyan/15 text-accent-cyan",
  HCI: "bg-accent-purple/15 text-accent-purple",
  Systems: "bg-accent-teal/15 text-accent-teal",
  LLM: "bg-accent-cyan/15 text-accent-cyan",
  Metamodeling: "bg-accent-purple/15 text-accent-purple",
  Research: "bg-accent-teal/15 text-accent-teal",
  XAI: "bg-accent-cyan/15 text-accent-cyan",
  Visualization: "bg-accent-purple/15 text-accent-purple",
  Design: "bg-accent-teal/15 text-accent-teal",
  Tools: "bg-accent-cyan/15 text-accent-cyan",
  Data: "bg-accent-teal/15 text-accent-teal",
  ML: "bg-accent-cyan/15 text-accent-cyan",
  UCD: "bg-accent-purple/15 text-accent-purple",
  MDE: "bg-accent-teal/15 text-accent-teal",
  Blockchain: "bg-accent-purple/15 text-accent-purple",
  Security: "bg-accent-cyan/15 text-accent-cyan",
  SE: "bg-accent-purple/15 text-accent-purple",
};

export default function ProjectCard({
  project,
  isExpanded,
  onToggle,
}: ProjectCardProps) {
  return (
    <motion.div
      layout
      onClick={!isExpanded ? onToggle : undefined}
      className={`bg-surface border border-surface-border rounded-xl overflow-hidden transition-colors duration-200 ${
        isExpanded
          ? "col-span-full"
          : "cursor-pointer hover:bg-surface-hover hover:border-accent-cyan/20"
      }`}
    >
      <motion.div layout="position" className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <motion.h3
              layout="position"
              className="text-lg font-semibold text-text-primary"
            >
              {project.title}
            </motion.h3>
            <motion.p
              layout="position"
              className="text-sm text-text-secondary mt-1"
            >
              {project.tagline}
            </motion.p>
          </div>
          {isExpanded && (
            <button
              onClick={onToggle}
              className="text-text-secondary hover:text-accent-cyan transition-colors p-1"
              aria-label="Close project details"
            >
              <X size={20} />
            </button>
          )}
        </div>

        <motion.div layout="position" className="flex flex-wrap gap-2 mt-3">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`text-xs font-mono px-2.5 py-1 rounded-full ${
                tagColors[tag] || "bg-surface-hover text-text-secondary"
              }`}
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 border-t border-surface-border pt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-accent-cyan mb-2">
                  Problem
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {project.problem}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-accent-purple mb-2">
                  Approach
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {project.approach}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-accent-teal mb-2">
                  Implementation
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {project.implementation}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-yellow-400 mb-2 flex items-center gap-1.5">
                  <Star size={12} className="fill-yellow-400" />
                  Key Insight
                </h4>
                <p className="text-sm text-text-primary leading-relaxed italic">
                  {project.keyInsight}
                </p>
              </div>
              {(project.link || project.extraLinks?.length) && (
                <div className="md:col-span-2 flex flex-wrap gap-x-6 gap-y-2">
                  {project.link && (
                    <a
                      href={project.link}
                      target={project.link.startsWith("http") ? "_blank" : undefined}
                      rel={
                        project.link.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 text-sm text-accent-cyan hover:underline"
                    >
                      {project.link.startsWith("http") ? (
                        <ExternalLink size={14} />
                      ) : (
                        <Download size={14} />
                      )}
                      {project.linkLabel ?? "View on GitHub"}
                    </a>
                  )}
                  {project.extraLinks?.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        item.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      download={item.href.endsWith(".pdf") ? true : undefined}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 text-sm text-accent-cyan hover:underline"
                    >
                      {item.href.startsWith("http") ? (
                        <ExternalLink size={14} />
                      ) : (
                        <Download size={14} />
                      )}
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight, FlaskConical, FolderKanban, Cpu, Download } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import SystemStatusCard from "@/components/SystemStatusCard";
import TerminalPanel from "@/components/TerminalPanel";

const quickLinks = [
  {
    title: "Selected Work",
    description: "LLM-powered metamodeling and human-AI collaboration research",
    href: "/projects",
    icon: FolderKanban,
    iconClass: "text-accent-cyan",
    bgClass: "bg-accent-cyan/10",
  },
  {
    title: "Research Focus",
    description: "Trustworthy AI, experimental evaluation, and human-AI interaction",
    href: "/research",
    icon: FlaskConical,
    iconClass: "text-accent-purple",
    bgClass: "bg-accent-purple/10",
  },
  {
    title: "Capabilities",
    description: "Programming, AI systems, design, and systems engineering",
    href: "/skills",
    icon: Cpu,
    iconClass: "text-accent-teal",
    bgClass: "bg-accent-teal/10",
  },
];

export default function Home() {
  return (
    <PageTransition>
      <div className="min-h-screen px-6 md:px-12 lg:px-16 py-12 lg:py-20 max-w-5xl">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-tight tracking-tight">
            Designing Human-AI
            <br />
            <span className="text-accent-cyan">Systems</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed">
            I build interactive tools that enable humans and AI to explore
            complex problems together.
          </p>
          <a
            href="/ProsperChima_CV.pdf"
            download
            className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-lg text-sm font-medium bg-accent-cyan/15 text-accent-cyan hover:bg-accent-cyan/25 transition-colors duration-200"
          >
            <Download size={16} />
            Download CV
          </a>
        </motion.div>

        {/* Status Card + Quick Links */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SystemStatusCard />

          <div className="space-y-4">
            {quickLinks.map((link, i) => (
              <motion.div
                key={link.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.4 }}
              >
                <Link href={link.href} className="group block">
                  <div className="bg-surface border border-surface-border rounded-xl p-4 transition-all duration-300 hover:bg-surface-hover hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent-cyan/5">
                      <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${link.bgClass}`}>
                          <link.icon size={18} className={link.iconClass} />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-text-primary">
                            {link.title}
                          </h3>
                          <p className="text-xs text-text-secondary mt-0.5">
                            {link.description}
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        size={16}
                        className="text-text-secondary group-hover:text-accent-cyan group-hover:translate-x-1 transition-all duration-200 mt-1"
                      />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* How I Think */}
        <div className="mt-16">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xs font-mono uppercase tracking-widest text-accent-purple mb-4"
          >
            How I Think
          </motion.h2>
          <TerminalPanel />
        </div>
      </div>
    </PageTransition>
  );
}

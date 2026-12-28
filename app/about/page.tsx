"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { GraduationCap, Briefcase, Languages, Download, Users } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import Timeline from "@/components/Timeline";
import { leadership, timeline, workExperience } from "@/lib/data";

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="min-h-screen px-6 md:px-12 lg:px-16 py-12 lg:py-20 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-start gap-5 md:gap-8"
        >
          <div className="shrink-0">
            <Image
              src="/prosper-chima.png"
              alt="Prosper Ukoma Chima"
              width={160}
              height={160}
              priority
              className="w-24 h-24 md:w-40 md:h-40 rounded-xl object-cover border border-surface-border shadow-[0_0_24px_rgba(34,211,238,0.12)]"
            />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-text-primary tracking-tight">
              About
            </h1>
            <p className="mt-3 text-text-secondary max-w-xl">
              From building enterprise systems to researching how humans and AI
              can think together.
            </p>
          </div>
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-10 bg-surface border border-surface-border rounded-xl p-6 md:p-8"
        >
          <p className="text-text-secondary leading-relaxed">
            I&apos;m Prosper Ukoma Chima, a Computer Science graduate from the
            University of Bern (joint degree with the Universities of Neuchâtel
            and Fribourg) with experience in software engineering, IT systems,
            artificial intelligence, and human-centered technology. My work
            focuses on trustworthy and explainable AI, experimental evaluation
            of intelligent systems, natural language interfaces, and
            user-centered design.
          </p>
          <p className="text-text-secondary leading-relaxed mt-4">
            I have experience building enterprise and data-driven systems,
            complemented by academic projects exploring explainable AI,
            metamodeling, and human-AI interaction. My Master&apos;s research
            focused on enabling non-expert users to create and interact with
            formal models through natural language using large language models.
          </p>
          <p className="text-text-secondary leading-relaxed mt-4">
            I am passionate about developing and communicating technology
            solutions while contributing to research, innovation, and
            community-driven learning initiatives.
          </p>

          {/* Download CV */}
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="/ProsperChima_CV.pdf"
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-accent-cyan/10 text-accent-cyan hover:bg-accent-cyan/20 transition-colors duration-200"
            >
              <Download size={16} />
              Download Full CV
            </a>
            <a
              href="/Chima_Prosper_Master_Thesis.pdf"
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-accent-cyan/10 text-accent-cyan hover:bg-accent-cyan/20 transition-colors duration-200"
            >
              <Download size={16} />
              Download Master&apos;s Thesis
            </a>
          </div>
        </motion.div>

        {/* Education */}
        <div className="mt-16">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xs font-mono uppercase tracking-widest text-accent-cyan mb-6 flex items-center gap-2"
          >
            <GraduationCap size={14} />
            Education
          </motion.h2>
          <div className="space-y-4">
            {[
              {
                degree: "Master of Science in Computer Science",
                school: "University of Bern",
                period: "01/2023 – 10/2026",
                location: "Bern, Switzerland",
                detail:
                  "Joint degree with the Universities of Neuchâtel and Fribourg. 90 ECTS | Overall grade: 4.50/6 | Thesis grade: 5.00/6. Thesis: Enabling LLM-Based Interaction with a Metamodeling Platform via the Model Context Protocol, supervised by Prof. Dr. Hans-Georg Fill.",
              },
              {
                degree: "Bachelor of Technology in Information Technology",
                school: "Federal University of Technology Owerri (FUTO)",
                period: "02/2015 – 12/2021",
                location: "Owerri, Nigeria",
                detail:
                  "CGPA: 3.85/5 — Second Class Honours (Upper Division). Thesis: Development of a Call Center Solution for MSMEs",
              },
            ].map((edu, i) => (
              <motion.div
                key={edu.school}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.1, duration: 0.4 }}
                className="bg-surface border border-surface-border rounded-xl p-5"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1">
                  <div>
                    <h3 className="text-base font-semibold text-text-primary">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-accent-cyan">{edu.school}</p>
                  </div>
                  <div className="text-xs font-mono text-text-secondary shrink-0">
                    <div>{edu.period}</div>
                    <div>{edu.location}</div>
                  </div>
                </div>
                <p className="text-sm text-text-secondary mt-2 leading-relaxed">
                  {edu.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Leadership */}
        <div className="mt-16">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-mono uppercase tracking-widest text-accent-teal mb-6 flex items-center gap-2"
          >
            <Users size={14} />
            Leadership & Community
          </motion.h2>
          <div className="space-y-4">
            {leadership.map((role, i) => (
              <motion.div
                key={role.company}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="bg-surface border border-surface-border rounded-xl p-5"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1">
                  <div>
                    <h3 className="text-base font-semibold text-text-primary">
                      {role.title}
                    </h3>
                    <p className="text-sm text-accent-teal">{role.company}</p>
                  </div>
                  <div className="text-xs font-mono text-text-secondary shrink-0">
                    <div>{role.period}</div>
                    <div>{role.location}</div>
                  </div>
                </div>
                <ul className="mt-3 space-y-1.5">
                  {role.points.map((point, j) => (
                    <li
                      key={j}
                      className="text-sm text-text-secondary leading-relaxed flex gap-2"
                    >
                      <span className="text-accent-teal mt-1.5 shrink-0">
                        &bull;
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Work Experience */}
        <div className="mt-16">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-mono uppercase tracking-widest text-accent-purple mb-6 flex items-center gap-2"
          >
            <Briefcase size={14} />
            Work Experience
          </motion.h2>
          <div className="space-y-4">
            {workExperience.map((job, i) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="bg-surface border border-surface-border rounded-xl p-5"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1">
                  <div>
                    <h3 className="text-base font-semibold text-text-primary">
                      {job.title}
                    </h3>
                    <p className="text-sm text-accent-purple">{job.company}</p>
                  </div>
                  <div className="text-xs font-mono text-text-secondary shrink-0">
                    <div>{job.period}</div>
                    <div>{job.location}</div>
                  </div>
                </div>
                <ul className="mt-3 space-y-1.5">
                  {job.points.map((point, j) => (
                    <li
                      key={j}
                      className="text-sm text-text-secondary leading-relaxed flex gap-2"
                    >
                      <span className="text-accent-purple mt-1.5 shrink-0">
                        &bull;
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className="mt-16">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-mono uppercase tracking-widest text-accent-teal mb-6 flex items-center gap-2"
          >
            <Languages size={14} />
            Language Skills
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-surface border border-surface-border rounded-xl p-5"
            >
              <h3 className="text-base font-semibold text-text-primary">
                English
              </h3>
              <p className="text-sm text-accent-teal mt-1">Native speaker</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-surface border border-surface-border rounded-xl p-5"
            >
              <h3 className="text-base font-semibold text-text-primary">
                French
              </h3>
              <p className="text-sm text-accent-teal mt-1">B2</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-surface border border-surface-border rounded-xl p-5"
            >
              <h3 className="text-base font-semibold text-text-primary">
                German
              </h3>
              <p className="text-sm text-accent-teal mt-1">
                Basic; willing to improve
              </p>
            </motion.div>
          </div>
        </div>

        {/* Journey Timeline */}
        <div className="mt-16">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-mono uppercase tracking-widest text-accent-cyan mb-8"
          >
            Journey
          </motion.h2>
          <Timeline entries={timeline} />
        </div>
      </div>
    </PageTransition>
  );
}

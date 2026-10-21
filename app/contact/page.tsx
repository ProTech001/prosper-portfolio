"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Send, CheckCircle } from "lucide-react";
import PageTransition from "@/components/PageTransition";

function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const contactLinks = [
  {
    label: "Email",
    value: "chimaprosperukoma@gmail.com",
    href: "mailto:chimaprosperukoma@gmail.com",
    icon: Mail,
    description: "Best for detailed inquiries and collaborations",
  },
  {
    label: "GitHub",
    value: "github.com/ProTech001",
    href: "https://github.com/ProTech001",
    icon: GithubIcon,
    description: "Check out my open source projects and code",
  },
  {
    label: "LinkedIn",
    value: "Prosper Chima",
    href: "https://www.linkedin.com/in/prosper-chima-b33779173/",
    icon: LinkedinIcon,
    description: "Connect professionally and see my experience",
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <PageTransition>
      <div className="min-h-screen px-6 md:px-12 lg:px-16 py-12 lg:py-20 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary tracking-tight">
            Contact
          </h1>
          <p className="mt-3 text-text-secondary max-w-xl">
            Interested in collaboration, research, or just want to talk about
            human-AI systems? Reach out.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Links */}
          <div className="space-y-4">
            {contactLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.4 }}
                className="group block bg-surface border border-surface-border rounded-xl p-5 transition-all duration-300 hover:bg-surface-hover hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent-cyan/5 hover:border-accent-cyan/20"
              >
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-accent-cyan/10 group-hover:bg-accent-cyan/20 transition-colors">
                    <link.icon size={20} className="text-accent-cyan" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-text-primary">
                      {link.label}
                    </h3>
                    <p className="text-sm text-accent-cyan mt-0.5 font-mono">
                      {link.value}
                    </p>
                    <p className="text-xs text-text-secondary mt-1">
                      {link.description}
                    </p>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Message Form via FormSubmit */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="bg-surface border border-surface-border rounded-xl p-6"
          >
            <h3 className="text-xs font-mono uppercase tracking-widest text-accent-purple mb-5">
              Send a Message
            </h3>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle size={48} className="text-accent-teal mb-4" />
                <h4 className="text-lg font-semibold text-text-primary">
                  Message Sent
                </h4>
                <p className="text-sm text-text-secondary mt-2">
                  Thank you for reaching out. I&apos;ll get back to you soon.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-sm text-accent-cyan hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                action="https://formsubmit.co/chimaprosperukoma@gmail.com"
                method="POST"
                onSubmit={() => {
                  setTimeout(() => setSubmitted(true), 100);
                }}
                className="space-y-4"
              >
                {/* FormSubmit configuration */}
                <input type="hidden" name="_captcha" value="false" />
                <input
                  type="hidden"
                  name="_next"
                  value={
                    typeof window !== "undefined"
                      ? `${window.location.origin}/contact`
                      : ""
                  }
                />
                <input
                  type="hidden"
                  name="_subject"
                  value="Portfolio Contact Message"
                />
                <input type="text" name="_honey" className="hidden" />

                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-mono text-text-secondary mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full bg-bg-primary border border-surface-border rounded-lg px-4 py-2.5 text-sm text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-accent-cyan focus:shadow-[0_0_0_1px_rgba(34,211,238,0.3)] transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-mono text-text-secondary mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full bg-bg-primary border border-surface-border rounded-lg px-4 py-2.5 text-sm text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-accent-cyan focus:shadow-[0_0_0_1px_rgba(34,211,238,0.3)] transition-all"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-mono text-text-secondary mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="w-full bg-bg-primary border border-surface-border rounded-lg px-4 py-2.5 text-sm text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-accent-cyan focus:shadow-[0_0_0_1px_rgba(34,211,238,0.3)] transition-all resize-none"
                    placeholder="What would you like to discuss?"
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-accent-cyan/15 hover:bg-accent-cyan/25 text-accent-cyan font-medium text-sm px-5 py-2.5 rounded-lg transition-colors duration-200"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface TerminalLine {
  type: "prompt" | "output" | "info" | "json" | "blank";
  text?: string;
  label?: string;
  value?: string;
  key?: string;
}

const LINES: TerminalLine[] = [
  { type: "prompt", text: "neofetch --brief" },
  { type: "blank" },
  { type: "info", label: "OS     ", value: "Arch Linux x86_64" },
  { type: "info", label: "Shell  ", value: "zsh + starship" },
  { type: "info", label: "WM     ", value: "Hyprland / i3" },
  { type: "info", label: "Editor ", value: "Neovim (btw)" },
  { type: "blank" },
  { type: "prompt", text: "cat skills.json" },
  { type: "output", text: "{" },
  {
    type: "json",
    key: '  "languages"',
    value: '["Python", "TypeScript", "C++", "Bash"]',
  },
  {
    type: "json",
    key: '  "tools"',
    value: '["Arch Linux", "Git", "Docker", "Claude Code"]',
  },
  {
    type: "json",
    key: '  "interests"',
    value: '["Cybersecurity", "Automation", "Minecraft Create Mod"]',
  },
  { type: "output", text: "}" },
  { type: "blank" },
  { type: "prompt", text: "echo $AVAILABILITY" },
  {
    type: "output",
    text: "Abierto a colaboraciones y proyectos freelance ✓",
  },
  { type: "blank" },
  { type: "prompt", text: "" },
];

const LINE_DELAY_MS = 80;

export function TerminalAbout() {
  const [visibleCount, setVisibleCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    if (visibleCount >= LINES.length) return;

    const timer = setTimeout(() => {
      setVisibleCount((c) => c + 1);
    }, LINE_DELAY_MS);

    return () => clearTimeout(timer);
  }, [hasStarted, visibleCount]);

  useEffect(() => {
    if (visibleCount > 0) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [visibleCount]);

  return (
    <section id="about" ref={sectionRef} className="py-28 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="font-mono text-[#22d3ee] text-xs tracking-[0.25em] uppercase mb-3">
            // about
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            whoami
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl overflow-hidden"
          style={{ border: "1px solid rgba(255,255,255,0.08)" }}
        >
          {/* Terminal title bar */}
          <div
            className="flex items-center gap-2 px-4 py-3"
            style={{
              background: "rgba(255,255,255,0.04)",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 font-mono text-xs text-[#4a5568]">
              erick@arch ~ — zsh
            </span>
          </div>

          {/* Terminal body */}
          <div
            className="p-5 md:p-6 font-mono text-sm min-h-[340px] max-h-[480px] overflow-y-auto"
            style={{ background: "#080808" }}
          >
            {LINES.slice(0, visibleCount).map((line, i) => (
              <div key={i} className="leading-6">
                {line.type === "blank" && <div className="h-3" />}

                {line.type === "prompt" && (
                  <div className="flex items-center gap-1">
                    <span style={{ color: "#22d3ee" }}>erick@arch</span>
                    <span className="text-[#64748b]">:</span>
                    <span style={{ color: "#a855f7" }}>~</span>
                    <span className="text-[#64748b]">$</span>
                    {line.text && (
                      <span className="ml-2 text-[#e2e8f0]">{line.text}</span>
                    )}
                    {/* Blinking cursor on last prompt line */}
                    {!line.text && i === visibleCount - 1 && (
                      <span
                        className="ml-1 inline-block w-2 h-4"
                        style={{
                          background: "#22d3ee",
                          animation: "pulse 1.1s step-end infinite",
                        }}
                      />
                    )}
                  </div>
                )}

                {line.type === "output" && (
                  <div className="ml-0 text-[#94a3b8]">{line.text}</div>
                )}

                {line.type === "info" && (
                  <div className="flex gap-2">
                    <span style={{ color: "#22d3ee" }}>{line.label}</span>
                    <span className="text-[#64748b]">│</span>
                    <span className="text-[#e2e8f0]">{line.value}</span>
                  </div>
                )}

                {line.type === "json" && (
                  <div className="ml-2">
                    <span style={{ color: "#a855f7" }}>{line.key}</span>
                    <span className="text-[#64748b]">: </span>
                    <span style={{ color: "#4ade80" }}>{line.value}</span>
                  </div>
                )}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

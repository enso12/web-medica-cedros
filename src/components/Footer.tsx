"use client";

import { Code2, Mail, Briefcase } from "lucide-react";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/erick-omg",
    icon: Code2,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/erick-omg",
    icon: Briefcase,
  },
  {
    label: "Email",
    href: "mailto:erickvazflores@gmail.com",
    icon: Mail,
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Separator */}
        <div
          className="h-px mb-12"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(34,211,238,0.25), transparent)",
          }}
        />

        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left — branding */}
          <div className="text-center md:text-left">
            <p className="font-black text-white text-xl tracking-tight">
              ERICK<span style={{ color: "#22d3ee" }}>.</span>
            </p>
            <p className="font-mono text-xs text-[#4a5568] mt-1">
              Toluca, Estado de México
            </p>
          </div>

          {/* Center — socials */}
          <div className="flex items-center gap-6">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center gap-2 font-mono text-xs text-[#64748b] hover:text-white transition-colors duration-200 group"
              >
                <Icon className="w-4 h-4 group-hover:text-[#22d3ee] transition-colors duration-200" />
                {label}
              </a>
            ))}
          </div>

          {/* Right — credits */}
          <p className="font-mono text-xs text-[#4a5568] text-center md:text-right">
            Construido con Next.js & ☕
            <br />
            <span className="text-[#2d3748]">© {year} ERICK OMG</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

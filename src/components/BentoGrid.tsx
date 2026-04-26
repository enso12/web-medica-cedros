"use client";

import { motion } from "framer-motion";
import { Car, Code2, Coffee, ExternalLink, Globe, Shield, Zap, Dumbbell } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
  accent: string;
  github: string | null;
  demo: string | null;
  status: string;
  colSpan: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Papillon Bistro & Crepas",
    description:
      "Rediseño digital para una marca gastronómica con 15+ años de tradición. Optimización de conversión y menú interactivo.",
    tags: ["Next.js", "Framer Motion", "French-Bistro UX", "SEO Local"],
    icon: Coffee,
    accent: "#b8955a",
    github: "https://github.com/enso12/web-papillon-toluca",
    demo: "/papillon",
    status: "Live",
    colSpan: "col-span-1 md:col-span-2",
  },
  {
    id: 2,
    title: "Supercharged Fitness Center",
    description:
      "Landing page completa para gym local en Toluca. Hero con efectos neón, bento de servicios, testimonios, pricing, JSON-LD para SEO local y auditoría de seguridad como sello de autor.",
    tags: ["Next.js", "Framer Motion", "SEO Local", "Ingeniería & Seguridad"],
    icon: Dumbbell,
    accent: "#a3e635",
    github: "https://github.com/enso12/portfolio-erick-omg",
    demo: "/supercharged",
    status: "Live",
    colSpan: "col-span-1",
  },
  {
    id: 3,
    title: "Autolavado Marco — Digital Experience",
    description:
      "Plataforma de servicios automotrices con optimización de carga y SEO local. Detailing UX, FAQ con accordion, mapa embebido, JSON-LD AutoWash y archivo security-check.json.",
    tags: ["Next.js", "Tailwind", "Detailing UX", "SEO Local"],
    icon: Car,
    accent: "#38bdf8",
    github: "https://github.com/enso12/portfolio-erick-omg",
    demo: "/autolavado",
    status: "Live",
    colSpan: "col-span-1 md:col-span-3",
  },
  {
    id: 4,
    title: "Proyecto de Automatización",
    description:
      "Scripts de automatización para flujos de trabajo técnicos. Integración con APIs externas y manejo de tareas recurrentes con Python y Bash.",
    tags: ["Python", "Bash", "Docker"],
    icon: Zap,
    accent: "#a855f7",
    github: "https://github.com/enso12",
    demo: null,
    status: "In Progress",
    colSpan: "col-span-1",
  },
  {
    id: 5,
    title: "Script de Seguridad",
    description:
      "Herramienta de análisis para auditorías básicas de red en entornos de laboratorio. Reconocimiento pasivo y generación de reportes de superficie de ataque.",
    tags: ["Python", "Nmap", "Linux", "Networking"],
    icon: Shield,
    accent: "#4ade80",
    github: "https://github.com/enso12",
    demo: null,
    status: "Research",
    colSpan: "col-span-1 md:col-span-2",
  },
  {
    id: 6,
    title: "Web de Negocio Local",
    description:
      "Landing page moderna para negocio local. Diseño responsive, formulario de contacto funcional, SEO optimizado y métricas de conversión. Entregada con deploy en Vercel.",
    tags: ["Next.js", "Tailwind CSS", "TypeScript"],
    icon: Globe,
    accent: "#22d3ee",
    github: "https://github.com/enso12",
    demo: null,
    status: "Template",
    colSpan: "col-span-1",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55, ease: "easeOut" as const },
  }),
};

export function BentoGrid() {
  return (
    <section id="projects" className="py-28 px-4">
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
            // projects
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            Lo que he construido
          </h2>
          <p className="text-[#64748b] mt-3 text-sm font-mono">
            git log --oneline --pretty=format:&quot;%s&quot;
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.id}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className={`group relative ${project.colSpan} rounded-2xl overflow-hidden`}
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  transition: "border-color 0.3s, background 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.025)";
                }}
              >
                {/* Accent glow top-right */}
                <div
                  className="absolute -top-8 -right-8 w-48 h-48 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: project.accent }}
                />

                <div className="relative p-6 h-full flex flex-col">
                  {/* Header row */}
                  <div className="flex items-start justify-between mb-5">
                    <div
                      className="p-2.5 rounded-xl"
                      style={{
                        background: `${project.accent}18`,
                        border: `1px solid ${project.accent}28`,
                      }}
                    >
                      <Icon className="w-5 h-5" style={{ color: project.accent }} />
                    </div>
                    <span
                      className="text-[11px] font-mono px-2.5 py-1 rounded-full"
                      style={{
                        color: project.accent,
                        background: `${project.accent}12`,
                        border: `1px solid ${project.accent}22`,
                      }}
                    >
                      {project.status}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-white mb-2 tracking-tight">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#64748b] text-sm leading-relaxed mb-5 flex-1">
                    {project.description}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono text-[#94a3b8] px-2 py-0.5 rounded"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.08)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-mono text-[#64748b] hover:text-white transition-colors duration-200"
                      >
                        <Code2 className="w-3.5 h-3.5" />
                        GitHub
                      </a>
                    )}
                    {project.demo && (
                      <Link
                        href={project.demo}
                        className="flex items-center gap-1.5 text-xs font-mono text-[#64748b] hover:text-white transition-colors duration-200"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Demo
                      </Link>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

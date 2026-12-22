"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Globe,
  Layers,
  Sparkles,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/src/data/portfolio";

type FilterKey = "all" | "github-pages" | "produccion" | "arquitectura";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Todos" },
  { key: "github-pages", label: "GitHub Pages (En vivo)" },
  { key: "produccion", label: "Producción & Microservicios" },
  { key: "arquitectura", label: "Arquitectura & Open Source" },
];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const githubPagesProjects = PROJECTS.filter((p) => p.category === "github-pages");
  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const countFor = (key: FilterKey) =>
    key === "all"
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.category === key).length;

  return (
    <section
      id="proyectos"
      className="border-t border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-slate-950 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              <Layers className="h-3.5 w-3.5" /> Portafolio & Repositorios
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Proyectos en Producción y GitHub Pages
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
              Acceso directo a mis aplicaciones desplegadas en{" "}
              <strong className="font-semibold text-slate-800 dark:text-slate-200">
                GitHub Pages
              </strong>
              , Vercel, Render y producción real, junto a cada repositorio en GitHub.
            </p>
          </div>
          <a
            href="https://github.com/YURIVIVIANAOCAMPO?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 md:self-auto"
          >
            <Github className="h-4 w-4" />
            <span>Ver los 24 repos en GitHub</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-70" />
          </a>
        </div>

        {/* Quick GitHub Pages Live Links Strip */}
        <div className="mt-8 rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/20 sm:p-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
            <Globe className="h-4 w-4" />
            <span>Accesos directos — Demos activas en GitHub Pages</span>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {githubPagesProjects.map((project) => (
              <a
                key={project.id}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2 rounded-xl border border-emerald-200/80 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 shadow-sm hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:text-emerald-300 transition-all"
              >
                <span className="truncate">{project.title.split(" — ")[0]}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-emerald-600 transition-transform group-hover:translate-x-0.5 dark:text-emerald-400" />
              </a>
            ))}
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Filtrar proyectos">
          {FILTERS.map((filter) => {
            const active = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter.key)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                  active
                    ? "bg-slate-900 text-white shadow-sm dark:bg-emerald-600"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-xs ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                  }`}
                >
                  {countFor(filter.key)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Responsive Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.2) }}
      className="group min-w-0 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-emerald-700/80"
    >
      {/* Visual Preview */}
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-gradient-to-br ${project.accentGradient} dark:border-slate-800`}
      >
        {project.image && !imgError ? (
          <img
            src={project.image}
            alt={`Vista previa de ${project.title}`}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-emerald-700 shadow-sm dark:bg-slate-900/80 dark:text-emerald-400">
              <Sparkles className="h-6 w-6" />
            </span>
            <p className="mt-3 font-display text-sm font-bold text-slate-800 dark:text-slate-100">
              {project.title}
            </p>
            <p className="mt-1 font-mono text-xs text-slate-600 dark:text-slate-400">
              {project.subtitle}
            </p>
          </div>
        )}

        {/* Top badges */}
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-sm backdrop-blur-md ${
              project.category === "github-pages"
                ? "bg-emerald-600/95 text-white"
                : "bg-slate-900/85 text-white dark:bg-slate-950/90"
            }`}
          >
            {project.category === "github-pages" && (
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-200" />
            )}
            {project.badge}
          </span>
        </div>

        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700 shadow-sm dark:bg-slate-900/90 dark:text-slate-300">
          {project.year}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
          {project.subtitle}
        </p>
        <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.description}
        </p>

        {/* Highlights */}
        <ul className="mt-4 space-y-1.5">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400"
            >
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Stack */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{project.liveLabel ?? "Ver Demo"}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}

          {project.extraUrl && (
            <a
              href={project.extraUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"
            >
              <span>{project.extraLabel}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors ${
              !project.liveUrl ? "flex-1" : ""
            }`}
          >
            <Github className="h-3.5 w-3.5" />
            <span>{project.repoSecondaryUrl ? "Frontend" : "Código"}</span>
          </a>

          {project.repoSecondaryUrl && (
            <a
              href={project.repoSecondaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Backend</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

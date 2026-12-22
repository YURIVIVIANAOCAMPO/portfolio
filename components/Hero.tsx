"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Terminal,
  Briefcase,
} from "lucide-react";
import { PROFILE } from "@/src/data/portfolio";

const CORE_PILLS = [
  "Java & Spring Boot",
  "Vue.js 3",
  "React & Next.js",
  "TypeScript",
  "Python (Django/FastAPI)",
  "Arquitectura Hexagonal",
  "Microservicios",
  "PostgreSQL & Docker",
];

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-grid-pattern">
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl dark:bg-emerald-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Senior Full Stack Engineer en LinkTIC</span>
              <span className="text-emerald-400">•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" /> Bogotá, CO
              </span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              {PROFILE.name}
            </h1>

            <p className="mt-3 font-mono text-sm font-medium text-emerald-700 dark:text-emerald-400 sm:text-base">
              {PROFILE.tagline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {PROFILE.bio}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#proyectos"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 transition-colors"
              >
                <span>Ver repos y demos en vivo</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.cvUrl}
                download="CV_Viviana_Ocampo_Full_Stack.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>Descargar CV</span>
              </a>

              <div className="flex items-center gap-2 sm:ml-1">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Perfil de GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Perfil de LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right column: Engineering Summary Card */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900/90 sm:p-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-emerald-400 dark:bg-emerald-950">
                    <Terminal className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Perfil Técnico Actual
                    </p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      Ingeniera de Sistemas · 2026
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  <Sparkles className="h-3 w-3" /> Activa
                </span>
              </div>

              {/* Metrics Grid */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                {PROFILE.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
                  >
                    <p className="font-display text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Current role highlight */}
              <div className="mt-5 rounded-xl border border-emerald-200/70 bg-emerald-50/60 p-3.5 dark:border-emerald-900/70 dark:bg-emerald-950/30">
                <div className="flex items-start gap-2.5">
                  <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    <strong className="font-semibold text-slate-900 dark:text-white">
                      Enfoque actual:
                    </strong>{" "}
                    Proyecto del sector asegurador en <strong>LinkTIC</strong> usando{" "}
                    <strong>Java, Spring Boot, Vue.js</strong> y arquitectura hexagonal (scaffold Bancolombia).
                  </p>
                </div>
              </div>

              {/* Core stack pills */}
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Stack Principal
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {CORE_PILLS.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

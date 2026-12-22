"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/src/data/portfolio";

export default function ExperienceSection() {
  const featured = EXPERIENCES.filter((e) => e.featured);
  const earlier = EXPERIENCES.filter((e) => !e.featured);

  return (
    <section
      id="experiencia"
      className="border-t border-slate-200/80 bg-slate-50 py-16 dark:border-slate-800/80 dark:bg-slate-900/40 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            <Briefcase className="h-3.5 w-3.5" /> Trayectoria Profesional
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Experiencia Actual
          </h2>
          <p className="mt-2.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
            Evolución desde automatización de procesos hasta liderazgo técnico en arquitectura hexagonal, microservicios y plataformas web empresariales.
          </p>
        </div>

        {/* Main Timeline (4 featured engineering roles) */}
        <div className="mt-10 space-y-6">
          {featured.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.3 }}
              className={`min-w-0 rounded-2xl border p-5 transition-all sm:p-6 ${
                exp.current
                  ? "border-emerald-300 bg-white shadow-md shadow-emerald-900/5 dark:border-emerald-700/80 dark:bg-slate-900"
                  : "border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
              }`}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                      {exp.role}
                    </h3>
                    {exp.current && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Actualidad
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-base font-semibold text-emerald-700 dark:text-emerald-400">
                    {exp.company}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 text-xs text-slate-600 dark:text-slate-400 sm:flex-col sm:items-end sm:gap-1">
                  <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {exp.summary}
              </p>

              <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {exp.achievements.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-slate-800">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Earlier Experience (Docencia, TI, Infraestructura) */}
        <div className="mt-10">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
            Experiencia complementaria y docencia (2021 – 2023)
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {earlier.map((exp) => (
              <div
                key={exp.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70"
              >
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {exp.period}
                </span>
                <h4 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-white">
                  {exp.role}
                </h4>
                <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  {exp.company}
                </p>
                <p className="mt-2.5 flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {exp.achievements[0]}
                </p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {exp.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

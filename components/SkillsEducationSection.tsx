"use client";

import { motion } from "framer-motion";
import {
  Award,
  Cloud,
  Cpu,
  Database,
  GraduationCap,
  Layout,
  Server,
} from "lucide-react";
import { CERTIFICATIONS, EDUCATION, SKILL_GROUPS } from "@/src/data/portfolio";

const ICON_MAP = {
  server: Server,
  layout: Layout,
  database: Database,
  cloud: Cloud,
};

export default function SkillsEducationSection() {
  return (
    <>
      {/* Skills */}
      <section
        id="habilidades"
        className="border-t border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-slate-950 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            <Cpu className="h-3.5 w-3.5" /> Stack Tecnológico
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Habilidades Técnicas
          </h2>
          <p className="mt-2.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
            Dominio integral del ciclo de vida del software: diseño de APIs, microservicios, interfaces responsivas y despliegue en la nube.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group, i) => {
              const Icon = ICON_MAP[group.iconKey];
              return (
                <motion.div
                  key={group.title}
                  initial={false}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.3 }}
                  className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/80"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-slate-900 dark:text-white">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {group.subtitle}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-950 dark:text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section
        id="educacion"
        className="border-t border-slate-200/80 bg-slate-50 py-16 dark:border-slate-800/80 dark:bg-slate-900/40 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Education */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                <GraduationCap className="h-4 w-4" /> Formación Académica
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Educación
              </h2>
              <div className="mt-6 space-y-4">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                        {edu.status}
                      </span>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {edu.period}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                <Award className="h-4 w-4" /> Actualización Continua
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Certificaciones
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div>
                      <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {cert.year}
                      </span>
                      <h3 className="mt-3 font-display text-base font-bold leading-snug text-slate-900 dark:text-white">
                        {cert.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {cert.issuer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

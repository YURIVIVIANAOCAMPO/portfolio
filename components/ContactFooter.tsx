"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { PROFILE } from "@/src/data/portfolio";

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contacto"
      className="border-t border-slate-200/80 bg-white pt-16 pb-10 dark:border-slate-800/80 dark:bg-slate-950 sm:pt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white shadow-xl dark:border-slate-800 dark:bg-slate-900 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                Contacto Directo · Remoto / Híbrido
              </span>
              <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                Construyamos software escalable juntos.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Disponible para oportunidades Senior Full Stack, consultoría de arquitectura y proyectos estratégicos en Java, Spring Boot, Vue.js, React, Next.js y Python.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Escribir por WhatsApp</span>
                </a>
                <a
                  href={PROFILE.cvUrl}
                  download="CV_Viviana_Ocampo_Full_Stack.pdf"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>Descargar CV (PDF)</span>
                </a>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-emerald-400" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Correo electrónico</p>
                    <p className="truncate text-sm font-semibold text-white">
                      {PROFILE.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" /> Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copiar
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                <Phone className="h-5 w-5 shrink-0 text-emerald-400" />
                <div>
                  <p className="text-xs text-slate-400">Teléfono / WhatsApp</p>
                  <p className="text-sm font-semibold text-white">{PROFILE.phone}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-sm font-semibold text-white hover:border-emerald-500/60 hover:text-emerald-300 transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-sm font-semibold text-white hover:border-emerald-500/60 hover:text-emerald-300 transition-colors"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row">
          <p>© 2026 {PROFILE.name}. Todos los derechos reservados.</p>
          <p className="font-mono">Next.js · TypeScript · Tailwind CSS · 100% Responsive</p>
        </div>
      </div>
    </footer>
  );
}

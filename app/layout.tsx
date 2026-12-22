import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://yurivivianaocampo.github.io/portfolio/"),
  title: {
    default: "Viviana Ocampo Baracaldo | Senior Full Stack Engineer",
    template: "%s | Viviana Ocampo",
  },
  description:
    "Desarrolladora Full Stack Senior especializada en Java, Spring Boot, Vue.js, React, Next.js y Python. Arquitectura hexagonal, microservicios y aplicaciones escalables en producción.",
  keywords: [
    "Viviana Ocampo Baracaldo",
    "Senior Full Stack Engineer",
    "Java",
    "Spring Boot",
    "Vue.js",
    "React",
    "Next.js",
    "Python",
    "Arquitectura Hexagonal",
    "Microservicios",
    "Microfrontends",
    "Desarrollo de Software Colombia",
  ],
  authors: [{ name: "Viviana Ocampo Baracaldo" }],
  creator: "Viviana Ocampo Baracaldo",
  openGraph: {
    title: "Viviana Ocampo Baracaldo | Senior Full Stack Engineer",
    description:
      "Portafolio profesional: experiencia actual, arquitectura de microservicios y proyectos desplegados en vivo en GitHub Pages, Vercel y AWS.",
    url: "/",
    siteName: "Viviana Ocampo Portfolio",
    images: [
      {
        url: "/porfolio.png",
        width: 1200,
        height: 630,
        alt: "Portafolio profesional de Viviana Ocampo Baracaldo",
      },
    ],
    locale: "es_CO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Viviana Ocampo | Senior Full Stack Engineer",
    description: "Java · Spring Boot · Vue.js · React · Next.js · Python",
    images: ["/porfolio.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Viviana Ocampo Baracaldo",
  url: "https://yurivivianaocampo.github.io/portfolio/",
  jobTitle: "Senior Full Stack Engineer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bogotá",
    addressCountry: "CO",
  },
  sameAs: [
    "https://www.linkedin.com/in/viviana-ocampo-baracaldo-a1581785",
    "https://github.com/YURIVIVIANAOCAMPO",
  ],
  knowsAbout: [
    "Java",
    "Spring Boot",
    "Vue.js",
    "React",
    "Next.js",
    "Python",
    "Hexagonal Architecture",
    "Microservices",
    "PostgreSQL",
    "Docker",
  ],
};

const themeScript = `
(function() {
  try {
    var saved = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased selection:bg-emerald-500/20 selection:text-emerald-700 dark:selection:text-emerald-300">
        {children}
      </body>
    </html>
  );
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: "github-pages" | "produccion" | "arquitectura";
  badge: string;
  description: string;
  highlights: string[];
  stack: string[];
  image?: string;
  accentGradient: string;
  liveUrl?: string;
  liveLabel?: string;
  extraUrl?: string;
  extraLabel?: string;
  repoUrl: string;
  repoSecondaryUrl?: string;
  year: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  current?: boolean;
  featured?: boolean;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  iconKey: "server" | "layout" | "database" | "cloud";
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  status: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

const BASE_PATH = process.env.NODE_ENV === "production" ? "/portfolio" : "";
export const withBasePath = (path: string) => `${BASE_PATH}${path}`;

export const PROFILE = {
  name: "Viviana Ocampo Baracaldo",
  shortName: "Viviana Ocampo",
  role: "Senior Full Stack Engineer",
  tagline: "Java · Spring Boot · Vue.js · React · Next.js · Python",
  location: "Bogotá, Colombia · Remoto / Híbrido",
  email: "ingyury260@gmail.com",
  phone: "+57 317 408 9448",
  whatsappUrl: "https://wa.me/573174089448?text=Hola%20Viviana%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20conversar%20contigo.",
  linkedinUrl: "https://www.linkedin.com/in/viviana-ocampo-baracaldo-a1581785",
  githubUrl: "https://github.com/YURIVIVIANAOCAMPO",
  githubUsername: "YURIVIVIANAOCAMPO",
  cvUrl: withBasePath("/CV_Viviana_Ocampo_Full_Stack.pdf"),
  bio: "Desarrolladora Full Stack Senior con más de 3 años de experiencia diseñando y desplegando aplicaciones empresariales para los sectores asegurador, salud y comercio digital. Comencé en 2019 automatizando procesos con macros de Excel y hoy lidero soluciones con Java, Spring Boot, Vue.js, React, Next.js y Python aplicando arquitectura hexagonal, microservicios y microfrontends.",
  metrics: [
    { value: "+3 años", label: "Experiencia Full Stack" },
    { value: "24+", label: "Repositorios en GitHub" },
    { value: "5", label: "Demos en GitHub Pages" },
    { value: "9+", label: "Proyectos desplegados" },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "turnoseguro-salud-pmv",
    title: "TurnoSeguro Salud — PMV",
    subtitle: "HealthTech · FastAPI & Seguridad",
    category: "github-pages",
    badge: "GitHub Pages · En vivo",
    description:
      "Producto Mínimo Viable de ingeniería para la asignación segura de citas médicas en IPS ambulatorias, consultorios y laboratorios clínicos, con demo interactiva pública y trazabilidad criptográfica.",
    highlights: [
      "Backend en FastAPI + SQLite WAL con 22 pruebas automatizadas",
      "Integridad de registros con Web Crypto SHA-256 y accesibilidad WCAG 2.1 AA",
      "Despliegue continuo automático en GitHub Pages vía GitHub Actions",
    ],
    stack: ["Python", "FastAPI", "SQLite WAL", "Web Crypto", "GitHub Pages"],
    image: withBasePath("/projects/turnoseguro-salud-pmv.png"),
    accentGradient: "from-emerald-500/20 via-teal-500/10 to-cyan-500/20",
    liveUrl: "https://yurivivianaocampo.github.io/turnoseguro-salud-pmv/",
    liveLabel: "Abrir GitHub Pages",
    repoUrl: "https://github.com/YURIVIVIANAOCAMPO/turnoseguro-salud-pmv",
    year: "Dic 2026",
  },
  {
    id: "om-grooming",
    title: "OM Grooming",
    subtitle: "Next.js · Reservas & Conversión",
    category: "github-pages",
    badge: "GitHub Pages · En vivo",
    description:
      "Plataforma web de alta conversión para grooming canino a domicilio, diseñada en Next.js con identidad visual a medida, enfoque SEO/SEM y sistema interactivo de agenda con control de cupos diarios.",
    highlights: [
      "Calendario mensual interactivo con bloqueo automático al completar 3 servicios/día",
      "Panel de gestión de citas demo con persistencia local y turnos configurables",
      "Diseño 100 % responsive optimizado para captación desde dispositivos móviles",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "SEO/SEM", "GitHub Pages"],
    image: withBasePath("/projects/om-grooming.png"),
    accentGradient: "from-green-600/20 via-emerald-500/10 to-amber-500/20",
    liveUrl: "https://yurivivianaocampo.github.io/om-grooming/",
    liveLabel: "Abrir GitHub Pages",
    repoUrl: "https://github.com/YURIVIVIANAOCAMPO/om-grooming",
    year: "Dic 2026",
  },
  {
    id: "geocartera",
    title: "GeoCartera SaaS",
    subtitle: "Vue.js 3 · Plataforma Multi-Tenant",
    category: "github-pages",
    badge: "GitHub Pages · En vivo",
    description:
      "Plataforma Cloud SaaS Multi-Tenant construida con Vue.js 3, Vite y Tailwind CSS con modo offline, verificación GPS de 50m, roles (SuperAdmin, Empresa, Cobrador Móvil) e interfaz bilingüe ES/PT.",
    highlights: [
      "Arquitectura 100 % basada en componentes Vue 3 (SFC), Vite y soporte offline",
      "Perfiles interactivos con verificación GPS (50 m), arqueo de cajas y llaves OTP",
      "Interfaz bilingüe Español/Portugués desplegada en vivo en GitHub Pages",
    ],
    stack: ["Vue.js 3", "Vite", "Tailwind CSS", "Multi-Tenant SaaS", "GitHub Pages"],
    image: withBasePath("/projects/geocartera.png"),
    accentGradient: "from-emerald-500/20 via-sky-500/10 to-indigo-500/20",
    liveUrl: "https://yurivivianaocampo.github.io/geocartera/",
    liveLabel: "Abrir GitHub Pages",
    repoUrl: "https://github.com/YURIVIVIANAOCAMPO/geocartera",
    year: "Nov 2026",
  },
  {
    id: "fitcoach-whitelabel-saas",
    title: "PTcoach Pro — White-Label SaaS",
    subtitle: "React 19 · SaaS Marca Blanca",
    category: "github-pages",
    badge: "GitHub Pages · En vivo",
    description:
      "Plataforma SaaS marca blanca para entrenadores personales con motor nativo de contratos de datos XML en cliente, personalización visual de marca, modo demo y pipeline de integración continua.",
    highlights: [
      "Motor nativo XML del lado del cliente con importación/exportación estructurada",
      "Personalización white-label y experiencia interactiva sin fricción",
      "Pipeline CI con GitHub Actions y despliegue automático en GitHub Pages",
    ],
    stack: ["React 19", "TypeScript", "Vite", "XML Data Engine", "GitHub Pages"],
    image: withBasePath("/projects/fitcoach-whitelabel-saas.png"),
    accentGradient: "from-blue-600/20 via-indigo-500/10 to-violet-500/20",
    liveUrl: "https://yurivivianaocampo.github.io/fitcoach-whitelabel-saas/",
    liveLabel: "Abrir GitHub Pages",
    repoUrl: "https://github.com/YURIVIVIANAOCAMPO/fitcoach-whitelabel-saas",
    year: "Oct 2026",
  },
  {
    id: "churrasco-colombiano",
    title: "Churrasco Colômbia — Cardápio & Delivery",
    subtitle: "TypeScript · E-commerce Gastronómico",
    category: "github-pages",
    badge: "GitHub Pages · En vivo",
    description:
      "Carta digital oficial bilingüe (ES/PT) y flujo de pedidos a domicilio para restaurante colombiano en Río de Janeiro (Penha RJ), con descarga de App Android (APK), panel admin y pedido directo por WhatsApp.",
    highlights: [
      "Catálogo interactivo con buscador, menú por categorías y descarga de App APK",
      "Protección de seguridad activa (anti-inyección, XSS y CSP) y panel administrativo",
      "Experiencia mobile-first bilingüe ES/PT publicada en vivo en GitHub Pages",
    ],
    stack: ["TypeScript", "React", "Responsive UI", "Delivery UX", "GitHub Pages"],
    image: withBasePath("/projects/churrascoColombiano.png"),
    accentGradient: "from-amber-500/20 via-orange-500/10 to-red-500/20",
    liveUrl: "https://yurivivianaocampo.github.io/churrascoColombiano/",
    liveLabel: "Abrir GitHub Pages",
    repoUrl: "https://github.com/YURIVIVIANAOCAMPO/churrascoColombiano",
    year: "Nov 2026",
  },
  {
    id: "oromiel-multiparque",
    title: "Oromiel Multiparque",
    subtitle: "Producción · Web Corporativa & Intranet",
    category: "produccion",
    badge: "En producción",
    description:
      "Plataforma integral e intranet administrativa para multiparque ecológico, con flujos de gestión interna, tableros operativos y captación comercial desplegada en producción.",
    highlights: [
      "Web corporativa orientada a conversión y captación de leads",
      "Intranet administrativa con flujos internos y tableros operativos",
      "Stack moderno con Next.js, Node.js, TypeScript y PostgreSQL",
    ],
    stack: ["Next.js", "Node.js", "TypeScript", "PostgreSQL", "Docker"],
    image: withBasePath("/oromiel.png"),
    accentGradient: "from-emerald-500/20 via-lime-500/10 to-teal-500/20",
    liveUrl: "https://oromielmultiparque.com",
    liveLabel: "Visitar sitio oficial",
    repoUrl: "https://github.com/YURIVIVIANAOCAMPO/oromiel",
    year: "2025 – 2026",
  },
  {
    id: "store-microservices-front",
    title: "Store Microservices Frontend",
    subtitle: "Vue.js · Arquitectura Desacoplada",
    category: "produccion",
    badge: "Vercel · En vivo",
    description:
      "Frontend moderno desarrollado en Vue.js para consumir un ecosistema de microservicios Java/Spring Boot de productos e inventarios con sincronización en tiempo real.",
    highlights: [
      "Integración desacoplada con APIs REST de productos e inventarios",
      "Gestión limpia de estado y renderizado ágil de catálogo y stock",
      "Desplegado en Vercel listo para pruebas funcionales",
    ],
    stack: ["Vue.js", "Microservicios", "REST API", "Pinia/State", "Vercel"],
    image: withBasePath("/storeMaster.png"),
    accentGradient: "from-teal-500/20 via-emerald-500/10 to-sky-500/20",
    liveUrl: "https://store-microservices-front.vercel.app/",
    liveLabel: "Ver demo en Vercel",
    repoUrl: "https://github.com/YURIVIVIANAOCAMPO/store-microservices-front",
    year: "2026",
  },
  {
    id: "microservices-ecosystem",
    title: "Ecosistema de Microservicios (Products & Inventory)",
    subtitle: "Java & Spring Boot · Backend Distribuido",
    category: "produccion",
    badge: "Swagger API · En vivo",
    description:
      "Arquitectura distribuida compuesta por microservicios independientes en Java y Spring Boot para la gestión de productos e inventario con documentación interactiva OpenAPI/Swagger.",
    highlights: [
      "Servicios desacoplados con persistencia en PostgreSQL y contenedores Docker",
      "Contratos de API documentados y probables en vivo mediante Swagger UI",
      "Diseño escalable preparado para integración con frontends Vue/React",
    ],
    stack: ["Java", "Spring Boot", "PostgreSQL", "Docker", "Swagger UI"],
    image: withBasePath("/products-service.png"),
    accentGradient: "from-orange-500/20 via-amber-500/10 to-slate-500/20",
    liveUrl: "https://products-service-u496.onrender.com/swagger-ui/index.html",
    liveLabel: "Swagger Products",
    extraUrl: "https://inventory-service-vqa6.onrender.com/swagger-ui/index.html#/",
    extraLabel: "Swagger Inventory",
    repoUrl: "https://github.com/YURIVIVIANAOCAMPO/products-service",
    year: "2026",
  },
  {
    id: "spybee",
    title: "Spybee Project Manager",
    subtitle: "Next.js · SaaS de Gestión de Equipos",
    category: "produccion",
    badge: "Vercel · En vivo",
    description:
      "Aplicación SaaS de gestión de proyectos para equipos de trabajo con dashboards interactivos, mapas integrados, filtros dinámicos y control de roles con autenticación segura.",
    highlights: [
      "Autenticación robusta con Clerk Auth y vistas según rol",
      "Dashboards interactivos y seguimiento 360 del avance de proyectos",
      "Arquitectura TypeScript + Next.js + PostgreSQL desplegada en Vercel",
    ],
    stack: ["Next.js", "TypeScript", "Clerk Auth", "PostgreSQL", "Vercel"],
    image: withBasePath("/spybee.png"),
    accentGradient: "from-indigo-500/20 via-blue-500/10 to-purple-500/20",
    liveUrl: "https://spybee-six.vercel.app",
    liveLabel: "Ver demo en Vercel",
    repoUrl: "https://github.com/YURIVIVIANAOCAMPO/spybee",
    year: "2026",
  },
  {
    id: "saas-admin-hub",
    title: "AuraSaaS Admin Hub",
    subtitle: "React 19 · Clean Architecture",
    category: "arquitectura",
    badge: "Repositorio Open Source",
    description:
      "Panel administrativo SaaS de alto rendimiento orientado a la gestión de ingresos recurrentes (MRR), cohortes de usuarios, facturación y administración de API keys.",
    highlights: [
      "Construido con React 19, TypeScript, Vite y arquitectura limpia modular",
      "Indicadores financieros SaaS, tablas filtrables y manejo de suscripciones",
      "Integración continua configurada con GitHub Actions",
    ],
    stack: ["React 19", "TypeScript", "Vite", "Clean Architecture", "CI/CD"],
    accentGradient: "from-violet-500/20 via-indigo-500/10 to-sky-500/20",
    repoUrl: "https://github.com/YURIVIVIANAOCAMPO/saas-admin-hub",
    year: "Oct 2026",
  },
  {
    id: "alumbrado-publico",
    title: "Plataforma de Alumbrado Público (Full Stack)",
    subtitle: "TypeScript & Node.js · Gestión Urbana",
    category: "arquitectura",
    badge: "Full Stack · 2 Repos",
    description:
      "Solución full stack separada en frontend TypeScript y backend Node.js para la administración, reporte y seguimiento operativo de infraestructura de alumbrado público.",
    highlights: [
      "Separación limpia cliente/servidor mediante API REST en Node.js",
      "Repositorios independientes para facilitar escalado y despliegue",
      "Flujos orientados a trazabilidad operativa y mantenimiento",
    ],
    stack: ["TypeScript", "Node.js", "JavaScript", "REST API"],
    accentGradient: "from-sky-500/20 via-cyan-500/10 to-slate-500/20",
    repoUrl: "https://github.com/YURIVIVIANAOCAMPO/alumbrado_publico_frontend",
    repoSecondaryUrl: "https://github.com/YURIVIVIANAOCAMPO/alumbrado_publico_backend",
    year: "2025",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "linktic",
    role: "Senior Full Stack Engineer",
    company: "LinkTIC",
    period: "Julio 2026 – Actualidad",
    location: "Bogotá, Colombia",
    current: true,
    featured: true,
    summary:
      "Desarrollo de plataforma empresarial para el sector asegurador combinando backend robusto en Java/Spring Boot con frontend moderno en Vue.js.",
    achievements: [
      "Implementación de arquitectura hexagonal utilizando el scaffold de Bancolombia.",
      "Diseño y construcción de APIs REST, validaciones complejas de negocio e integraciones con terceros.",
      "Participación activa en diseño técnico, optimización de bases de datos y arquitectura de microservicios.",
    ],
    stack: ["Java", "Spring Boot", "Vue.js", "Arquitectura Hexagonal", "Microservicios", "APIs REST"],
  },
  {
    id: "assisprex",
    role: "Full Stack Software Engineer",
    company: "Assisprex S.A.S",
    period: "Enero 2025 – Julio 2026",
    location: "Híbrido · Bogotá",
    featured: true,
    summary:
      "Construcción de plataformas para el sector salud y liderazgo de la modernización tecnológica del frontend.",
    achievements: [
      "Desarrollo de plataformas de salud con React y Python orientadas a operación diaria.",
      "Liderazgo en la migración progresiva del frontend hacia Vue.js.",
      "Construcción de APIs y módulos internos para procesos corporativos, levantando requisitos directamente con negocio.",
    ],
    stack: ["Vue.js", "React", "Python", "APIs REST", "PostgreSQL"],
  },
  {
    id: "oromiel",
    role: "Senior Full Stack Engineer (Consultora)",
    company: "OROMIEL Multiparque",
    period: "Noviembre 2025 – Diciembre 2025",
    location: "Remoto",
    featured: true,
    summary:
      "Consultoría integral end-to-end para el lanzamiento digital y automatización operativa del multiparque.",
    achievements: [
      "Desarrollo de la web corporativa y la intranet administrativa con Next.js, Node.js y TypeScript.",
      "Implementación de flujos de gestión interna y tableros operativos para toma de decisiones.",
    ],
    stack: ["Next.js", "Node.js", "TypeScript", "PostgreSQL", "Docker"],
  },
  {
    id: "lg",
    role: "Desarrolladora Web",
    company: "LG Electronics",
    period: "Julio 2023 – Marzo 2024",
    location: "Bogotá, Colombia",
    featured: true,
    summary:
      "Desarrollo de herramientas internas corporativas basadas en microfrontends y backend Python.",
    achievements: [
      "Creación de una intranet de reportería con microfrontends en Angular y React comunicados por eventos.",
      "Integración con servicios backend desarrollados en Python con Django.",
    ],
    stack: ["Angular", "React", "Microfrontends", "Python", "Django"],
  },
  {
    id: "nueva-america",
    role: "Docente Universitaria",
    company: "Fundación de Educación Superior Nueva América",
    period: "Febrero 2023 – Julio 2023",
    location: "Bogotá, Colombia",
    summary:
      "Formación universitaria práctica en ingeniería y desarrollo web.",
    achievements: [
      "Impartí clases de programación, bases de datos y diseño web adaptando metodologías al nivel de cada grupo.",
    ],
    stack: ["Programación", "Bases de Datos", "Diseño Web", "Mentoría"],
  },
  {
    id: "startup",
    role: "Analista de TI",
    company: "StartUP",
    period: "Octubre 2022 – Enero 2023",
    location: "Bogotá, Colombia",
    summary:
      "Mantenimiento evolutivo de software, consultas SQL y soporte técnico a clientes.",
    achievements: [
      "Mantenimiento de código en .NET, consultas SQL, pruebas, depuración y levantamiento de requisitos.",
    ],
    stack: [".NET", "SQL", "QA & Debugging", "Soporte TI"],
  },
  {
    id: "virtual-tech",
    role: "Técnica de Mantenimiento",
    company: "Virtual Technologies",
    period: "Noviembre 2021 – Abril 2022",
    location: "Bogotá, Colombia",
    summary:
      "Infraestructura base, mantenimiento de sistemas e integración de datos.",
    achievements: [
      "Coordinación de instalación, configuración y mantenimiento de hardware/software e integración de datos entre sistemas.",
    ],
    stack: ["Infraestructura", "Integración de datos", "Hardware & Software"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Backend & Arquitectura",
    subtitle: "Servicios escalables y diseño limpio",
    iconKey: "server",
    skills: [
      "Java",
      "Spring Boot",
      "Arquitectura Hexagonal",
      "Microservicios",
      "Python (Django / FastAPI)",
      "Node.js",
      "PHP (Laravel)",
      "APIs REST & OpenAPI",
    ],
  },
  {
    title: "Frontend & Microfrontends",
    subtitle: "Interfaces rápidas y 100 % responsivas",
    iconKey: "layout",
    skills: [
      "Vue.js 3",
      "React & Next.js",
      "Angular",
      "TypeScript",
      "JavaScript (ES6+)",
      "Pinia / Vuex",
      "Tailwind CSS",
      "Microfrontends",
    ],
  },
  {
    title: "Bases de Datos",
    subtitle: "Modelado relacional, optimización y NoSQL",
    iconKey: "database",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "SQLite (WAL)", "Optimización SQL"],
  },
  {
    title: "Cloud, DevOps & Calidad",
    subtitle: "Automatización, despliegue y seguridad",
    iconKey: "cloud",
    skills: [
      "Docker",
      "GitHub Actions (CI/CD)",
      "AWS (S3 & CloudFront)",
      "DigitalOcean",
      "GitHub Pages & Vercel",
      "Git & Testing",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Ingeniería de Sistemas",
    institution: "Fundación de Educación Superior Nueva América",
    period: "2021 – Diciembre 2026",
    status: "Profesional",
  },
  {
    degree: "Tecnología en Gestión Administrativa",
    institution: "SENA",
    period: "2014 – 2016",
    status: "Tecnólogo",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Patrones de diseño",
    issuer: "University of Alberta",
    year: "2025",
  },
  {
    title: "Diseño orientado a objetos",
    issuer: "University of Alberta",
    year: "2025",
  },
  {
    title: "Recopilación de requisitos para un desarrollo de software seguro",
    issuer: "University of Colorado System",
    year: "2025",
  },
  {
    title: "Temas avanzados de MySQL",
    issuer: "Meta",
    year: "2025",
  },
];

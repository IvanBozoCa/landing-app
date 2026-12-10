// Textos de la portada en español e inglés.
// Regla: nada se inventa. Las cifras salen del CV 2026-12 (Software Engineer) y del estado real de Eunomi.
import { profileLinks } from "./profile";
import { routes } from "./routes";

export type Lang = "es" | "en";

export type WorkLink = { label: string; href: string; external?: boolean };

export type WorkItem = {
  id: string;
  name: string;
  kind: string;
  status: string[];
  statusNote: string;
  problem: string;
  responsibility: string;
  solution: string;
  result: string;
  stack: string;
  image?: { src: string; width: number; height: number; alt: string; caption: string };
  links: WorkLink[];
};

export type SmallProject = { name: string; status: string; text: string; stack: string };

type HomeContent = {
  htmlLang: string;
  skip: string;
  newTab: string;
  nav: { work: string; experience: string; about: string; eunomi: string; contact: string; sections: string };
  langSwitch: { label: string; href: string; aria: string };
  hero: {
    kicker: string;
    role: string;
    stack: string;
    lead: string;
    availability: string;
    cv: string;
    seeWork: string;
    profiles: string;
    photoAlt: string;
  };
  highlights: { label: string; value: string }[];
  work: { label: string; title: string; intro: string; statusAria: string; stackAria: string; labels: [string, string, string, string]; items: WorkItem[] };
  smallProjects: { title: string; items: SmallProject[] };
  experience: { label: string; title: string; items: { org: string; role: string; period: string; text: string }[] };
  approach: { label: string; title: string; aiTitle: string; aiText: string; steps: string };
  about: { label: string; title: string; lead: string; paragraphs: string[]; facts: { term: string; value: string }[] };
  eunomi: { label: string; title: string; text: string; link: string };
  capabilities: { label: string; title: string; groups: { area: string; items: string[] }[] };
  contact: { label: string; title: string; lead: string; email: string; cv: string };
  footer: { role: string; top: string };
};

const eunomiImage = {
  src: "/capturas/eunomi/admin-recorrido-en-vivo.webp",
  width: 1200,
  height: 698,
};

export const homeContent: Record<Lang, HomeContent> = {
  es: {
    htmlLang: "es-CL",
    skip: "Saltar al contenido",
    newTab: "(se abre en una pestaña nueva)",
    nav: { work: "Proyectos", experience: "Experiencia", about: "Sobre mí", eunomi: "Eunomi", contact: "Contacto", sections: "Secciones" },
    langSwitch: { label: "EN", href: routes.english, aria: "Read in English" },
    hero: {
      kicker: "Ingeniero Civil en Computación · Pichilemu, Chile",
      role: "Software Engineer · Backend / Full Stack",
      stack: "Python, FastAPI, PostgreSQL, React y Flutter",
      lead: "Llevo software de la idea a producción. Construí y opero Eunomi Escolar, una plataforma SaaS de transporte escolar con panel web, app del conductor y seguimiento en vivo para apoderados, que hoy usan 2 empresas de transporte con cerca de 30 estudiantes.",
      availability: "Abierto a roles de Software Engineer backend o full stack · remoto o híbrido",
      cv: "Descargar CV",
      seeWork: "Ver proyectos",
      profiles: "Perfiles",
      photoAlt: "Iván Bozo Catalán",
    },
    highlights: [
      { label: "En producción", value: "2 empresas de transporte escolar y cerca de 30 estudiantes usan Eunomi Escolar a diario" },
      { label: "Calidad", value: "Más de 950 pruebas automatizadas (pytest y Flutter) con CI/CD en GitHub Actions" },
      { label: "Entrega continua", value: "10 versiones de la app del conductor publicadas desde sept. 2025" },
    ],
    work: {
      label: "Proyectos",
      title: "Proyectos que muestran capacidades distintas",
      intro: "Un producto en producción con usuarios reales, un sistema distribuido y un sitio publicado para un cliente. Cada uno declara su estado real.",
      statusAria: "Estado",
      stackAria: "Tecnologías: ",
      labels: ["Problema", "Mi responsabilidad", "Solución", "Resultado / estado"],
      items: [
        {
          id: "eunomi-escolar",
          name: "Eunomi Escolar · Transporte Escolar",
          kind: "Producto SaaS en producción: API, web y app móvil",
          status: ["Producción", "2 empresas cliente"],
          statusNote: "Nació como trabajo de título y hoy es el producto principal de Eunomi.",
          problem: "Las rutas de un transporte escolar vivían en la memoria de quien las administraba. Era difícil delegarlas y las familias pedían la ubicación por WhatsApp mientras el conductor manejaba.",
          responsibility: "Todo el producto: levantamiento con los transportistas, modelo de datos y roles, API, panel web, app del conductor, web de apoderados, despliegues y soporte diario a usuarios reales.",
          solution: "Una plataforma multiorganización con tres roles. Administración gestiona colegios, conductores, familias y rutas. El conductor ejecuta la IDA y la VUELTA con ruta trazada por calles, próxima parada y confirmación de abordaje y entrega por deslizamiento. Las familias siguen el furgón en vivo e informan inasistencias.",
          result: "En producción con 2 empresas de transporte escolar y cerca de 30 estudiantes. API de cerca de 150 endpoints, más de 550 pruebas pytest y 400 en Flutter, CI/CD en GitHub Actions, inicio de sesión con Google, consentimiento de datos y acceso según rol y organización.",
          stack: "Python · FastAPI · PostgreSQL (Supabase) · SQLAlchemy · Alembic · React · TypeScript · Flutter · Firebase · OpenRouteService · Vercel · GitHub Actions",
          image: { ...eunomiImage, alt: "Panel de administración de Eunomi Escolar con un recorrido en curso y el furgón en el mapa", caption: "Panel de administración: recorrido en vivo (datos ficticios de la organización demo)." },
          links: [
            { label: "Ver caso de estudio", href: routes.eunomi },
            { label: "Probar la demo", href: profileLinks.eunomiEscolarDemo, external: true },
            { label: "Eunomi Escolar", href: profileLinks.eunomiEscolar, external: true },
          ],
        },
        {
          id: "gcms",
          name: "Gaming Center Management System",
          kind: "Sistema distribuido: backend, servicio Windows y tiempo real",
          status: ["En desarrollo"],
          statusNote: "Proyecto propio en desarrollo incremental.",
          problem: "Un gaming center necesita saber en todo momento qué estación está ocupada, por quién y cuánto tiempo queda. Si ese estado vive en cada equipo, un corte de red o un reinicio lo descuadra.",
          responsibility: "Análisis, arquitectura e implementación del backend, el panel administrativo y el agente de estación para Windows, además de la estrategia de pruebas.",
          solution: "Un backend que mantiene la verdad sobre cada sesión y un agente en cada estación (servicio Windows e interfaz WPF comunicados por IPC) que se sincroniza por WebSockets, procesa eventos de forma idempotente y reconstruye su estado al reconectarse.",
          result: "299 pruebas de backend aprobadas en el último checkpoint registrado y certificación prolongada del agente en una estación de prueba. Aún sin uso comercial.",
          stack: "Python · FastAPI · PostgreSQL · React · TypeScript · .NET · Windows Service · WPF · WebSockets · IPC · Pytest",
          links: [{ label: "Ver caso de estudio", href: routes.gcms }],
        },
        {
          id: "fragan",
          name: "Fragan Pinturas",
          kind: "Sitio comercial para cliente",
          status: ["Producción"],
          statusNote: "Publicado con dominio propio.",
          problem: "Una empresa de pintura de Santiago necesitaba explicar sus servicios y recibir solicitudes de presupuesto desde un sitio propio que pudiera encontrarse en buscadores.",
          responsibility: "Desarrollo de la landing, configuración del dominio, despliegue y publicación en producción, SEO técnico y registro en Google Search Console.",
          solution: "Una landing responsive organizada en servicios, ambientes trabajados, proceso y contacto, con metadata y estructura preparadas para búsquedas locales.",
          result: "En producción en fraganpinturas.cl.",
          stack: "Vercel · dominio propio · SEO técnico · Google Search Console",
          links: [{ label: "Visitar fraganpinturas.cl", href: profileLinks.fragan, external: true }],
        },
      ],
    },
    smallProjects: {
      title: "También en curso",
      items: [
        { name: "Buscador de servicios locales", status: "Prototipo", text: "API para encontrar servicios por necesidad y cercanía, con filtro de abiertos ahora, códigos de descuento verificables y valoraciones mutuas entre cliente y negocio.", stack: "FastAPI · PostgreSQL · PostGIS · 36 tablas" },
        { name: "Asistente de WhatsApp con IA", status: "MVP", text: "Responde consultas solo desde una base de conocimiento, registra interesados con tool use, deriva a una persona cuando corresponde y verifica la firma de cada webhook.", stack: "Python · FastAPI · API de Claude · evals · pytest" },
      ],
    },
    experience: {
      label: "Experiencia",
      title: "Experiencia profesional y académica",
      items: [
        { org: "Eunomi SpA", role: "Fundador y Software Engineer (Backend / Full Stack)", period: "Sept. 2025 — actualidad", text: "Construí y opero Eunomi Escolar: backend en Python, FastAPI y PostgreSQL, dos portales web en React y TypeScript, app del conductor en Flutter y seguimiento en vivo para apoderados. Despliegues en Vercel, CI/CD en GitHub Actions, migraciones de base de datos y soporte directo a conductores y familias. También desarrollé Eunomi Barbería, hoy en uso." },
        { org: "WherEx", role: "Práctica profesional · Datos y automatización", period: "Dic. 2023 — mar. 2024", text: "Automaticé con Python el procesamiento de facturas, preparé con Python y MongoDB los datos de las demostraciones comerciales y analicé el proceso comercial con SQL y Amazon Redshift." },
        { org: "Universidad de O'Higgins", role: "Ayudante · Programación y procesamiento masivo de datos", period: "2023 — 2025", text: "Apoyé a estudiantes en programación orientada a objetos, recursión y resolución de problemas, y preparé ejercicios y material práctico." },
      ],
    },
    approach: {
      label: "Forma de trabajo",
      title: "Cómo trabajo",
      aiTitle: "Desarrollo asistido por IA, con control humano",
      aiText: "Uso Claude Code como equipo de desarrollo: yo defino la arquitectura, el alcance y los criterios de aceptación, y la IA acelera la ejecución. Nada llega a producción sin revisión: cada cambio pasa por code review, la suite de pruebas automatizadas y CI/CD, y lo valido en una organización demo antes de publicarlo.",
      steps: "Entender el proceso real → diseñar datos y reglas → construir en entregas pequeñas → comprobar con pruebas y usuarios.",
    },
    about: {
      label: "Sobre mí",
      title: "De escribir código a entender el sistema completo",
      lead: "Soy Ingeniero Civil en Computación de la Universidad de O'Higgins. Vivo y trabajo en Pichilemu, Chile.",
      paragraphs: [
        "Empecé por la programación, los datos y el backend: automatizar procesos, modelar información y construir APIs. Con cada proyecto me fue importando más lo que ocurre antes del código (quién usará el sistema, cómo funciona hoy el proceso y qué restricciones existen), porque ahí se decide si una solución sirve.",
        "Fundé Eunomi SpA y ahí construyo y opero productos con clientes reales. Me interesa todo el recorrido: desde la conversación con quien tiene el problema hasta el despliegue y la comprobación de que funciona.",
      ],
      facts: [
        { term: "Formación", value: "Ingeniero Civil en Computación, titulado con distinción (2026) · Universidad de O'Higgins" },
        { term: "Base", value: "Pichilemu, Chile · remoto o híbrido" },
        { term: "Foco", value: "Software Engineer backend y full stack" },
        { term: "Idiomas", value: "Español nativo · Inglés A2 (lectura técnica)" },
        { term: "Actualmente", value: "Fundador de Eunomi SpA" },
      ],
    },
    eunomi: {
      label: "Fundador de Eunomi",
      title: "Fundé y opero mi propia empresa de software",
      text: "Eunomi SpA nació para llevar mi trabajo de título a producción. Hoy opera Eunomi Escolar con clientes reales y Eunomi Barbería (agenda, sellos de fidelidad y promociones), y me da experiencia directa con usuarios, soporte y prioridades de negocio.",
      link: "Conocer Eunomi",
    },
    capabilities: {
      label: "Capacidades técnicas",
      title: "Herramientas que he usado en proyectos reales",
      groups: [
        { area: "Backend", items: ["Python", "FastAPI", "REST APIs", "SQLAlchemy", "Pydantic", "JWT y OAuth 2.0", "Alembic"] },
        { area: "Datos", items: ["PostgreSQL", "PostGIS", "Supabase", "MongoDB", "SQL", "Amazon Redshift", "Pandas"] },
        { area: "Frontend y móvil", items: ["React", "TypeScript", "Flutter", "Vite"] },
        { area: "Integraciones y tiempo real", items: ["Firebase", "Push web y móvil", "Google Sign-In", "GPS en vivo", "WebSockets", "OpenRouteService", "API de Claude"] },
        { area: "Calidad y entrega", items: ["Pytest", "Pruebas en Flutter", "GitHub Actions", "CI/CD", "Code review", "Vercel", "Git"] },
        { area: "IA aplicada al desarrollo", items: ["Claude Code", "Tool use", "Evals"] },
        { area: "Sistemas", items: [".NET", "Windows Service", "WPF", "IPC", "C · Pthreads · OpenMP"] },
        { area: "Seguridad y privacidad", items: ["Roles y permisos", "Consentimiento de datos", "Auditoría de seguridad"] },
      ],
    },
    contact: {
      label: "Contacto",
      title: "Conversemos",
      lead: "Si estás formando un equipo y buscas a alguien que lleve software de la idea a producción, escríbeme. Respondo por correo o LinkedIn.",
      email: "Correo",
      cv: "CV",
    },
    footer: { role: "Ingeniero Civil en Computación", top: "Volver arriba" },
  },
  en: {
    htmlLang: "en",
    skip: "Skip to content",
    newTab: "(opens in a new tab)",
    nav: { work: "Projects", experience: "Experience", about: "About", eunomi: "Eunomi", contact: "Contact", sections: "Sections" },
    langSwitch: { label: "ES", href: routes.home, aria: "Leer en español" },
    hero: {
      kicker: "Computer Engineer · Pichilemu, Chile (UTC-3)",
      role: "Software Engineer · Backend / Full Stack",
      stack: "Python, FastAPI, PostgreSQL, React and Flutter",
      lead: "I take software from idea to production. I built and run Eunomi Escolar, a school transport SaaS platform with an admin web app, a driver mobile app and live tracking for parents, used today by 2 transport companies with about 30 students.",
      availability: "Open to backend or full-stack Software Engineer roles · remote or hybrid",
      cv: "Download resume",
      seeWork: "See projects",
      profiles: "Profiles",
      photoAlt: "Iván Bozo Catalán",
    },
    highlights: [
      { label: "In production", value: "2 school transport companies and about 30 students use Eunomi Escolar every day" },
      { label: "Quality", value: "950+ automated tests (pytest and Flutter) with CI/CD on GitHub Actions" },
      { label: "Continuous delivery", value: "10 releases of the driver app shipped since Sept. 2025" },
    ],
    work: {
      label: "Projects",
      title: "Projects that show different skills",
      intro: "A product in production with real users, a distributed system and a live website for a client. Each one states its real status.",
      statusAria: "Status",
      stackAria: "Technologies: ",
      labels: ["Problem", "My role", "Solution", "Result / status"],
      items: [
        {
          id: "eunomi-escolar",
          name: "Eunomi Escolar · School Transport",
          kind: "SaaS product in production: API, web and mobile app",
          status: ["Production", "2 client companies"],
          statusNote: "Started as my thesis project; today it is Eunomi's main product.",
          problem: "A school transport company's routes lived in the head of whoever managed them. They were hard to hand over, and parents asked for the van's location on WhatsApp while the driver was driving.",
          responsibility: "The whole product: requirements with the transport companies, data model and roles, API, admin web app, driver app, parents' web app, deployments and daily support for real users.",
          solution: "A multi-tenant platform with three roles. Admins manage schools, drivers, families and routes. Drivers run the morning and afternoon trips with a street-level route, next stop and swipe-to-confirm boarding and drop-off. Parents follow the van live and report absences.",
          result: "In production with 2 school transport companies and about 30 students. REST API with about 150 endpoints, 550+ pytest tests and 400+ Flutter tests, CI/CD on GitHub Actions, Google sign-in, data consent and role- and tenant-based access.",
          stack: "Python · FastAPI · PostgreSQL (Supabase) · SQLAlchemy · Alembic · React · TypeScript · Flutter · Firebase · OpenRouteService · Vercel · GitHub Actions",
          image: { ...eunomiImage, alt: "Eunomi Escolar admin panel showing a trip in progress with the van on the map", caption: "Admin panel: live trip (sample data from the demo organization)." },
          links: [
            { label: "Read the case study (Spanish)", href: routes.eunomi },
            { label: "Try the live demo", href: profileLinks.eunomiEscolarDemo, external: true },
            { label: "Eunomi Escolar", href: profileLinks.eunomiEscolar, external: true },
          ],
        },
        {
          id: "gcms",
          name: "Gaming Center Management System",
          kind: "Distributed system: backend, Windows service and real time",
          status: ["In development"],
          statusNote: "Personal project, built incrementally.",
          problem: "A gaming center needs to know at all times which station is in use, by whom and how much time is left. If that state lives on each PC, a network drop or a reboot breaks it.",
          responsibility: "Analysis, architecture and implementation of the backend, the admin panel and the Windows station agent, plus the testing strategy.",
          solution: "A backend that owns the truth about every session, and an agent on each station (a Windows service and a WPF app talking over IPC) that syncs over WebSockets, processes events idempotently and rebuilds its state after reconnecting.",
          result: "299 backend tests passing at the last recorded checkpoint and a long-running certification of the agent on a test station. Not yet in commercial use.",
          stack: "Python · FastAPI · PostgreSQL · React · TypeScript · .NET · Windows Service · WPF · WebSockets · IPC · Pytest",
          links: [{ label: "Read the case study (Spanish)", href: routes.gcms }],
        },
        {
          id: "fragan",
          name: "Fragan Pinturas",
          kind: "Business website for a client",
          status: ["Production"],
          statusNote: "Live on its own domain.",
          problem: "A painting company in Santiago needed to explain its services and receive quote requests from its own website, findable in search engines.",
          responsibility: "Built the landing page, set up the domain, deployed it to production, technical SEO and Google Search Console.",
          solution: "A responsive landing page organized by services, past work, process and contact, with metadata and structure ready for local search.",
          result: "Live at fraganpinturas.cl.",
          stack: "Vercel · custom domain · technical SEO · Google Search Console",
          links: [{ label: "Visit fraganpinturas.cl", href: profileLinks.fragan, external: true }],
        },
      ],
    },
    smallProjects: {
      title: "Also in progress",
      items: [
        { name: "Local services search", status: "Prototype", text: "API to find local services by need and distance, with an open-now filter, verifiable discount codes and two-way ratings between customers and businesses.", stack: "FastAPI · PostgreSQL · PostGIS · 36 tables" },
        { name: "AI WhatsApp assistant", status: "MVP", text: "Answers questions only from a knowledge base, logs leads with tool use, hands off to a person when needed and verifies every webhook signature.", stack: "Python · FastAPI · Claude API · evals · pytest" },
      ],
    },
    experience: {
      label: "Experience",
      title: "Professional and academic experience",
      items: [
        { org: "Eunomi SpA", role: "Founder and Software Engineer (Backend / Full Stack)", period: "Sept. 2025 — present", text: "Built and run Eunomi Escolar: Python, FastAPI and PostgreSQL backend, two React and TypeScript web apps, a Flutter driver app and live tracking for parents. Deployments on Vercel, CI/CD on GitHub Actions, database migrations and direct support for drivers and families. Also built Eunomi Barbería, in use today." },
        { org: "WherEx", role: "Data and Automation Intern", period: "Dec. 2023 — Mar. 2024", text: "Automated invoice processing with Python, prepared sales-demo datasets with Python and MongoDB, and analyzed the sales process with SQL and Amazon Redshift." },
        { org: "Universidad de O'Higgins", role: "Teaching Assistant · Programming and big data processing", period: "2023 — 2025", text: "Helped students with object-oriented programming, recursion and problem solving, and prepared exercises and practice material." },
      ],
    },
    approach: {
      label: "How I work",
      title: "How I work",
      aiTitle: "AI-assisted development, with human control",
      aiText: "I use Claude Code as a development team: I define the architecture, scope and acceptance criteria, and AI speeds up execution. Nothing reaches production without review: every change goes through code review, the automated test suite and CI/CD, and I validate it in a demo organization before release.",
      steps: "Understand the real process → design data and rules → build in small increments → verify with tests and users.",
    },
    about: {
      label: "About",
      title: "From writing code to understanding the whole system",
      lead: "I'm a Computer Engineer (Ingeniería Civil en Computación, a 5-year engineering degree) from Universidad de O'Higgins. I live and work in Pichilemu, Chile.",
      paragraphs: [
        "I started with programming, data and backend work: automating processes, modeling information and building APIs. With every project I cared more about what happens before the code (who will use the system, how the process works today and what the constraints are), because that is where you find out whether a solution works.",
        "I founded Eunomi SpA, where I build and run products with real customers. I care about the whole journey: from the first conversation with whoever has the problem to deployment and checking that it works.",
      ],
      facts: [
        { term: "Education", value: "Computer Engineering, graduated with distinction (2026) · Universidad de O'Higgins" },
        { term: "Based in", value: "Pichilemu, Chile (UTC-3) · remote or hybrid" },
        { term: "Focus", value: "Backend and full-stack Software Engineer" },
        { term: "Languages", value: "Spanish (native) · English A2 (technical reading)" },
        { term: "Currently", value: "Founder of Eunomi SpA" },
      ],
    },
    eunomi: {
      label: "Founder of Eunomi",
      title: "I founded and run my own software company",
      text: "Eunomi SpA was created to take my thesis project to production. Today it runs Eunomi Escolar with real customers and Eunomi Barbería (bookings, loyalty stamps and promotions), which gives me direct experience with users, support and business priorities.",
      link: "Visit Eunomi",
    },
    capabilities: {
      label: "Technical skills",
      title: "Tools I have used in real projects",
      groups: [
        { area: "Backend", items: ["Python", "FastAPI", "REST APIs", "SQLAlchemy", "Pydantic", "JWT and OAuth 2.0", "Alembic"] },
        { area: "Data", items: ["PostgreSQL", "PostGIS", "Supabase", "MongoDB", "SQL", "Amazon Redshift", "Pandas"] },
        { area: "Frontend and mobile", items: ["React", "TypeScript", "Flutter", "Vite"] },
        { area: "Integrations and real time", items: ["Firebase", "Web and mobile push", "Google Sign-In", "Live GPS", "WebSockets", "OpenRouteService", "Claude API"] },
        { area: "Quality and delivery", items: ["Pytest", "Flutter tests", "GitHub Actions", "CI/CD", "Code review", "Vercel", "Git"] },
        { area: "AI in development", items: ["Claude Code", "Tool use", "Evals"] },
        { area: "Systems", items: [".NET", "Windows Service", "WPF", "IPC", "C · Pthreads · OpenMP"] },
        { area: "Security and privacy", items: ["Roles and permissions", "Data consent", "Security audit"] },
      ],
    },
    contact: {
      label: "Contact",
      title: "Let's talk",
      lead: "If you are building a team and need someone who takes software from idea to production, write to me. I reply by email or LinkedIn.",
      email: "Email",
      cv: "Resume",
    },
    footer: { role: "Computer Engineer", top: "Back to top" },
  },
};

export const cvByLang: Record<Lang, string> = {
  es: "/cv/ivan-bozo-catalan.pdf",
  en: "/cv/ivan-bozo-catalan-en.pdf",
};

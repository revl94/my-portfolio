export const profile = {
  name: "Ramón Vielma",
  role: "Ingeniero de software full stack",
  description: "Desarrollo aplicaciones web para procesos de negocio complejos.",
  availability: "Colaboraciones freelance y empleo remoto internacional.",
  email: "rvielma94@gmail.com",
  github: "https://github.com/revl94",
  linkedin: "https://www.linkedin.com/in/ramon-vielma/",
} as const;

export const sections = {
  projects: { id: "projects", label: "Proyectos" },
  experience: { id: "experience", label: "Experiencia" },
  contact: { id: "contact", label: "Contacto" },
} as const;

type Project = {
  slug: string;
  name: string;
  summary: string;
  image: { src: string; alt: string };
  overview: string;
  contribution: string;
  technologies: readonly string[];
};

export const projects = [
  {
    slug: "certavote",
    name: "Certavote",
    summary: "Gestión electoral y validación de datos.",
    image: {
      src: "/images/certavote.webp",
      alt: "Ilustración conceptual de un panel de gestión con una tabla de datos.",
    },
    overview: "Plataforma de gestión del voto por correo que reúne flujos de registro, generación de documentos y seguimiento electoral.",
    contribution: "Lideré el desarrollo frontend y contribuí a la integración con el backend. Trabajé en la validación de datos, la generación dinámica de PDF y los informes para auditoría.",
    technologies: ["Angular", "Java", "Spring Boot", ".NET", "MySQL"],
  },
  {
    slug: "nemoticket",
    name: "Nemoticket",
    summary: "Flujo de reservas de ferris.",
    image: {
      src: "/images/nemoticket.webp",
      alt: "Ilustración conceptual de una página de reservas con un ferri y un buscador de rutas.",
    },
    overview: "Plataforma de reservas de ferris en Italia. El trabajo se centró en facilitar la búsqueda y la reserva de viajes desde distintos dispositivos.",
    contribution: "Implementé interfaces adaptables en Next.js a partir de diseños en Figma y trabajé en los componentes del flujo de reserva, el rendimiento de páginas clave y la experiencia móvil.",
    technologies: ["Next.js", "React", "Figma"],
  },
  {
    slug: "dafcapturepro",
    name: "DAFCapturePro",
    summary: "Escaneo de documentos desde el navegador.",
    image: {
      src: "/images/dafcapturepro.webp",
      alt: "Ilustración conceptual de un visor de documentos con controles de escaneo.",
    },
    overview: "Herramienta de captura y visualización de documentos en el navegador, con una librería Angular reutilizable para integrar el SDK de escaneo.",
    contribution: "Construí la librería que conecta el SDK con la interfaz y permite aprovechar la misma integración en herramientas internas de captura.",
    technologies: ["Angular", "Java", "Spring Boot", "Image Component SDK"],
  },
] as const satisfies readonly Project[];

export const experience = [
  {
    company: "Compu-Data International",
    role: "Ingeniero de software",
    period: "Inicio en 2021",
    description: "Desarrollo de aplicaciones empresariales para gestionar información, documentos y flujos de trabajo con Angular y Spring Boot.",
  },
  {
    company: "Priver Group",
    role: "Ingeniero de software",
    period: "2024–2025",
    description: "Desarrollo de sitios con Next.js y coordinación de proyectos web, desde la planificación hasta la entrega.",
  },
  {
    company: "Gandre Viaggi",
    role: "Ingeniero frontend",
    period: "2024–2025",
    description: "Desarrollo de interfaces y mejora del flujo de reservas de Nemoticket con Next.js.",
  },
] as const;

export const profile = {
  name: "Ramón Vielma",
  email: "rvielma94@gmail.com",
  github: "https://github.com/revl94",
  linkedin: "https://www.linkedin.com/in/ramon-vielma/",
} as const;

export const sections = {
  projects: { id: "projects" },
  experience: { id: "experience" },
  contact: { id: "contact" },
} as const;

export const projects = [
  {
    slug: "certavote",
    name: "Certavote",
    image: "/images/certavote.webp",
    technologies: ["Angular", "Java", "Spring Boot", ".NET", "MySQL"],
  },
  {
    slug: "nemoticket",
    name: "Nemoticket",
    image: "/images/nemoticket.webp",
    technologies: ["Next.js", "React", "Figma"],
  },
  {
    slug: "dafcapturepro",
    name: "DAFCapturePro",
    image: "/images/dafcapturepro.webp",
    technologies: ["Angular", "Java", "Spring Boot", "Image Component SDK"],
  },
] as const;

export const experience = [
  { id: "compuData", company: "Compu-Data International" },
  { id: "priverGroup", company: "Priver Group" },
  { id: "gandreViaggi", company: "Gandre Viaggi" },
] as const;

export const education = {
  institution: "Universidad de Carabobo",
  period: "2013–2023",
} as const;

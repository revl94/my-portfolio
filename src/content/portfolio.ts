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
    name: "CertaVote",
    image: "/images/certavote.webp",
    dashboard: { src: "/images/certavote-dashboard.webp", width: 1600, height: 683 },
    access: "private",
    technologies: ["Angular", "TypeScript", "Java", "Spring Boot", "MySQL"],
  },
  {
    slug: "nemoticket",
    name: "NemoTicket",
    image: "/images/nemoticket-cover.webp",
    links: [{ href: "https://nemoticket-demo-revl94.netlify.app/en", label: "viewDemo" }],
    linkNote: "demoNote",
    technologies: ["Next.js", "React", "NestJS", "Prisma", "PostgreSQL", "Figma"],
  },
  {
    slug: "dafcapturepro",
    name: "DAFCapturePro",
    image: "/images/dafcapturepro.webp",
    technologies: ["Angular", "Java", "Spring Boot", "Image Component SDK"],
  },
  {
    slug: "witper",
    name: "Witper",
    image: "/images/witper-cover.webp",
    links: [
      { href: "https://witper.com/", label: "customerSite" },
      { href: "https://admin.witper.com/login", label: "adminPanel" },
      { href: "https://www.facebook.com/somoswitpers/", label: "facebook" },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "NestJS", "TypeORM", "PostgreSQL"],
  },
  {
    slug: "priver-maps",
    name: "Priver Maps",
    image: "/images/priver-maps-cover.webp",
    links: [{ href: "https://maps.priver.app/", label: "visitWebsite" }],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Google Maps API", "REST APIs"],
  },
  {
    slug: "valifai",
    name: "Valifai",
    image: "/images/valifai-cover.webp",
    links: [
      { href: "https://apps.apple.com/us/app/valifai/id6449369521", label: "downloadAppStore", store: "apple" },
      { href: "https://play.google.com/store/apps/details?id=com.valifai2&hl=es_VE", label: "downloadGooglePlay", store: "googlePlay" },
    ],
    technologies: ["React Native", "Expo", "TypeScript", "MobX-State-Tree", "REST APIs"],
  },
  {
    slug: "ngx-tus-uploader",
    name: "ngx-tus-uploader",
    image: "/images/ngx-tus-uploader-cover.webp",
    links: [
      { href: "https://revl94.github.io/ngx-tus-uploader/", label: "viewDemo" },
      { href: "https://github.com/revl94/ngx-tus-uploader", label: "viewSource" },
    ],
    technologies: ["Angular", "TypeScript", "tus-js-client", "GitHub Pages"],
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

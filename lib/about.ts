// All entries are fictional samples. Replace them with your own background.
export const about = {
  introduction: "I like making things that feel simple, even when the problem behind them isn’t.",
  story: "My route into development started with a small university project and a lot of curiosity. Since then, I’ve been learning by building: websites, little tools, and projects with people who care about the details.",
  approach: "I enjoy the space where design meets code. A clear layout, a thoughtful interaction, and an accessible interface matter just as much to me as how everything works underneath.",
};

export type BackgroundEntry = {
  title: string;
  organization: string;
  period: string;
  location: string;
  description: string;
};

export const experience: BackgroundEntry[] = [
  {
    title: "Frontend developer",
    organization: "Forma Studio",
    period: "2025 — Present",
    location: "Remote",
    description: "Building responsive websites with React and Next.js. Working with designers to turn early ideas into accessible, reusable interfaces.",
  },
  {
    title: "Web development intern",
    organization: "Northlight Digital",
    period: "Jun — Sep 2024",
    location: "Algiers, Algeria",
    description: "Helped build a small business dashboard, improved mobile layouts, and learned how to review and ship code as part of a team.",
  },
];

export const education: BackgroundEntry[] = [
  {
    title: "Master’s in software engineering",
    organization: "Example University of Technology",
    period: "2024 — 2026",
    location: "Algiers, Algeria",
    description: "Focused on software architecture, web applications, and human–computer interaction. Exploring how good engineering supports better everyday experiences.",
  },
  {
    title: "Bachelor’s in computer science",
    organization: "Example University of Technology",
    period: "2021 — 2024",
    location: "Algiers, Algeria",
    description: "Built a foundation in algorithms, databases, and software development. Discovered frontend development through student projects and coding clubs.",
  },
];

export const achievements = [
  {
    id: "build-weekend",
    title: "Build Weekend",
    distinction: "1st place, student hackathon",
    issuer: "Build Together Collective",
    year: "2025",
    image: "/certificates/build-weekend.svg",
    description: "Our team designed and built Campus Swap, a simple way for students to exchange books and supplies, during a 48-hour hackathon.",
  },
  {
    id: "developer-club",
    title: "Campus Developers Club",
    distinction: "Community lead",
    issuer: "Campus Developers Club",
    year: "2024",
    image: "/certificates/developer-club.svg",
    description: "Helped organize beginner-friendly workshops, weekly project sessions, and a student demo day. Supported members as they built their first websites.",
  },
  {
    id: "interface-sprint",
    title: "Interface Sprint",
    distinction: "Best user experience",
    issuer: "Open Canvas Community",
    year: "2024",
    image: "/certificates/interface-sprint.svg",
    description: "Created a mobile-first event registration experience with clear forms, keyboard navigation, and an accessible approach to validation.",
  },
  {
    id: "open-source",
    title: "Open Source Days",
    distinction: "Contributor recognition",
    issuer: "Local Source Collective",
    year: "2023",
    image: "/certificates/open-source.svg",
    description: "Contributed documentation and interface improvements to a community project, and helped new contributors make their first pull requests.",
  },
] as const;

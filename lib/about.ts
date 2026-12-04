export const about = {
  introduction: "I’m a Software Engineer and Full Stack Developer, graduated with a Master’s in Software Engineering from USTHB in 2026.",
  story: "I build complete web applications, from user interfaces to APIs and databases, using TypeScript, React, Next.js, Node.js, Express, and PostgreSQL. I also build backend services with Python and FastAPI.",
  approach: "My experience includes an intelligent personal-data mapping system developed at Djezzy, real-time messaging, and e-commerce. I’m rigorous, comfortable collaborating, and quick to adapt to new technologies.",
};

export type BackgroundEntry = {
  title: string;
  organization: string;
  period: string;
  location?: string;
  description: string;
};

export const experience: BackgroundEntry[] = [
  {
    title: "Software Engineering Intern (Final-year Project)",
    organization: "Djezzy",
    period: "Feb 2026 — Jun 2026",
    description: "Designed and developed an end-to-end intelligent system to map and inventory personal data, supporting compliance with Algerian Law 18-07. Built backend services with Python and FastAPI, designed the PostgreSQL data layer, and exposed REST APIs for system integration while considering enterprise compliance, security, and quality requirements.",
  },
  {
    title: "Programming Instructor",
    organization: "Codway",
    period: "Dec 2025 — Feb 2026",
    description: "Led programming workshops for children, adapting technical concepts into age-appropriate lessons and guiding learners through problem-solving and practical projects.",
  },
  {
    title: "Frontend Developer Intern",
    organization: "Univer Delivery",
    period: "Jun 2025 — Aug 2025",
    description: "Developed responsive web interfaces with React and Tailwind CSS, integrated REST APIs, and worked with the UI/UX team to turn designs into functional interfaces.",
  },
];

export const education: BackgroundEntry[] = [
  {
    title: "Master’s in Software Engineering — Graduated",
    organization: "USTHB",
    period: "2024 — 2026",
    location: "Algiers",
    description: "Master’s degree in Software Engineering.",
  },
  {
    title: "Bachelor’s in Software Engineering",
    organization: "USTHB",
    period: "2021 — 2024",
    location: "Algiers",
    description: "Bachelor’s degree in Software Engineering.",
  },
];

export const achievements = [
  {
    id: "tech-for-connect",
    title: "Tech For Connect Hackathon",
    distinction: "Safar project",
    issuer: "HUAWEI",
    year: "2026",
    image: "/certificates/build-weekend.svg",
    description: "Worked on Safar, an intelligent wildfire-risk detection concept focused on protecting rural environments.",
  },
  {
    id: "pexxelis",
    title: "Pexelis Hackathon",
    distinction: "Staff and organizer",
    issuer: "Open Mind Club",
    year: "2026",
    image: "/certificates/developer-club.svg",
    description: "Participated as a staff member and organizer.",
  },
  {
    id: "code-your-career",
    title: "Code Your Career Hackathon",
    distinction: "Winning team",
    issuer: "Open Mind Club",
    year: "2025",
    image: "/certificates/interface-sprint.svg",
    description: "Built DreamScout, a platform to help students find career opportunities.",
  },
  {
    id: "ideathon",
    title: "Ideathon",
    distinction: "ZeroWaste+ project",
    issuer: "Open Mind Club",
    year: "2024",
    image: "/certificates/open-source.svg",
    description: "Worked on ZeroWaste+, a project focused on sustainable smart agriculture.",
  },
] as const;

export const hackathons: BackgroundEntry[] = [
  {
    title: "Tech For Connect Hackathon",
    organization: "HUAWEI",
    period: "2026",
    description: "Worked on Safar, an intelligent wildfire-risk detection concept focused on protecting rural environments.",
  },
  {
    title: "Pexelis Hackathon",
    organization: "Open Mind Club",
    period: "2026",
    description: "Staff member and organizer.",
  },
  {
    title: "Code Your Career Hackathon — Winning Team",
    organization: "Open Mind Club",
    period: "2025",
    description: "Built DreamScout, a platform to help students find career opportunities.",
  },
  {
    title: "Ideathon",
    organization: "Open Mind Club",
    period: "2024",
    description: "Worked on ZeroWaste+, a project focused on sustainable smart agriculture.",
  },
];

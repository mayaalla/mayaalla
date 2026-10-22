// Sample content. Replace this file with your own profile and projects.
export const profile = {
  name: "David Johnson",
  introduction: "I'm a Frontend Developer & Digital Designer.",
  note: "I build thoughtful things for the web. Usually with a cup of tea.",
  avatar: "/projects/avatar.png",
  resumeUrl: "",
  email: "hello@example.com",
  phone: "+12025550123", // Fictional sample number; replace with your own.
  about: "I'm David, a developer and designer who enjoys turning complex ideas into simple, useful experiences. I care about the details: clear interfaces, accessible interactions, and things that feel good to use.",
  socials: [
    { name: "GitHub", url: "https://github.com/", icon: "github" },
    { name: "LinkedIn", url: "https://www.linkedin.com/", icon: "linkedin" },
  ],
} as const;

export const technologies = {
  react: { name: "React", category: "Interfaces", icon: "react" },
  next: { name: "Next.js", category: "Framework", icon: "next" },
  typescript: { name: "TypeScript", category: "Language", icon: "typescript" },
  tailwind: { name: "Tailwind CSS", category: "Styling", icon: "tailwind" },
  framer: { name: "Framer", category: "Design & development", icon: "framer" },
} as const;
export type Technology = keyof typeof technologies;

export type Project = {
  name: string;
  image: string;
  url: string;
  stack: Technology[];
  overview: string;
  challenge: string;
  approach: string;
};

// Reference products are used as illustrative portfolio entries.
// Case studies and stacks below are sample content, not authorship claims.
export const projects: Project[] = [
  {
    name: "FramerIt",
    image: "/projects/framerit.png",
    url: "https://framerit.com/",
    stack: ["next", "typescript", "tailwind"],
    overview: "A curated home for thoughtfully designed website templates, with a focus on helping people find the right starting point.",
    challenge: "Make a growing collection easy to browse while letting the designs themselves take the lead.",
    approach: "A quiet interface, generous previews, clear categories, and a consistent browsing experience across screen sizes.",
  },
  {
    name: "Framer",
    image: "/projects/framer.png",
    url: "https://www.framer.com/",
    stack: ["react", "typescript", "framer"],
    overview: "An expressive product website for a visual website builder, bringing the experience of the editor into the page.",
    challenge: "Present a powerful creative tool in a way that feels approachable to someone seeing it for the first time.",
    approach: "A direct headline, focused product imagery, and a simple path from exploration to trying the product.",
  },
  {
    name: "Contra",
    image: "/projects/contra.png",
    url: "https://contra.com/",
    stack: ["next", "react", "tailwind"],
    overview: "A welcoming workspace for independent creatives to connect, share their work, and manage projects.",
    challenge: "Bring several freelance workflows together without overwhelming the person using them.",
    approach: "A clear content hierarchy, reusable interface patterns, and an emphasis on the next useful action.",
  },
  {
    name: "Basics",
    image: "/projects/basics.png",
    url: "https://impartial-size-466015.framer.app/",
    stack: ["framer", "react", "typescript"],
    overview: "A minimal personal website that puts a person's work and interests at the center of the experience.",
    challenge: "Give a small portfolio enough personality while keeping navigation and project discovery effortless.",
    approach: "Restrained typography, a soft neutral palette, compact navigation, and carefully spaced project cards.",
  },
];

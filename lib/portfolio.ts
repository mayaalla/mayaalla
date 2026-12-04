export const profile = {
  name: "Maya Alla",
  introduction: "I'm a Software Engineer and Full Stack Developer.",
  note: "Based in Algiers, Algeria. I build applications from the interface to the API and database.",
  avatar: "/projects/avatar.png",
  resumeUrl: "https://drive.google.com/file/d/1BBfUcpZ269RczkFzpPvnjBMHjLCDSm48/view?usp=sharing",
  email: "mayaalla888@gmail.com",
  phone: "+213 667 279 510",
  phoneHref: "+213667279510",
  location: "Algiers, Algeria",
  about: "Software Engineer and Full Stack Developer, graduated with a Master’s in Software Engineering from USTHB in 2026.",
  socials: [
    { name: "GitHub", url: "https://github.com/mayaalla", icon: "github" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/maya-alla", icon: "linkedin" },
  ],
} as const;

export const technologies = {
  react: { name: "React", category: "Interfaces", icon: "react" },
  next: { name: "Next.js", category: "Framework", icon: "next" },
  typescript: { name: "TypeScript", category: "Language", icon: "typescript" },
  tailwind: { name: "Tailwind CSS", category: "Styling", icon: "tailwind" },
  framer: { name: "Framer", category: "Design & development", icon: "framer" },
  nodejs: { name: "Node.js", category: "Backend", icon: "nodejs" },
  express: { name: "Express.js", category: "Backend", icon: "express" },
  postgres: { name: "PostgreSQL", category: "Database", icon: "postgres" },
  drizzle: { name: "Drizzle", category: "Database", icon: "drizzle" },
  socketio: { name: "Socket.IO", category: "Backend", icon: "socketio" },
  prisma: { name: "Prisma", category: "Database", icon: "prisma" },
} as const;
export type Technology = keyof typeof technologies;

export type Project = {
  name: string;
  image: string;
  imageFit?: "cover" | "contain";
  liveUrl: string;
  caseStudyUrl: string;
  stack: Technology[];
  overview: string;
  challenge: string;
  approach: string;
};

export const projects: Project[] = [
  {
    name: "E-commerce application",
    image: "/projects/ecommerce-v2.png",
    imageFit: "contain",
    liveUrl: "https://maison-phi-six.vercel.app/",
    caseStudyUrl: "https://github.com/mayaalla/E-commerce_website_using_PERN_stack",
    stack: ["next", "nodejs", "express", "tailwind", "postgres", "drizzle"],
    overview: "A full-stack online store with an administration dashboard and delivery-company API integrations for shipment tracking and management.",
    challenge: "Build an online store with an administration dashboard and connected delivery workflows.",
    approach: "Developed the interface with TypeScript and Next.js, the API with Node.js and Express, and the data layer with PostgreSQL; integrated delivery-company APIs for shipment tracking and management.",
  },
  {
    name: "Hadra - Live chat app",
    image: "/projects/live-chat.png",
    liveUrl: "https://real-time-chat-app-xi-liart.vercel.app/login",
    caseStudyUrl: "https://github.com/mayaalla/Real-Time-ChatApp",
    stack: ["react", "nodejs", "express", "socketio", "postgres", "prisma"],
    overview: "A real-time chat app for private and group conversations, with conversation search and message editing and deletion.",
    challenge: "Deliver a responsive chat experience for private and group conversations.",
    approach: "Built the interface with React and the server with Node.js and Express, using Socket.IO for real-time events and PostgreSQL managed with Prisma.",
  },
];

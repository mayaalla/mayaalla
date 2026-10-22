export type StackSkill = {
  id: string;
  name: string;
  description: string;
  proficiency: number;
  // Devicon's bundled SVGs are served locally; no external image requests.
  icon: string;
};

export type StackCategory = {
  id: string;
  label: string;
  description?: string;
  skills: StackSkill[];
};

// Editable example content, not verified personal proficiency ratings.
// Replace the technologies and percentages with your own self-assessment.
export const stackCategories: StackCategory[] = [
  {
    id: "frontend",
    label: "Front end",
    skills: [
      { id: "react", name: "React", description: "Components & interactive interfaces", proficiency: 75, icon: "react/react-original.svg" },
      { id: "nextjs", name: "Next.js", description: "Routing & server-rendered pages", proficiency: 70, icon: "nextjs/nextjs-original.svg" },
      { id: "typescript", name: "TypeScript", description: "Types & reliable application code", proficiency: 75, icon: "typescript/typescript-original.svg" },
      { id: "javascript", name: "JavaScript", description: "The foundations of the web", proficiency: 80, icon: "javascript/javascript-original.svg" },
      { id: "tailwindcss", name: "Tailwind CSS", description: "Responsive layouts & design systems", proficiency: 80, icon: "tailwindcss/tailwindcss-original.svg" },
      { id: "react-native", name: "React Native", description: "Mobile interfaces with Expo", proficiency: 60, icon: "react/react-original.svg" },
    ],
  },
  {
    id: "backend",
    label: "Back end",
    skills: [
      { id: "nodejs", name: "Node.js", description: "Server-side JavaScript", proficiency: 75, icon: "nodejs/nodejs-original.svg" },
      { id: "express", name: "Express", description: "REST APIs & middleware", proficiency: 75, icon: "express/express-original.svg" },
      { id: "postgresql", name: "PostgreSQL", description: "Relational data & SQL queries", proficiency: 65, icon: "postgresql/postgresql-original.svg" },
      { id: "mongodb", name: "MongoDB", description: "Documents & flexible data models", proficiency: 60, icon: "mongodb/mongodb-original.svg" },
      { id: "redis", name: "Redis", description: "Caching & temporary data", proficiency: 55, icon: "redis/redis-original.svg" },
      { id: "socketio", name: "Socket.IO", description: "Live messages & real-time events", proficiency: 70, icon: "socketio/socketio-original.svg" },
    ],
  },
  {
    id: "devops",
    label: "Dev & Ops",
    skills: [
      { id: "git", name: "Git", description: "Version control & branching", proficiency: 80, icon: "git/git-original.svg" },
      { id: "github", name: "GitHub", description: "Repositories & collaboration", proficiency: 80, icon: "github/github-original.svg" },
      { id: "linux", name: "Linux", description: "Terminal & development environment", proficiency: 70, icon: "linux/linux-original.svg" },
      { id: "vercel", name: "Vercel", description: "Frontend previews & deployment", proficiency: 75, icon: "vercel/vercel-original.svg" },
      { id: "docker", name: "Docker", description: "Containers & local services", proficiency: 45, icon: "docker/docker-original.svg" },
      { id: "npm", name: "npm", description: "Packages & project scripts", proficiency: 80, icon: "npm/npm-original-wordmark.svg" },
    ],
  },
];

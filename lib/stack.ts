export type StackSkill = {
  id: string;
  name: string;
  // Bundled brand SVGs are served locally; no external image requests.
  icon: string;
};

export type StackCategory = {
  id: string;
  label: string;
  skills: StackSkill[];
};

// The progress-style archive keeps its original data in stack-progress.ts.
export const stackCategories: StackCategory[] = [
  {
    id: "frontend",
    label: "Front end",
    skills: [
      { id: "javascript", name: "JavaScript", icon: "javascript/javascript-original.svg" },
      { id: "html", name: "HTML", icon: "html5/html5-original.svg" },
      { id: "css", name: "CSS", icon: "css3/css3-original.svg" },
      { id: "react", name: "React", icon: "react/react-original.svg" },
      { id: "nextjs", name: "Next.js", icon: "nextjs/nextjs-original.svg" },
      { id: "tailwindcss", name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original.svg" },
      { id: "typescript", name: "TypeScript", icon: "typescript/typescript-original.svg" },
      { id: "vuejs", name: "Vue.js", icon: "vuejs/vuejs-original.svg" },
      { id: "angular", name: "Angular", icon: "angular/angular-original.svg" },
      { id: "react-native", name: "React Native", icon: "react/react-original.svg" },
      { id: "framer", name: "Framer", icon: "framer/framer-original.svg" },
      { id: "figma", name: "Figma", icon: "figma/figma-original.svg" },
    ],
  },
  {
    id: "backend",
    label: "Back end",
    skills: [
      { id: "typescript", name: "TypeScript", icon: "typescript/typescript-original.svg" },
      { id: "nodejs", name: "Node.js", icon: "nodejs/nodejs-original.svg" },
      { id: "express", name: "Express.js", icon: "express/express-original.svg" },
      { id: "nestjs", name: "NestJS", icon: "nestjs/nestjs-original.svg" },
      { id: "redis", name: "Redis", icon: "redis/redis-original.svg" },
      { id: "mongodb", name: "MongoDB", icon: "mongodb/mongodb-original.svg" },
      { id: "postgresql", name: "PostgreSQL", icon: "postgresql/postgresql-original.svg" },
      { id: "socketio", name: "Socket.IO", icon: "socketio/socketio-original.svg" },
      { id: "prisma", name: "Prisma", icon: "prisma/prisma-original.svg" },
      { id: "drizzle", name: "Drizzle", icon: "drizzle/drizzle-original.svg" },
      { id: "mysql", name: "MySQL", icon: "mysql/mysql-original.svg" },
      { id: "laravel", name: "Laravel", icon: "laravel/laravel-original.svg" },
    ],
  },
  {
    id: "devops",
    label: "Dev & Ops",
    skills: [
      { id: "git", name: "Git", icon: "git/git-original.svg" },
      { id: "github", name: "GitHub", icon: "github/github-original.svg" },
      { id: "linux", name: "Linux", icon: "linux/linux-original.svg" },
      { id: "vercel", name: "Vercel", icon: "vercel/vercel-original.svg" },
      { id: "docker", name: "Docker", icon: "docker/docker-original.svg" },
      { id: "npm", name: "npm", icon: "npm/npm-original-wordmark.svg" },
    ],
  },
];

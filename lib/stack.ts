export type StackSkill = {
  id: string;
  name: string;
  icon?: string;
};

export type StackCategory = {
  id: string;
  label: string;
  skills: StackSkill[];
};

export const stackCategories: StackCategory[] = [
  {
    id: "frontend",
    label: "Frontend & languages",
    skills: [
      { id: "typescript", name: "TypeScript", icon: "typescript-original.svg" },
      { id: "javascript", name: "JavaScript", icon: "javascript-original.svg" },
      { id: "python", name: "Python", icon: "python-svgrepo-com.svg" },
      { id: "php", name: "PHP", icon: "php-original.svg" },
      // { id: "sql", name: "SQL" },
      { id: "html", name: "HTML", icon: "html5-original.svg" },
      { id: "css", name: "CSS", icon: "css3-original.svg" },
      { id: "react", name: "React", icon: "react-original.svg" },
      { id: "nextjs", name: "Next.js", icon: "nextjs-original.svg" },
      { id: "react-native", name: "React Native", icon: "react-original.svg" },
      // { id: "react-query", name: "React Query" },
      { id: "tailwindcss", name: "Tailwind CSS", icon: "tailwindcss-original.svg" },
      // { id: "responsive-design", name: "Responsive Web Design" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    skills: [
      { id: "nodejs", name: "Node.js", icon: "nodejs-original.svg" },
      { id: "express", name: "Express.js", icon: "express-original.svg" },
      { id: "fastapi", name: "FastAPI", icon: "fastapi-svgrepo-com.svg" },
      { id: "prisma", name: "Prisma", icon: "prisma-original.svg" },
      { id: "redis", name: "Redis", icon: "redis-original.svg" },
      // { id: "rest-api", name: "REST APIs" },
      { id: "socketio", name: "WebSocket", icon: "socketio-original.svg" },
    ],
  },
  {
    id: "data-tools",
    label: "Data & tools",
    skills: [
      { id: "postgresql", name: "PostgreSQL", icon: "postgresql-original.svg" },
      { id: "mysql", name: "MySQL", icon: "mysql-original.svg" },
      { id: "mongodb", name: "MongoDB", icon: "mongodb-original.svg" },
      { id: "oracle", name: "Oracle DB", icon: "oracle-svgrepo-com.svg" },
      { id: "git", name: "Git", icon: "git-original.svg" },
      { id: "github", name: "GitHub", icon: "github-original.svg" },
      { id: "docker", name: "Docker", icon: "docker-original.svg" },
      { id: "figma", name: "Figma", icon: "figma-original.svg" },
      // {id: "framer", name: "Framer", icon: "framer.svg"},
      // { id: "ui-ux", name: "UI/UX Design" },
      // { id: "collaboration", name: "Teamwork & collaboration" },
    ],
  },
];

import { LogoCloud } from "@/components/ui/logo-cloud-4";
import DockerLogo from "@/assets/icons/docker-svgrepo-com.svg";
import GitLogo from "@/assets/icons/git-svgrepo-com.svg";
import MongoDBLogo from "@/assets/icons/mongodb-svgrepo-com.svg";
import MySQLLogo from "@/assets/icons/mysql-svgrepo-com.svg";
import NextLogo from "@/assets/icons/next-js-svgrepo-com.svg";
import NodeLogo from "@/assets/icons/nodejs-icon-svgrepo-com.svg";
import PostgreSQLLogo from "@/assets/icons/postgresql-svgrepo-com.svg";
import PrismaLogo from "@/assets/icons/prisma-svgrepo-com.svg";
import PythonLogo from "@/assets/icons/python-svgrepo-com.svg";
import ReactLogo from "@/assets/icons/react-svgrepo-com (1).svg";
import RedisLogo from "@/assets/icons/redis-svgrepo-com.svg";
import SocketLogo from "@/assets/icons/socket-svgrepo-com.svg";
import TailwindLogo from "@/assets/icons/tailwindcss-icon-svgrepo-com.svg";
import TypeScriptLogo from "@/assets/icons/typescript-icon-svgrepo-com.svg";
import ViteLogo from "@/assets/icons/vite-svgrepo-com.svg";

const featuredLogos = [
  { src: ReactLogo, alt: "React" },
  { src: NextLogo, alt: "Next.js" },
  { src: TypeScriptLogo, alt: "TypeScript" },
  { src: TailwindLogo, alt: "Tailwind CSS" },
  { src: ViteLogo, alt: "Vite" },
  { src: NodeLogo, alt: "Node.js" },
  { src: PythonLogo, alt: "Python" },
  { src: DockerLogo, alt: "Docker" },
  { src: PrismaLogo, alt: "Prisma" },
  { src: PostgreSQLLogo, alt: "PostgreSQL" },
  { src: MongoDBLogo, alt: "MongoDB" },
  { src: RedisLogo, alt: "Redis" },
  { src: GitLogo, alt: "Git" },
  { src: MySQLLogo, alt: "MySQL" },
  { src: SocketLogo, alt: "Socket.IO" },
];

export function PortfolioLogoCloud() {
  return <LogoCloud logos={featuredLogos} />;
}

import { SiFramer, SiNextdotjs, SiReact, SiTailwindcss, SiTypescript } from "react-icons/si";
import { technologies, type Technology } from "@/lib/portfolio";

const logos = {
  react: SiReact,
  next: SiNextdotjs,
  typescript: SiTypescript,
  tailwind: SiTailwindcss,
  framer: SiFramer,
};

export function StackItem({ technology }: { technology: Technology }) {
  const item = technologies[technology];
  const Icon = logos[item.icon];
  return (
    <span className="stack-item">
      <Icon width={14} height={14} aria-hidden="true" className="stack-logo" />
      <span>{item.name}</span>
    </span>
  );
}

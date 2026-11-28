import {
  siDocker,
  siFastapi,
  siNextdotjs,
  siPostgresql,
  siTypescript,
  siZod,
  siFramer,
  siMongodb,
  siPython,
  siReact,
  siReactquery,
  siRedis,
  siShadcnui,
  siTailwindcss,
  siXyflow,
} from "simple-icons";

export const skills = [
  {
    name: "FastAPI",
    icon: siFastapi,
  },
  {
    name: "React",
    icon: siReact,
  },
  {
    name: "TypeScript",
    icon: siTypescript,
  },
  {
    name: "Next.js",
    icon: siNextdotjs,
  },
  {
    name: "Tailwind CSS",
    icon: siTailwindcss,
  },
  {
    name: "React Query",
    icon: siReactquery,
  },
  {
    name: "React Flow",
    icon: siXyflow,
  },
  {
    name: "Shadcn UI",
    icon: siShadcnui,
  },
  {
    name: "Python",
    icon: siPython,
  },
  {
    name: "MongoDB",
    icon: siMongodb,
  },
  {
    name: "Redis",
    icon: siRedis,
  },
  {
    name: "PostgreSQL",
    icon: siPostgresql,
  },
  {
    name: "Docker",
    icon: siDocker,
  },
  {
    name: "Zod",
    icon: siZod,
  },
  {
    name: "Framer Motion",
    icon: siFramer,
  },
];

export const SkillIcon = ({ name, icon }: { name: string; icon: any }) => {
  return (
    <svg
      viewBox="0 0 40 40"
      className="w-6 h-6 lg:w-10 lg:h-10 text-neutral-700 dark:text-neutral-100"
      fill="currentColor"
      dangerouslySetInnerHTML={{
        __html: icon.svg.replace(/fill="[^"]*"/g, 'fill="currentColor"'),
      }}
    />
  );
};

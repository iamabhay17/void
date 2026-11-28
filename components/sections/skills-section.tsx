import { SkillIcon, skills } from "@/data/skills";
import { SectionHeading } from "@/components/molecules/section-heading";
import * as Fade from "@/components/motion/fade";

type Skill = (typeof skills)[number];

/** Grouped by what each tool does in a project, not alphabetically. */
const GROUPS: { title: string; items: string[] }[] = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  {
    title: "Libraries",
    items: ["React Query", "React Flow", "Shadcn UI", "Zod", "Framer Motion"],
  },
  { title: "Backend", items: ["Python", "FastAPI"] },
  { title: "Data & infra", items: ["MongoDB", "PostgreSQL", "Redis", "Docker"] },
];

const byName = new Map<string, Skill>(skills.map((s) => [s.name, s]));

function SkillRow({ skill }: { skill: Skill }) {
  return (
    <li className="group/skill flex items-center gap-2.5 py-1.5">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-card transition-colors duration-200 group-hover/skill:border-emerald-700/30 dark:group-hover/skill:border-emerald-500/30 [&_svg]:size-3.5! [&_svg]:text-muted-foreground [&_svg]:transition-colors [&_svg]:duration-200 group-hover/skill:[&_svg]:text-emerald-700 dark:group-hover/skill:[&_svg]:text-emerald-400">
        <SkillIcon name={skill.name} icon={skill.icon} />
      </span>
      <span className="text-paragraph-sm text-muted-foreground transition-[color,transform] duration-200 group-hover/skill:translate-x-0.5 group-hover/skill:text-foreground">
        {skill.name}
      </span>
    </li>
  );
}

export function SkillsSection() {
  return (
    <section>
      <SectionHeading title="Stack" />
      <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 md:gap-x-0 md:divide-x md:divide-border">
        {GROUPS.map((group) => (
          <Fade.Item key={group.title} className="md:px-6 md:first:pl-0 md:last:pr-0">
            <h3 className="mb-3 text-label-xs uppercase tracking-[0.06em] text-muted-foreground">
              {group.title}
            </h3>
            <ul>
              {group.items.map((name) => {
                const skill = byName.get(name);
                return skill ? <SkillRow key={name} skill={skill} /> : null;
              })}
            </ul>
          </Fade.Item>
        ))}
      </div>
    </section>
  );
}

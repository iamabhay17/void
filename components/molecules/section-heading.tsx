import * as Fade from "@/components/motion/fade";
import { cn } from "@/lib/utils";

/** Plain section title with an optional action (e.g. "View all") on the right. */
export function SectionHeading({
  title,
  action,
  className,
}: {
  title: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <Fade.Item>
      <div className={cn("mb-6 flex items-baseline justify-between gap-4 md:mb-8", className)}>
        <h2 className="text-label-lg md:text-title-h6 text-foreground">{title}</h2>
        {action}
      </div>
    </Fade.Item>
  );
}

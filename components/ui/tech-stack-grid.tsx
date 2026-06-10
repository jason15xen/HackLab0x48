import { Stagger, StaggerChild } from "@/components/ui/motion";
import { techStack } from "@/lib/data";

type TechGroup = {
  category: string;
  items: readonly string[] | string[];
};

interface TechStackGridProps {
  columns?: "two" | "three";
  className?: string;
  groups?: TechGroup[];
}

export function TechStackGrid({ columns = "three", className = "", groups = techStack }: TechStackGridProps) {
  const colClass =
    columns === "two"
      ? "grid-cols-1 sm:grid-cols-2"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <Stagger className={`grid-equal grid ${colClass} gap-4 ${className}`} stagger={0.06}>
      {groups.map((group) => (
        <StaggerChild key={group.category} className="h-full">
          <div className="uniform-card glass-card p-5 rounded-xl tech-stack-card">
            <p className="text-label mb-3">{group.category}</p>
            <div className="uniform-card-tags">
              {group.items.map((item) => (
                <span key={item} className="tech-tag">{item}</span>
              ))}
            </div>
          </div>
        </StaggerChild>
      ))}
    </Stagger>
  );
}

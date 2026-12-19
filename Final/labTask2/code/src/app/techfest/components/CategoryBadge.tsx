import type { EventCategory } from "../data";

const badgeClasses: Record<EventCategory, string> = {
  Coding: "inline-flex rounded-full px-3 py-1 text-xs font-semibold bg-purple-100 text-purple-700",
  Workshop: "inline-flex rounded-full px-3 py-1 text-xs font-semibold bg-teal-100 text-teal-700",
  Showcase: "inline-flex rounded-full px-3 py-1 text-xs font-semibold bg-orange-100 text-orange-700",
};

export function CategoryBadge({ category }: { category: EventCategory }) {
  return (
    <span className={badgeClasses[category]}>{category}</span>
  );
}

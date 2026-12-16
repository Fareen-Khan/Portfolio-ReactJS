import { Badge } from "@/components/ui/badge";

export function TechBadges({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2 mt-2">
      {items.map((item) => (
        <li key={item}>
          <Badge className="bg-zinc-800 text-gray-300 px-3 py-1 text-sm sm:text-base lg:text-sm rounded-full">
            {item}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

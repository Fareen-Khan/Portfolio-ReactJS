import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/** Transparent card that gains a subtle blur and ring on hover. */
export function SurfaceCard({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <Card
      className={cn(
        "bg-transparent border-0 transition-all duration-300 ease-in-out",
        "hover:backdrop-blur-xs hover:backdrop-opacity-75 hover:ring-[0.25px] hover:ring-inset hover:ring-gray-800",
        className,
      )}
    >
      <CardContent>{children}</CardContent>
    </Card>
  );
}

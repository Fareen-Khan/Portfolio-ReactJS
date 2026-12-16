import { Card, CardContent } from "@/components/ui/card";
import { profile } from "@/data/profile";

export function Bio() {
  return (
    <section id="bio" aria-label="About me" className="text-gray-400 space-y-4">
      <Card className="bg-transparent border-0 text-gray-400">
        <CardContent className="space-y-4 hover:backdrop-blur-xs hover:backdrop-opacity-75">
          {profile.bio.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}

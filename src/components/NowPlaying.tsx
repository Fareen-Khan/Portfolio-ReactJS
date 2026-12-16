import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useNowPlaying } from "@/hooks/useNowPlaying";
import { profile } from "@/data/profile";

export function NowPlaying() {
  const track = useNowPlaying(profile.statsFmUser);
  if (!track) return null;

  return (
    <a
      href={track.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${track.isPlaying ? "Now playing" : "Last played"}: ${track.title} by ${track.artist}`}
      className="mt-4 flex items-center space-x-4 rounded-lg px-4 py-3 transition-colors duration-200 hover:backdrop-blur-xs hover:backdrop-opacity-75 hover:ring-[0.25px] hover:ring-inset hover:ring-gray-800"
    >
      <Avatar className="w-20 h-20 rounded-lg overflow-hidden">
        <AvatarImage src={track.imageUrl} alt="" />
        <AvatarFallback>🎵</AvatarFallback>
      </Avatar>
      <div className="text-left text-gray-300 text-sm">
        <p className="font-medium text-base">{track.title}</p>
        <p>by {track.artist}</p>
        {track.album && <p className="italic line-clamp-1">on {track.album}</p>}
      </div>
    </a>
  );
}

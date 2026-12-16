import { useEffect, useState } from "react";
import { useNowPlaying } from "@/hooks/useNowPlaying";

/** Compact "now playing" pill, fixed bottom-left. Hidden until the landing is mostly scrolled past. */
export default function NowPlaying({ user }: { user: string }) {
  const track = useNowPlaying(user);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const landing = document.getElementById("landing");
    if (!landing || !("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    // Show once less than 40% of the landing is still visible (scrolled past ~60%).
    const io = new IntersectionObserver(
      ([entry]) => setShown(entry.intersectionRatio < 0.4),
      { threshold: [0, 0.4, 1] },
    );
    io.observe(landing);
    return () => io.disconnect();
  }, []);

  if (!track) return null;

  const label = `${track.isPlaying ? "Now playing" : "Last played"}: ${track.title} by ${track.artist}. Opens in Spotify.`;

  return (
    <div
      aria-hidden={!shown}
      className={`fixed bottom-5 left-5 z-50 max-w-[18rem] transition-[opacity,transform] duration-500 max-[379px]:hidden motion-reduce:transition-none ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <a
        href={track.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        tabIndex={shown ? 0 : -1}
        className="flex items-center gap-3 rounded-full border border-line bg-card/90 py-1.5 pl-1.5 pr-4 no-underline shadow-lg backdrop-blur transition-colors hover:border-soft"
      >
        {track.imageUrl ? (
          <img src={track.imageUrl} alt="" width={36} height={36} className="size-9 shrink-0 rounded-full object-cover" />
        ) : (
          <span className="size-9 shrink-0 rounded-full bg-accent" aria-hidden="true" />
        )}
        <span className="min-w-0">
          <span className="flex items-center gap-1.5 font-mono text-[0.65rem] leading-none text-accent">
            {track.isPlaying && (
              <span className="eq" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            )}
            {track.isPlaying ? "now playing" : "last played"}
          </span>
          <span className="mt-1 block truncate text-xs">
            {track.title} <span className="text-soft">· {track.artist}</span>
          </span>
        </span>
      </a>
    </div>
  );
}

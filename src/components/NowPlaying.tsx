import { useEffect, useState } from "react";
import { useNowPlaying } from "@/hooks/useNowPlaying";

const CARD =
  "flex min-h-[16rem] flex-col rounded-2xl border border-line bg-card p-6";

function mmss(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

function Record({ imageUrl, spinning }: { imageUrl: string; spinning: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`relative size-[88px] shrink-0 rounded-full border border-line bg-[#0c0b0a] ${
        spinning ? "record-spin" : ""
      }`}
    >
      <div className="absolute inset-[7px] rounded-full border border-white/10" />
      <div className="absolute inset-[16px] rounded-full border border-white/10" />
      <div className="absolute inset-[24px] rounded-full border border-white/5" />
      {imageUrl ? (
        <img
          src={imageUrl}
          alt=""
          width={36}
          height={36}
          className="absolute left-1/2 top-1/2 size-9 -translate-x-1/2 -translate-y-1/2 rounded-full object-cover"
        />
      ) : (
        <div className="absolute left-1/2 top-1/2 size-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
      )}
      <div className="absolute left-1/2 top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0c0b0a]" />
    </div>
  );
}

function Skeleton() {
  return (
    <div className={CARD} aria-hidden="true">
      <div className="flex items-center gap-5">
        <div className="size-[88px] shrink-0 animate-pulse rounded-full bg-line" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-24 animate-pulse rounded bg-line" />
          <div className="h-5 w-3/4 animate-pulse rounded bg-line" />
          <div className="h-3 w-1/2 animate-pulse rounded bg-line" />
        </div>
      </div>
    </div>
  );
}

export default function NowPlaying({ user }: { user: string }) {
  const { track, recent, progressMs, durationMs, fetchedAt, settled } = useNowPlaying(user);
  const [now, setNow] = useState(() => Date.now());
  const playing = track?.isPlaying ?? false;

  // Interpolate the progress bar between polls, only while visible.
  useEffect(() => {
    if (!playing) return;
    let id: number | undefined;
    const start = () => {
      if (id === undefined) id = window.setInterval(() => setNow(Date.now()), 1000);
    };
    const stop = () => {
      window.clearInterval(id);
      id = undefined;
    };
    const onVisibility = () => (document.hidden ? stop() : (setNow(Date.now()), start()));
    if (!document.hidden) start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      stop();
    };
  }, [playing]);

  if (!settled) return <Skeleton />;

  if (!track) {
    return (
      <div className={`${CARD} items-center justify-center text-center`}>
        <p className="font-mono text-xs text-soft">last played</p>
        <p className="mt-2 font-serif text-xl">Nothing playing right now</p>
      </div>
    );
  }

  const hasProgress = progressMs !== null && durationMs !== null;
  const elapsed = hasProgress
    ? Math.min(durationMs, progressMs + Math.max(0, now - fetchedAt))
    : 0;
  const pct = hasProgress ? (elapsed / durationMs) * 100 : 0;
  const label = `${track.isPlaying ? "Now playing" : "Last played"}: ${track.title} by ${track.artist}${
    track.album ? `, from ${track.album}` : ""
  }. Opens in Spotify.`;

  return (
    <a
      href={track.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`${CARD} no-underline transition-colors hover:border-soft`}
    >
      <div className="flex items-center gap-5">
        <Record imageUrl={track.imageUrl} spinning={track.isPlaying} />
        <div className="min-w-0">
          <p className="font-mono text-xs text-accent">
            {track.isPlaying ? "▶ now playing" : "last played"}
          </p>
          <p className="mt-1 truncate font-serif text-xl leading-snug">{track.title}</p>
          <p className="truncate text-sm text-soft">
            {track.artist}
            {track.album ? ` · ${track.album}` : ""}
          </p>
        </div>
      </div>

      {hasProgress && (
        <div className="mt-6">
          <div className="h-1 w-full overflow-hidden rounded-full bg-line">
            <div className="h-full bg-accent" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-1.5 flex justify-between font-mono text-xs text-soft">
            <span>{mmss(elapsed)}</span>
            <span>{mmss(durationMs)}</span>
          </div>
        </div>
      )}

      <div className="mt-auto pt-5">
        <p className="font-mono text-xs text-soft">recently played</p>
        <ul className="mt-2 space-y-1 text-sm text-soft">
          {recent.map((r) => (
            <li key={`${r.title}|${r.artist}`} className="truncate">
              {r.title} · {r.artist}
            </li>
          ))}
        </ul>
      </div>
    </a>
  );
}

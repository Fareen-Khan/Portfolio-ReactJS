import { useEffect, useId, useRef, useState } from "react";
import { useNowPlaying } from "@/hooks/useNowPlaying";
import { formatAgo } from "@/lib/format";

const MAX_ROWS = 4;

/** Compact "now playing" pill, fixed bottom-left. Hidden until the landing is mostly scrolled past. */
export default function NowPlaying({ user }: { user: string }) {
  const { track, recent } = useNowPlaying(user);
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);
  // Pinned = opened by click/tap, so moving the pointer away doesn't close it.
  const [pinned, setPinned] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const leaveTimer = useRef(0);
  const panelId = useId();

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

  const close = () => {
    clearTimeout(leaveTimer.current);
    setOpen(false);
    setPinned(false);
  };

  useEffect(() => {
    if (!shown) close();
  }, [shown]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      buttonRef.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(leaveTimer.current), []);

  if (!track) return null;

  const label = `${track.isPlaying ? "Now playing" : "Last played"}: ${track.title} by ${track.artist}. Show recently played tracks.`;

  const rows = [
    ...(track.isPlaying
      ? [{ title: track.title, artist: track.artist, imageUrl: track.imageUrl, link: track.link, when: "now" }]
      : []),
    ...recent.map((r) => ({ title: r.title, artist: r.artist, imageUrl: r.imageUrl, link: r.link, when: formatAgo(r.playedAt) })),
  ].slice(0, MAX_ROWS);

  // Hover only opens for a mouse; touch uses the click/tap path.
  const onEnter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !shown) return;
    clearTimeout(leaveTimer.current);
    setOpen(true);
  };
  const onLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || pinned) return;
    leaveTimer.current = window.setTimeout(() => setOpen(false), 150);
  };
  const onClick = () => {
    if (open && pinned) return close();
    setOpen(true);
    setPinned(true);
  };

  return (
    <div
      ref={rootRef}
      aria-hidden={!shown}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      className={`fixed bottom-5 left-5 z-50 max-w-[min(18rem,calc(100vw-2.5rem))] transition-[opacity,transform] duration-500 motion-reduce:transition-none ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <div
        id={panelId}
        hidden={!open}
        className="pill-panel absolute bottom-full left-0 mb-2 w-[min(18rem,calc(100vw-2.5rem))] rounded-2xl border border-line bg-card/95 p-2 shadow-lg backdrop-blur"
      >
        <p className="px-2 pb-1 pt-1 font-mono text-[0.65rem] text-soft">recently played</p>
        <ul>
          {rows.map((r, i) => {
            const body = (
              <>
                {r.imageUrl ? (
                  <img src={r.imageUrl} alt="" width={32} height={32} loading="lazy" className="size-8 shrink-0 rounded object-cover" />
                ) : (
                  <span className="size-8 shrink-0 rounded bg-accent" aria-hidden="true" />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs">{r.title}</span>
                  <span className="block truncate text-[0.7rem] text-soft">{r.artist}</span>
                </span>
                <span className="shrink-0 font-mono text-[0.65rem] text-soft">{r.when}</span>
              </>
            );
            const cls = "flex items-center gap-3 rounded-lg px-2 py-1.5 no-underline";
            return (
              <li key={`${r.title}-${i}`}>
                {r.link ? (
                  <a
                    href={r.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${r.title} by ${r.artist}, ${r.when}. Opens in Spotify.`}
                    tabIndex={open ? 0 : -1}
                    className={`${cls} transition-colors hover:bg-line/50`}
                  >
                    {body}
                  </a>
                ) : (
                  <div className={cls}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      <button
        ref={buttonRef}
        type="button"
        onClick={onClick}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={label}
        tabIndex={shown ? 0 : -1}
        className="flex w-full items-center gap-3 rounded-full border border-line bg-card/90 py-1.5 pl-1.5 pr-4 text-left shadow-lg backdrop-blur transition-colors hover:border-soft"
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
      </button>
    </div>
  );
}

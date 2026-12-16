import { useEffect, useState } from "react";
import type { RecentTrack, Track } from "@/lib/types";

const POLL_MS = 10000;
/** The recent-streams list changes slowly, so it is refetched far less often than "current". */
const RECENT_MS = 60000;
const RECENT_LIMIT = 5;

type StatsFmTrack = {
  name?: string;
  artists?: { name?: string }[];
  albums?: { name?: string; image?: string }[];
  externalIds?: { spotify?: string[] };
};

type CurrentResponse = { item?: { isPlaying?: boolean; track?: StatsFmTrack } };
type RecentItem = { endTime?: string; track?: StatsFmTrack };
type RecentResponse = { items?: RecentItem[] };

async function getJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res.json() as Promise<T>;
}

const spotifyLink = (t: StatsFmTrack | undefined) => {
  const id = t?.externalIds?.spotify?.[0];
  return id ? `https://open.spotify.com/track/${id}` : null;
};

function toTrack(t: StatsFmTrack | undefined, isPlaying: boolean): Track | null {
  const link = spotifyLink(t);
  if (!t?.name || !link) return null;
  return {
    title: t.name,
    artist: t.artists?.[0]?.name ?? "Unknown artist",
    album: t.albums?.[0]?.name ?? "",
    imageUrl: t.albums?.[0]?.image ?? "",
    link,
    isPlaying,
  };
}

function toRecent(item: RecentItem): RecentTrack | null {
  const t = item.track;
  const playedAt = item.endTime ? Date.parse(item.endTime) : NaN;
  if (!t?.name || Number.isNaN(playedAt)) return null;
  return {
    title: t.name,
    artist: t.artists?.[0]?.name ?? "Unknown artist",
    imageUrl: t.albums?.[0]?.image ?? "",
    link: spotifyLink(t),
    playedAt,
  };
}

/**
 * The user's current (or most recent) track from stats.fm, plus their last few
 * streams. Polls while the tab is visible; on a failed request it keeps showing
 * the last good data.
 */
export function useNowPlaying(user: string): { track: Track | null; recent: RecentTrack[] } {
  const [track, setTrack] = useState<Track | null>(null);
  const [recent, setRecent] = useState<RecentTrack[]>([]);

  useEffect(() => {
    const base = `https://api.stats.fm/api/v1/users/${encodeURIComponent(user)}/streams`;
    let controller: AbortController | null = null;
    let timer: number | undefined;
    let items: RecentItem[] = [];
    let recentAt = 0;
    let wasPlaying = false;

    async function load() {
      controller?.abort();
      controller = new AbortController();
      const { signal } = controller;
      try {
        const current = await getJson<CurrentResponse>(`${base}/current`, signal);
        const isPlaying = current.item?.isPlaying ?? false;
        // Refetch the list when stale, or right after playback stops (a new stream was just logged).
        const stale = Date.now() - recentAt >= RECENT_MS - 1000 || items.length === 0;
        if (stale || (wasPlaying && !isPlaying)) {
          const res = await getJson<RecentResponse>(`${base}/recent?limit=${RECENT_LIMIT}`, signal);
          items = res.items ?? [];
          recentAt = Date.now();
          setRecent(items.map(toRecent).filter((r): r is RecentTrack => r !== null));
        }
        wasPlaying = isPlaying;
        const raw = isPlaying ? current.item?.track : items[0]?.track;
        const next = toTrack(raw, isPlaying);
        if (next) setTrack(next);
      } catch (error) {
        if (signal.aborted) return;
        console.error("Error fetching stats.fm data:", error);
      }
    }

    function start() {
      if (timer !== undefined) return;
      load();
      timer = window.setInterval(load, POLL_MS);
    }

    function stop() {
      window.clearInterval(timer);
      timer = undefined;
      controller?.abort();
    }

    const onVisibility = () => (document.hidden ? stop() : start());

    if (!document.hidden) start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      stop();
    };
  }, [user]);

  return { track, recent };
}

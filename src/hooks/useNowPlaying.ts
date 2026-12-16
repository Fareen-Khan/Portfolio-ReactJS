import { useEffect, useState } from "react";
import type { NowPlayingState, RecentTrack, Track } from "@/lib/types";

const POLL_MS = 5000;
const RECENT_COUNT = 3;

type StatsFmTrack = {
  name?: string;
  artists?: { name?: string }[];
  albums?: { name?: string; image?: string }[];
  durationMs?: number;
  externalIds?: { spotify?: string[] };
};

type CurrentResponse = {
  item?: { isPlaying?: boolean; progressMs?: number; track?: StatsFmTrack };
};
type RecentResponse = { items?: { track?: StatsFmTrack }[] };

async function getJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res.json() as Promise<T>;
}

function toTrack(t: StatsFmTrack | undefined, isPlaying: boolean): Track | null {
  const spotifyId = t?.externalIds?.spotify?.[0];
  if (!t?.name || !spotifyId) return null;
  return {
    title: t.name,
    artist: t.artists?.[0]?.name ?? "Unknown artist",
    album: t.albums?.[0]?.name ?? "",
    imageUrl: t.albums?.[0]?.image ?? "",
    link: `https://open.spotify.com/track/${spotifyId}`,
    isPlaying,
  };
}

/** The first few distinct tracks that are not the one being shown. */
function pickRecent(items: RecentResponse["items"], shown: Track): RecentTrack[] {
  const seen = new Set([`${shown.title}|${shown.artist}`]);
  const out: RecentTrack[] = [];
  for (const item of items ?? []) {
    const t = item.track;
    const title = t?.name;
    if (!title) continue;
    const artist = t.artists?.[0]?.name ?? "Unknown artist";
    const key = `${title}|${artist}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ title, artist });
    if (out.length === RECENT_COUNT) break;
  }
  return out;
}

const INITIAL: NowPlayingState = {
  track: null,
  recent: [],
  progressMs: null,
  durationMs: null,
  fetchedAt: 0,
  settled: false,
};

/**
 * The user's current (or most recent) track from stats.fm, plus recent
 * history and playback progress. Polls while the tab is visible; on a failed
 * request it keeps showing the last good data.
 */
export function useNowPlaying(user: string): NowPlayingState {
  const [state, setState] = useState<NowPlayingState>(INITIAL);

  useEffect(() => {
    const base = `https://api.stats.fm/api/v1/users/${encodeURIComponent(user)}/streams`;
    let controller: AbortController | null = null;
    let timer: number | undefined;

    async function load() {
      controller?.abort();
      controller = new AbortController();
      const { signal } = controller;
      try {
        const [current, recent] = await Promise.all([
          getJson<CurrentResponse>(`${base}/current`, signal),
          getJson<RecentResponse>(`${base}/recent?limit=10`, signal),
        ]);
        const isPlaying = current.item?.isPlaying ?? false;
        const raw = isPlaying ? current.item?.track : recent.items?.[0]?.track;
        const track = toTrack(raw, isPlaying);
        if (!track) {
          setState((s) => ({ ...s, settled: true }));
          return;
        }
        const progress = current.item?.progressMs;
        const duration = raw?.durationMs;
        const hasProgress =
          isPlaying && typeof progress === "number" && typeof duration === "number" && duration > 0;
        setState({
          track,
          // When not playing, the newest recent item is the track itself.
          recent: pickRecent(recent.items, track),
          progressMs: hasProgress ? progress : null,
          durationMs: hasProgress ? duration : null,
          fetchedAt: Date.now(),
          settled: true,
        });
      } catch (error) {
        if (signal.aborted) return;
        console.error("Error fetching stats.fm data:", error);
        setState((s) => (s.settled ? s : { ...s, settled: true }));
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

  return state;
}

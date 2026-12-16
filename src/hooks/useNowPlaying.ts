import { useEffect, useState } from "react";
import type { Track } from "@/lib/types";

const POLL_MS = 10000;

type StatsFmTrack = {
  name?: string;
  artists?: { name?: string }[];
  albums?: { name?: string; image?: string }[];
  externalIds?: { spotify?: string[] };
};

type CurrentResponse = { item?: { isPlaying?: boolean; track?: StatsFmTrack } };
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

/**
 * The user's current (or most recent) track from stats.fm. Polls while the tab
 * is visible; on a failed request it keeps showing the last good data.
 */
export function useNowPlaying(user: string): Track | null {
  const [track, setTrack] = useState<Track | null>(null);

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
          getJson<RecentResponse>(`${base}/recent?limit=1`, signal),
        ]);
        const isPlaying = current.item?.isPlaying ?? false;
        const raw = isPlaying ? current.item?.track : recent.items?.[0]?.track;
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

  return track;
}

export type Track = {
  title: string;
  artist: string;
  album: string;
  imageUrl: string;
  link: string;
  isPlaying: boolean;
};

/** A previously played track, shown in the "recently played" list. */
export type RecentTrack = {
  title: string;
  artist: string;
};

export type NowPlayingState = {
  /** Current track, or the most recent one when nothing is playing. */
  track: Track | null;
  /** Up to 3 recent distinct tracks, excluding `track`. */
  recent: RecentTrack[];
  /** Position in the current track at `fetchedAt`; only while playing. */
  progressMs: number | null;
  /** Length of the current track; only while playing. */
  durationMs: number | null;
  /** Timestamp (ms since epoch) at which progressMs was observed. */
  fetchedAt: number;
  /** True once the first request has finished, successfully or not. */
  settled: boolean;
};

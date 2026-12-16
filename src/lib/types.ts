export type Track = {
  title: string;
  artist: string;
  album: string;
  imageUrl: string;
  /** Spotify URL, when the stream carries a Spotify ID. */
  link: string | null;
  isPlaying: boolean;
};

export type RecentTrack = {
  title: string;
  artist: string;
  imageUrl: string;
  /** Spotify URL, when the stream carries a Spotify ID. */
  link: string | null;
  /** Epoch ms the stream ended. */
  playedAt: number;
};

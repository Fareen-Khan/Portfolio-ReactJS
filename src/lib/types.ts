export type Job = {
  id: string;
  company: string;
  role: string;
  startDate: Date;
  endDate?: Date;
  description: string;
  languages: string[];
};

export type Project = {
  id: string;
  title: string;
  description: string;
  url?: string;
  imageUrl?: string;
  languages: string[];
};

export type Track = {
  title: string;
  artist: string;
  album: string;
  imageUrl: string;
  link: string;
  isPlaying: boolean;
};

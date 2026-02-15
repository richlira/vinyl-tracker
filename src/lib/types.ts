export interface Album {
  id: string;
  artist: string;
  title: string;
  year: number;
  genre: string;
  coverUrl: string;
  addedAt: string;
}

export interface AlbumFormData {
  artist: string;
  title: string;
  year: string;
  genre: string;
  coverUrl: string;
}

export const GENRES = [
  "Rock",
  "Pop",
  "Jazz",
  "Blues",
  "Hip-Hop",
  "R&B",
  "Electronic",
  "Classical",
  "Country",
  "Folk",
  "Metal",
  "Punk",
  "Reggae",
  "Soul",
  "Funk",
  "Latin",
  "World",
  "Soundtrack",
  "Other",
] as const;

export const DECADES = [
  "1950s",
  "1960s",
  "1970s",
  "1980s",
  "1990s",
  "2000s",
  "2010s",
  "2020s",
] as const;

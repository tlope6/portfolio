export type Song = {
  title: string;
  artist: string;
  // In Spotify: Share, then Copy Song Link
  spotify?: string;
};

// The songs on your iPod, in order. Copy the example, remove the two slashes, and fill it in:
// { title: "Song name", artist: "Artist", spotify: "https://open.spotify.com/track/..." },
export const songs: Song[] = [];

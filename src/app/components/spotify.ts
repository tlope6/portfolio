// The parts of Spotify's player that the iPod uses
export type SpotifyPlayer = {
  loadEntity: (link: string) => void;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  destroy: () => void;
  addListener: (event: string, handler: (update: { data: { isPaused: boolean } }) => void) => void;
};

type SpotifyApi = {
  createController: (
    element: HTMLElement,
    options: { uri: string; width: string; height: number },
    onReady: (player: SpotifyPlayer) => void,
  ) => void;
};

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyApi) => void;
  }
}

let loading: Promise<SpotifyApi> | null = null;

// Fetches Spotify's player code once, the first time someone plays a song
export function loadSpotify() {
  loading ??= new Promise<SpotifyApi>((resolve, reject) => {
    window.onSpotifyIframeApiReady = resolve;
    const script = document.createElement("script");
    script.src = "https://open.spotify.com/embed/iframe-api/v1";
    script.onerror = () => {
      loading = null; // so the next press tries again
      script.remove();
      reject(new Error("Spotify didn't load"));
    };
    document.body.append(script);
  });
  return loading;
}

// Finds a song's id inside its Spotify link and turns it into Spotify's short name for it
export function spotifyUri(link?: string) {
  const id = link?.match(/track[/:]([A-Za-z0-9]+)/)?.[1];
  return id ? `spotify:track:${id}` : null;
}

import fs from 'fs';
import path from 'path';

const PLAYLIST_ID = '4kEo4XDW3tR7AOqScGoLMK';
const EMBED_URL = `https://open.spotify.com/embed/playlist/${PLAYLIST_ID}`;
const OUTPUT_PATH = path.resolve('src/data/spotify-tracks.json');

function formatDurationMs(ms) {
  if (!ms || isNaN(ms)) return '--:--';
  const totalSeconds = Math.floor(ms / 1000);
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

async function syncSpotifyPlaylist() {
  console.log(`Fetching Spotify playlist from ${EMBED_URL}...`);
  const res = await fetch(EMBED_URL, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    }
  });

  if (!res.ok) {
    throw new Error(`Spotify embed request failed with status ${res.status}`);
  }

  const html = await res.text();
  const match = html.match(/<script id="__NEXT_DATA__" type="application\/json">(.*?)<\/script>/);
  if (!match) {
    throw new Error('Could not find __NEXT_DATA__ in Spotify embed HTML');
  }

  const nextData = JSON.parse(match[1]);
  const entity = nextData?.props?.pageProps?.state?.data?.entity;
  if (!entity || !Array.isArray(entity.trackList)) {
    throw new Error('Invalid Spotify embed data structure');
  }

  const tracks = entity.trackList.map((track) => {
    const trackId = (track.uri || '').split(':').pop() || '';
    return {
      spotifyTrackId: trackId,
      title: (track.title || '').trim(),
      artist: (track.subtitle || '').replace(/\u00a0/g, ' ').trim(),
      duration: formatDurationMs(track.duration),
      spotifyUrl: trackId ? `https://open.spotify.com/track/${trackId}` : '',
      previewUrl: track.audioPreview?.url || ''
    };
  });

  const payload = {
    syncedAt: new Date().toISOString(),
    playlistId: PLAYLIST_ID,
    playlistName: entity.name || 'Cerita dalam Nada',
    playlistUrl: `https://open.spotify.com/playlist/${PLAYLIST_ID}`,
    tracks
  };

  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`Synced ${tracks.length} tracks from "${payload.playlistName}" to src/data/spotify-tracks.json`);
}

syncSpotifyPlaylist().catch((err) => {
  console.error('Spotify sync warning:', err.message);
  // Do not fail CI build if Spotify is temporarily unreachable and cached JSON exists
  if (fs.existsSync(OUTPUT_PATH)) {
    console.log('Using existing cached src/data/spotify-tracks.json');
    process.exit(0);
  }
  process.exit(1);
});

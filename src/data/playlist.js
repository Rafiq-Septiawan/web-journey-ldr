// =============================================================================
// PLAYLIST DATA — Musik Perjalanan (Tersinkron dengan Spotify)
// =============================================================================
// Daftar lagu otomatis disinkronkan dari playlist Spotify ("Cerita dalam Nada").
// Untuk lagu yang sudah memiliki file lokal di /public/music/, audio penuh &
// cover art lokal tetap digunakan. Lagu baru dari Spotify otomatis memakai
// preview audio & tautan Spotify-nya.
// =============================================================================

import spotifySynced from './spotify-tracks.json';

const BASE = import.meta.env.BASE_URL;

export const spotifyPlaylistId = spotifySynced.playlistId || '4kEo4XDW3tR7AOqScGoLMK';
export const spotifyPlaylistUrl = "https://open.spotify.com/playlist/4kEo4XDW3tR7AOqScGoLMK?si=XB-naxIfQA2KD9fl7sY7UA";

function normalizeKey(str = '') {
  return str.toLowerCase().replace(/[^a-z0-9]/g, '');
}

const LOCAL_TRACK_OVERRIDES = {
  [normalizeKey('Bermuara')]: {
    audio: `${BASE}music/01-bermuara.mp3`,
    cover: `${BASE}music/covers/01-cover.png`,
    label: 'Lagu Utama',
    date: '',
    story: 'Catatan tentang lagu ini akan ditambahkan.',
    favoriteLyric: 'Lirik favorit akan ditambahkan.'
  },
  [normalizeKey('you!')]: {
    audio: `${BASE}music/02-you.mp3`,
    cover: `${BASE}music/covers/02-cover.png`,
    label: '',
    date: '',
    story: 'Catatan tentang lagu ini akan ditambahkan.',
    favoriteLyric: 'Lirik favorit akan ditambahkan.'
  },
  [normalizeKey('kota ini tak sama tanpamu')]: {
    audio: `${BASE}music/03-kota-ini-tak-sama-tanpamu.mp3`,
    cover: `${BASE}music/covers/03-cover.png`,
    label: '',
    date: '',
    story: 'Catatan tentang lagu ini akan ditambahkan.',
    favoriteLyric: 'Lirik favorit akan ditambahkan.'
  },
  [normalizeKey('blue')]: {
    audio: `${BASE}music/04-blue.mp3`,
    cover: `${BASE}music/covers/04-cover.png`,
    label: '',
    date: '',
    story: 'Catatan tentang lagu ini akan ditambahkan.',
    favoriteLyric: 'Lirik favorit akan ditambahkan.'
  },
  [normalizeKey('Dealova')]: {
    audio: `${BASE}music/05-dealova.mp3`,
    cover: `${BASE}music/covers/05-cover.png`,
    label: '',
    date: '',
    story: 'Catatan tentang lagu ini akan ditambahkan.',
    favoriteLyric: 'Lirik favorit akan ditambahkan.'
  },
  [normalizeKey("You'll Be in My Heart")]: {
    audio: `${BASE}music/06-youll-be-in-my-heart.mp3`,
    cover: `${BASE}music/covers/06-cover.png`,
    label: '',
    date: '',
    story: 'Catatan tentang lagu ini akan ditambahkan.',
    favoriteLyric: 'Lirik favorit akan ditambahkan.'
  },
  [normalizeKey('Sedia Aku Sebelum Hujan')]: {
    audio: `${BASE}music/07-sedia-aku-sebelum-hujan.mp3`,
    cover: `${BASE}music/covers/07-cover.png`,
    label: '',
    date: '',
    story: 'Catatan tentang lagu ini akan ditambahkan.',
    favoriteLyric: 'Lirik favorit akan ditambahkan.'
  },
  [normalizeKey('Mesra-mesraannya kecil-kecilan dulu')]: {
    audio: `${BASE}music/08-mesra-mesranya-kecil-kecilan-dulu.mp3`,
    cover: `${BASE}music/covers/08-cover.png`,
    label: '',
    date: '',
    story: 'Catatan tentang lagu ini akan ditambahkan.',
    favoriteLyric: 'Lirik favorit akan ditambahkan.'
  },
  [normalizeKey('Kita usahakan rumah itu')]: {
    audio: `${BASE}music/09-kita-usahakan-rumah-itu.mp3`,
    cover: `${BASE}music/covers/09-cover.png`,
    label: '',
    date: '',
    story: 'Catatan tentang lagu ini akan ditambahkan.',
    favoriteLyric: 'Lirik favorit akan ditambahkan.'
  },
  [normalizeKey('Daylight')]: {
    audio: `${BASE}music/10-daylight.mp3`,
    cover: `${BASE}music/covers/10-cover.png`,
    label: '',
    date: '',
    story: 'Catatan tentang lagu ini akan ditambahkan.',
    favoriteLyric: 'Lirik favorit akan ditambahkan.'
  }
};

export function buildPlaylistFromSpotify(tracks = []) {
  return tracks.map((track, idx) => {
    const local = LOCAL_TRACK_OVERRIDES[normalizeKey(track.title)] || {};
    return {
      id: idx + 1,
      spotifyTrackId: track.spotifyTrackId || '',
      title: track.title || 'Tanpa Judul',
      artist: track.artist || 'Artis',
      audio: local.audio || track.previewUrl || '',
      cover: local.cover || '',
      duration: track.duration || '--:--',
      label: local.label || (local.audio ? '' : 'Spotify Sync'),
      date: local.date || '',
      story: local.story || 'Lagu ini tersinkron langsung dari playlist Spotify kita.',
      favoriteLyric: local.favoriteLyric || 'Dengarkan lagu lengkapnya di Spotify.',
      spotifyUrl: track.spotifyUrl || ''
    };
  });
}

export const playlist = buildPlaylistFromSpotify(spotifySynced.tracks || []);

// Taurus Web — Live Audius full-length streaming, iTunes Catalog, LRCLIB synced lyrics, and dynamic palette extraction

const AUDIUS_BASE = "https://api.audius.co/v1";
const AUDIUS_APP = "taurus_web";

const FALLBACK_COVERS = {
  liked:
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4829ef"/><stop offset="55%" stop-color="#7c6cf5"/><stop offset="100%" stop-color="#bfe7db"/></linearGradient></defs><rect width="600" height="600" fill="url(#g)"/><path d="M300 430 C292 423 155 322 155 236 C155 184 195 148 242 148 C272 148 292 164 300 182 C308 164 328 148 358 148 C405 148 445 184 445 236 C445 322 308 423 300 430 Z" fill="#fff"/></svg>`
    ),
  local:
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0e3b2e"/><stop offset="55%" stop-color="#158258"/><stop offset="100%" stop-color="#071711"/></linearGradient></defs><rect width="600" height="600" fill="url(#g)"/><circle cx="300" cy="300" r="140" fill="rgba(255,255,255,0.14)"/><path d="M268 380V230l124-28v136" fill="none" stroke="#fff" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><circle cx="244" cy="380" r="34" fill="#fff"/><circle cx="368" cy="338" r="34" fill="#fff"/></svg>`
    ),
  playlist:
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2c1d54"/><stop offset="55%" stop-color="#61338c"/><stop offset="100%" stop-color="#141126"/></linearGradient></defs><rect width="600" height="600" fill="url(#g)"/><path d="M210 215h180M210 295h180M210 375h115" stroke="#fff" stroke-width="28" stroke-linecap="round" opacity="0.88"/></svg>`
    ),
};

const FEATURED_ALBUM_IDS = [
  1526575291, // Juice WRLD - Legends Never Die
  1451901307, // Kanye West - Graduation
  1499378108, // The Weeknd - After Hours
  1657869377, // SZA - SOS
  1699712635, // Travis Scott - UTOPIA
  1146195596, // Frank Ocean - Blonde
];

const GENRE_CATEGORIES = [
  { name: "Hip-Hop/Rap", label: "Hip-Hop", color: "#c93b5b" },
  { name: "Electronic", label: "Electronic", color: "#15996e" },
  { name: "Pop", label: "Pop", color: "#2d7be8" },
  { name: "R&B/Soul", label: "R&B", color: "#793de0" },
  { name: "House", label: "House", color: "#cf6c2b" },
  { name: "Lo-Fi", label: "Lo-Fi", color: "#2a8fa8" },
  { name: "Trap", label: "Trap", color: "#b5303d" },
  { name: "Ambient", label: "Chill", color: "#3b56cc" },
];

const lyricsCache = new Map();
const paletteCache = new Map();

function normalizeAudiusTrack(t) {
  if (!t || !t.id) return null;
  const cover =
    t.artwork?.["480x480"] ||
    t.artwork?.["1000x1000"] ||
    t.artwork?.["150x150"] ||
    FALLBACK_COVERS.playlist;
  return {
    id: `audius-${t.id}`,
    source: "audius",
    sourceId: t.id,
    title: t.title || "Untitled",
    artist: t.user?.name || "Unknown Artist",
    albumName: t.genre || "Audius Full Track",
    albumId: null,
    duration: Number(t.duration) || 180,
    explicit: false,
    cover,
    streamUrl: `${AUDIUS_BASE}/tracks/${encodeURIComponent(t.id)}/stream?app_name=${AUDIUS_APP}`,
    isFullTrack: true,
    playCount: t.play_count || 0,
  };
}

function normalizeAudiusPlaylist(p) {
  if (!p || !p.id) return null;
  const cover =
    p.artwork?.["480x480"] ||
    p.artwork?.["1000x1000"] ||
    p.artwork?.["150x150"] ||
    FALLBACK_COVERS.playlist;
  return {
    id: `audius-pl-${p.id}`,
    source: "audius",
    sourceId: p.id,
    kind: p.is_album ? "album" : "playlist",
    title: p.playlist_name || "Playlist",
    creator: p.user?.name || "Audius",
    subtitle: p.user?.name || "Audius",
    trackCount: p.track_count || 0,
    cover,
    meta: `${p.is_album ? "Album" : "Playlist"} • ${p.track_count || 0} full tracks`,
  };
}

function upgradeItunesArt(url) {
  if (!url) return FALLBACK_COVERS.playlist;
  return url.replace(/\/\d+x\d+bb\./, "/600x600bb.");
}

function normalizeItunesTrack(r) {
  if (!r || !r.trackId || !r.previewUrl) return null;
  return {
    id: `itunes-${r.trackId}`,
    source: "itunes",
    sourceId: String(r.trackId),
    title: r.trackName || "Untitled",
    artist: r.artistName || "Unknown Artist",
    albumName: r.collectionName || "Single",
    albumId: r.collectionId ? `itunes-alb-${r.collectionId}` : null,
    collectionId: r.collectionId || null,
    duration: Math.round((r.trackTimeMillis || 30000) / 1000),
    previewDuration: 30,
    explicit: r.trackExplicitness === "explicit",
    cover: upgradeItunesArt(r.artworkUrl100),
    streamUrl: r.previewUrl,
    isFullTrack: false,
  };
}

function normalizeItunesAlbum(r) {
  if (!r || !r.collectionId) return null;
  const year = r.releaseDate ? new Date(r.releaseDate).getFullYear() : "";
  return {
    id: `itunes-alb-${r.collectionId}`,
    source: "itunes",
    sourceId: String(r.collectionId),
    kind: "album",
    title: r.collectionName || "Album",
    subtitle: r.artistName || "Artist",
    creator: r.artistName || "Artist",
    cover: upgradeItunesArt(r.artworkUrl100),
    trackCount: r.trackCount || 0,
    meta: `Album${year ? ` • ${year}` : ""}`,
    copyright: r.copyright || "",
  };
}

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function fetchTrendingTracks(genre = null, limit = 16) {
  const genreParam = genre ? `&genre=${encodeURIComponent(genre)}` : "";
  const json = await fetchJson(
    `${AUDIUS_BASE}/tracks/trending?limit=${limit}${genreParam}&app_name=${AUDIUS_APP}`
  );
  return (json.data || []).map(normalizeAudiusTrack).filter(Boolean);
}

async function fetchTrendingPlaylists(limit = 10) {
  const json = await fetchJson(
    `${AUDIUS_BASE}/playlists/trending?limit=${limit}&app_name=${AUDIUS_APP}`
  );
  return (json.data || []).map(normalizeAudiusPlaylist).filter(Boolean);
}

async function fetchAudiusPlaylistTracks(playlistId) {
  const json = await fetchJson(
    `${AUDIUS_BASE}/playlists/${encodeURIComponent(playlistId)}/tracks?app_name=${AUDIUS_APP}`
  );
  return (json.data || []).map(normalizeAudiusTrack).filter(Boolean);
}

async function searchAudius(query, limit = 24) {
  const [tracksRes, plRes] = await Promise.all([
    fetchJson(`${AUDIUS_BASE}/tracks/search?query=${encodeURIComponent(query)}&limit=${limit}&app_name=${AUDIUS_APP}`).catch(() => ({ data: [] })),
    fetchJson(`${AUDIUS_BASE}/playlists/search?query=${encodeURIComponent(query)}&limit=8&app_name=${AUDIUS_APP}`).catch(() => ({ data: [] })),
  ]);
  return {
    tracks: (tracksRes.data || []).map(normalizeAudiusTrack).filter(Boolean),
    playlists: (plRes.data || []).map(normalizeAudiusPlaylist).filter(Boolean),
  };
}

async function fetchFeaturedAlbums() {
  const ids = FEATURED_ALBUM_IDS.join(",");
  const json = await fetchJson(`https://itunes.apple.com/lookup?id=${ids}&entity=album`);
  return (json.results || [])
    .filter((r) => r.wrapperType === "collection")
    .map(normalizeItunesAlbum)
    .filter(Boolean);
}

async function fetchCatalogAlbum(collectionId) {
  const json = await fetchJson(
    `https://itunes.apple.com/lookup?id=${encodeURIComponent(collectionId)}&entity=song`
  );
  const results = json.results || [];
  const colRaw = results.find((r) => r.wrapperType === "collection");
  const tracks = results
    .filter((r) => r.wrapperType === "track" && r.kind === "song")
    .map(normalizeItunesTrack)
    .filter(Boolean);
  return {
    collection: colRaw ? normalizeItunesAlbum(colRaw) : null,
    tracks,
  };
}

async function searchCatalog(query, limit = 24) {
  const [songsRes, albumsRes] = await Promise.all([
    fetchJson(`https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&entity=song&limit=${limit}`).catch(() => ({ results: [] })),
    fetchJson(`https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&entity=album&limit=8`).catch(() => ({ results: [] })),
  ]);
  return {
    tracks: (songsRes.results || []).map(normalizeItunesTrack).filter(Boolean),
    albums: (albumsRes.results || []).map(normalizeItunesAlbum).filter(Boolean),
  };
}

// ===== LRCLIB Real Synced Lyrics Parser =====
function cleanQueryPiece(str) {
  return (str || "")
    .replace(/\s*[\(\[].*?[\)\]]\s*/g, " ")
    .replace(/\b(feat\.?|ft\.?|remix|edit|flip|official|audio|video)\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseLrcToKaraoke(lrcText, totalDuration) {
  const rawLines = [];
  const regex = /\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\](.*)/;

  for (const row of lrcText.split(/\r?\n/)) {
    const match = row.match(regex);
    if (!match) continue;
    const min = Number(match[1]);
    const sec = Number(match[2]);
    const fracRaw = match[3] || "0";
    const frac = Number(fracRaw) / Math.pow(10, fracRaw.length);
    const start = min * 60 + sec + frac;
    const text = match[4].trim();
    if (!text) continue;
    rawLines.push({ start, text });
  }

  rawLines.sort((a, b) => a.start - b.start);
  const out = [];

  if (rawLines.length > 0 && rawLines[0].start >= 4.5) {
    out.push({ start: 0, end: rawLines[0].start, instrumental: true });
  }

  for (let i = 0; i < rawLines.length; i++) {
    const cur = rawLines[i];
    const nextStart = i + 1 < rawLines.length ? rawLines[i + 1].start : Math.max(cur.start + 4.5, totalDuration || cur.start + 5);
    const end = Math.min(nextStart, cur.start + 8);
    const words = cur.text.split(/\s+/);
    const wordSpan = Math.max(0.18, (end - cur.start) / Math.max(words.length, 1));

    out.push({
      start: cur.start,
      end,
      text: cur.text,
      words: words.map((word, wi) => ({
        word,
        start: cur.start + wi * wordSpan,
        end: cur.start + (wi + 1) * wordSpan,
      })),
    });

    // Taurus spec: instrumental break of 7s+ shows 3 breathing dots
    if (i + 1 < rawLines.length && nextStart - end >= 7) {
      out.push({ start: end, end: nextStart, instrumental: true });
    }
  }

  return out;
}

async function fetchLyrics(track) {
  if (!track) return { source: "None", synced: false, lines: [] };
  if (lyricsCache.has(track.id)) return lyricsCache.get(track.id);

  const cleanTitle = cleanQueryPiece(track.title);
  const cleanArtist = cleanQueryPiece(track.artist);
  let result = { source: "LRCLIB", synced: false, lines: [], plain: "" };

  try {
    // 1. Direct exact lookup first
    const getUrl = `https://lrclib.net/api/get?artist_name=${encodeURIComponent(cleanArtist)}&track_name=${encodeURIComponent(cleanTitle)}`;
    let data = null;
    try {
      const r = await fetch(getUrl);
      if (r.ok) data = await r.json();
    } catch {
      // fall through to search
    }

    // 2. Fallback to fuzzy search
    if (!data || (!data.syncedLyrics && !data.plainLyrics)) {
      const q = encodeURIComponent(`${cleanTitle} ${cleanArtist}`.trim());
      const searchRes = await fetch(`https://lrclib.net/api/search?q=${q}`);
      if (searchRes.ok) {
        const list = await searchRes.json();
        data = (list || []).find((x) => x.syncedLyrics) || (list || []).find((x) => x.plainLyrics) || null;
      }
    }

    if (data?.syncedLyrics) {
      result = {
        source: "LRCLIB (Synced)",
        synced: true,
        lines: parseLrcToKaraoke(data.syncedLyrics, track.duration),
        plain: data.plainLyrics || "",
      };
    } else if (data?.plainLyrics) {
      result = {
        source: "LRCLIB (Plain)",
        synced: false,
        lines: data.plainLyrics
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean)
          .map((text) => ({ text })),
        plain: data.plainLyrics,
      };
    }
  } catch {
    // keep empty fallback
  }

  lyricsCache.set(track.id, result);
  return result;
}

// ===== Dynamic Dominant Palette Extraction from Any Real Cover =====
function hashPalette(str) {
  const presets = [
    ["#7a2648", "#3d1626", "#14080d"],
    ["#27497d", "#182d4d", "#0a1220"],
    ["#18664d", "#0e3b2d", "#071712"],
    ["#5b2c82", "#32194a", "#120a1c"],
    ["#7d4423", "#422413", "#180d07"],
    ["#2c4e63", "#192d3a", "#0a1218"],
  ];
  let h = 0;
  for (let i = 0; i < (str || "").length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return presets[h % presets.length];
}

function rgbToHex(r, g, b) {
  return (
    "#" +
    [r, g, b]
      .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0"))
      .join("")
  );
}

function extractPalette(imageUrl) {
  if (!imageUrl) return Promise.resolve(["#3c2459", "#1d122e", "#0a0812"]);
  if (paletteCache.has(imageUrl)) return Promise.resolve(paletteCache.get(imageUrl));

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = 24;
        canvas.height = 24;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, 24, 24);
        const data = ctx.getImageData(0, 0, 24, 24).data;

        let bestR = 80, bestG = 45, bestB = 95, bestScore = -1;
        let avgR = 0, avgG = 0, avgB = 0, count = 0;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i], g = data[i + 1], b = data[i + 2];
          avgR += r; avgG += g; avgB += b; count++;
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const sat = max === 0 ? 0 : (max - min) / max;
          const lum = (max + min) / 510;
          const score = sat * 1.6 - Math.abs(lum - 0.45);
          if (score > bestScore && lum > 0.14 && lum < 0.85) {
            bestScore = score;
            bestR = r; bestG = g; bestB = b;
          }
        }

        if (bestScore < 0.1 && count > 0) {
          bestR = avgR / count;
          bestG = avgG / count;
          bestB = avgB / count;
        }

        const c1 = rgbToHex(bestR * 0.82, bestG * 0.82, bestB * 0.82);
        const c2 = rgbToHex(bestR * 0.42, bestG * 0.42, bestB * 0.42);
        const c3 = rgbToHex(bestR * 0.14, bestG * 0.14, bestB * 0.14);
        const palette = [c1, c2, c3];
        paletteCache.set(imageUrl, palette);
        resolve(palette);
      } catch {
        const fb = hashPalette(imageUrl);
        paletteCache.set(imageUrl, fb);
        resolve(fb);
      }
    };
    img.onerror = () => {
      const fb = hashPalette(imageUrl);
      paletteCache.set(imageUrl, fb);
      resolve(fb);
    };
    img.src = imageUrl;
  });
}

window.TaurusAPI = {
  FALLBACK_COVERS,
  GENRE_CATEGORIES,
  fetchTrendingTracks,
  fetchTrendingPlaylists,
  fetchAudiusPlaylistTracks,
  searchAudius,
  fetchFeaturedAlbums,
  fetchCatalogAlbum,
  searchCatalog,
  fetchLyrics,
  extractPalette,
  hashPalette,
};

// Taurus Web — Persistent settings (spotifyglass.*), user library, and IndexedDB offline audio storage

const SETTINGS_KEY = "taurus_web_settings_v1";
const LIBRARY_KEY = "taurus_web_library_v1";
const IDB_NAME = "taurus_local_audio_v1";
const IDB_STORE = "tracks";

const REMOTE_FLAGS = [
  { key: "ios-feature-glass-design", label: "Glass Navigation & Sheet Design", forcedInRedesign: true, value: "Auto" },
  { key: "ios-feature-player-slider-v2", label: "New Player Scrubber Slider", forcedInRedesign: true, value: "Auto" },
  { key: "ios-feature-sheet-style-player", label: "Sheet-Style Full Screen Player", forcedInRedesign: true, value: "Auto" },
  { key: "ios-feature-queue-connect-sheets", label: "Glass Queue & Connect Sheets", forcedInRedesign: true, value: "Auto" },
  { key: "ios-feature-martini-ai-chat", label: "AI Chat (Martini) Lab", forcedInRedesign: false, value: "Off" },
  { key: "ios-feature-canvas.canvas_enabled", label: "Animated Artwork Palette", forcedInRedesign: false, value: "On" },
  { key: "ios-feature-audio-ads", label: "Audio Ads Pipeline", forcedInRedesign: false, value: "Off" },
  { key: "ios-feature-upsell-banner", label: "Premium Upsell Banners", forcedInRedesign: false, value: "Off" },
];

const ACCENT_PRESETS = [
  { name: "Spotify Green", value: "#1ED760" },
  { name: "Liquid Cyan", value: "#38D9FF" },
  { name: "Apple Rose", value: "#FF375F" },
  { name: "Ultra Violet", value: "#A855F7" },
  { name: "Solar Amber", value: "#FF9F0A" },
  { name: "Pure White", value: "#FFFFFF" },
];

const DEFAULT_SETTINGS = {
  "spotifyglass.redesignedUI": true,
  "spotifyglass.accentColor": "#1ED760",
  "spotifyglass.amoled": true,
  "spotifyglass.singEnabled": true,
  "spotifyglass.singVocalLevel": 100,
  "spotifyglass.hideTabLabels": true,
  "spotifyglass.tabs": [
    { id: "home", label: "Home", visible: true },
    { id: "search", label: "Search", visible: true },
    { id: "library", label: "Your Library", visible: true },
  ],
  "spotifyglass.lyricsSources": ["LRCLIB (Synced)", "LRCLIB (Plain)"],
  "spotifyglass.lyricsShowSource": true,
  "spotifyglass.lockScreenLyrics": true,
  "spotifyglass.hideDeviceButton": true,
  "spotifyglass.movingBackground": true,
  "spotifyglass.doubleTapLeft": "Rewind 10s",
  "spotifyglass.doubleTapCenter": "Play / Pause",
  "spotifyglass.doubleTapRight": "Forward 10s",
  "spotifyglass.blockedArtists": [],
  "spotifyglass.controlHaptics": true,
  "spotifyglass.musicHaptics": false,
  "spotifyglass.musicHapticsFollows": "Everything",
  "spotifyglass.audioEffectsEnabled": false,
  "spotifyglass.bassBoost": 0,
  "spotifyglass.reverbMix": 0,
  "spotifyglass.crossfeed": false,
  "spotifyglass.eqPreset": "Flat",
  "spotifyglass.speed": 1.0,
  "spotifyglass.pitchFollowsSpeed": true,
  "spotifyglass.spoofPremium": true,
  "spotifyglass.hideAds": true,
  "spotifyglass.blockTelemetry": true,
  "spotifyglass.labsMartini": false,
  "spotifyglass.flags": Object.fromEntries(REMOTE_FLAGS.map((f) => [f.key, f.value])),
};

const DEFAULT_LIBRARY = {
  likedTracks: [], // array of normalized track objects
  playlists: [], // [{ id, title, creator, cover, tracks: [track] }]
  recentTracks: [],
  savedCollections: [], // [{ id, kind, title, subtitle, cover, source, sourceId }]
};

function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return structuredClone(DEFAULT_SETTINGS);
    return { ...structuredClone(DEFAULT_SETTINGS), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_SETTINGS);
  }
}

function saveSettings(settings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore quota issues
  }
}

function loadLibrary() {
  try {
    const raw = localStorage.getItem(LIBRARY_KEY);
    if (!raw) return structuredClone(DEFAULT_LIBRARY);
    return { ...structuredClone(DEFAULT_LIBRARY), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_LIBRARY);
  }
}

function saveLibrary(lib) {
  try {
    localStorage.setItem(LIBRARY_KEY, JSON.stringify(lib));
  } catch {
    // ignore quota issues
  }
}

// ===== IndexedDB for Local Audio Files (works offline on iPhone & Desktop) =====
function openLocalDB() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveLocalAudioFile(file) {
  const db = await openLocalDB();
  const baseName = file.name.replace(/\.[^.]+$/, "");
  let artist = "Local File";
  let title = baseName;
  if (baseName.includes(" - ")) {
    const parts = baseName.split(" - ");
    artist = parts[0].trim() || "Local File";
    title = parts.slice(1).join(" - ").trim() || baseName;
  }

  const record = {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title,
    artist,
    album: "Imported Audio",
    mimeType: file.type || "audio/mpeg",
    blob: file,
    addedAt: Date.now(),
  };

  await new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, "readwrite");
    tx.objectStore(IDB_STORE).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });

  return record;
}

async function listLocalAudioFiles() {
  try {
    const db = await openLocalDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readonly");
      const req = tx.objectStore(IDB_STORE).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

async function deleteLocalAudioFile(id) {
  const db = await openLocalDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, "readwrite");
    tx.objectStore(IDB_STORE).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

window.TaurusStorage = {
  REMOTE_FLAGS,
  ACCENT_PRESETS,
  DEFAULT_SETTINGS,
  DEFAULT_LIBRARY,
  loadSettings,
  saveSettings,
  loadLibrary,
  saveLibrary,
  saveLocalAudioFile,
  listLocalAudioFiles,
  deleteLocalAudioFile,
};

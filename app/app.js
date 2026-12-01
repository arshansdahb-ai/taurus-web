(() => {
  const Store = window.TaurusStorage;
  const API = window.TaurusAPI;
  const engine = new window.TaurusPlayerEngine();

  const ICONS = {
    home: `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12.7 3.3a1 1 0 0 0-1.4 0l-8 7.5A1 1 0 0 0 4 12.5h1.5V20a1 1 0 0 0 1 1h4.2v-5.3a1.3 1.3 0 0 1 2.6 0V21h4.2a1 1 0 0 0 1-1v-7.5H20a1 1 0 0 0 .7-1.7l-8-7.5z"/></svg>`,
    search: `<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><circle cx="10.8" cy="10.8" r="6.8"/><path d="M16 16l4.6 4.6"/></svg>`,
    library: `<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4.5 5v14M10 5v14M15.2 5.4l4.3 13.2"/></svg>`,
    back: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`,
    down: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,
    more: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>`,
    play: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M7.5 4.8v14.4c0 .9 1 1.4 1.8.9l11.2-7.2c.7-.4.7-1.4 0-1.8L9.3 3.9c-.8-.5-1.8 0-1.8.9z"/></svg>`,
    playLg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor"><path d="M7.5 4.8v14.4c0 .9 1 1.4 1.8.9l11.2-7.2c.7-.4.7-1.4 0-1.8L9.3 3.9c-.8-.5-1.8 0-1.8.9z"/></svg>`,
    pause: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4.4" height="15" rx="1.6"/><rect x="13.6" y="4.5" width="4.4" height="15" rx="1.6"/></svg>`,
    pauseLg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor"><rect x="5.5" y="4" width="4.8" height="16" rx="1.8"/><rect x="13.7" y="4" width="4.8" height="16" rx="1.8"/></svg>`,
    prev: `<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M11.6 12.9l7.7 4.7c.7.4 1.7-.1 1.7-.9V7.3c0-.8-1-1.3-1.7-.9l-7.7 4.7c-.6.4-.6 1.4 0 1.8zM3.6 12.9l7.7 4.7c.7.4 1.7-.1 1.7-.9V7.3c0-.8-1-1.3-1.7-.9l-7.7 4.7c-.6.4-.6 1.4 0 1.8z"/></svg>`,
    next: `<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M12.4 11.1L4.7 6.4C4 6 3 6.5 3 7.3v9.4c0 .8 1 1.3 1.7.9l7.7-4.7c.6-.4.6-1.4 0-1.8zm8 0l-7.7-4.7c-.7-.4-1.7.1-1.7.9v9.4c0 .8 1 1.3 1.7.9l7.7-4.7c.6-.4.6-1.4 0-1.8z"/></svg>`,
    shuffle: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>`,
    repeat: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`,
    plusCircle: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M12 8v8M8 12h8"/></svg>`,
    checkCircle: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19zm4.3 7.3l-5 5.4a1 1 0 0 1-1.4.1l-2.3-2.2a1 1 0 1 1 1.4-1.4l1.6 1.5 4.3-4.6a1 1 0 1 1 1.4 1.2z"/></svg>`,
    lyrics: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-4 3v-3H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M8.5 10h2v2h-2zM13.5 10h2v2h-2z"/></svg>`,
    queue: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>`,
    connect: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1"/><polygon points="12 15 17 21 7 21 12 15"/></svg>`,
    mic: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8"/></svg>`,
    timer: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>`,
    chevron: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>`,
    drag: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 8h14M5 12h14M5 16h14"/></svg>`,
    share: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>`,
    upload: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function hexToRgbTuple(hex) {
    const clean = (hex || "#1ED760").replace("#", "");
    const n = parseInt(clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean, 16);
    return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
  }

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r < 10 ? "0" : ""}${r}`;
  }

  // ===== Live Application State =====
  const state = {
    settings: Store.loadSettings(),
    library: Store.loadLibrary(),
    localTracks: [], // loaded from IndexedDB
    trackRegistry: new Map(), // trackId -> track object

    // Remote feed caches
    homeLoading: true,
    trendingTracks: [],
    trendingPlaylists: [],
    featuredAlbums: [],

    // Navigation & active collection
    activeTab: "home",
    openCollection: null, // { id, kind, title, subtitle, creator, cover, meta, copyright, tracks: [], palette, loading }

    // Search
    searchQuery: "",
    searchSource: "audius", // "audius" | "catalog"
    searchLoading: false,
    searchResults: { tracks: [], collections: [] },
    searchTimer: null,

    // Library
    libraryFilter: "All",

    // Player & playback
    currentTrack: null,
    currentContextId: null,
    currentPalette: ["#7a2648", "#3d1626", "#110812"],
    isPlaying: false,
    isLoadingAudio: false,
    currentTime: 0,
    duration: 0,
    shuffle: false,
    repeat: "off", // "off" | "all" | "one"
    queue: [],
    sleepTimerSeconds: 0,

    // Lyrics
    lyricsData: null, // { source, synced, lines }
    lyricsLoading: false,
    lastLyricIdx: -1,
    lastMediaSessionLyric: "",

    // Overlays
    playerOpen: false,
    lyricsOpen: false,
    singSliderExpanded: false,
    queueOpen: false,
    queueEdit: false,
    popoverOpen: false,
    popoverTrack: null,
    popoverSpeedExpanded: false,
    addToPlaylistTrack: null,
    createPlaylistModalOpen: false,
    sleepTimerModalOpen: false,
    installGuideOpen: false,
    drawerOpen: false,
    settingsOpen: false,
    settingsSubpage: null,

    // Inputs
    flagSearch: "",
    toastText: "",
    toastTimer: null,
    gestureText: "",
    gestureTimer: null,
    lastTapTime: 0,
  };

  function registerTracks(tracks) {
    (tracks || []).forEach((t) => {
      if (t && t.id) state.trackRegistry.set(t.id, t);
    });
  }

  function findTrack(id) {
    return (
      state.trackRegistry.get(id) ||
      state.library.likedTracks.find((t) => t.id === id) ||
      state.localTracks.find((t) => t.id === id) ||
      state.queue.find((t) => t.id === id) ||
      null
    );
  }

  function isLiked(trackId) {
    return state.library.likedTracks.some((t) => t.id === trackId);
  }

  function applyTheme() {
    const s = state.settings;
    const accent = s["spotifyglass.accentColor"] || "#1ED760";
    document.documentElement.style.setProperty("--accent", accent);
    document.documentElement.style.setProperty("--accent-rgb", hexToRgbTuple(accent));
    document.body.classList.toggle("legacy-ui", !s["spotifyglass.redesignedUI"]);
  }

  function syncAudioParams() {
    const s = state.settings;
    engine.updateParams({
      speed: s["spotifyglass.speed"],
      pitchFollowsSpeed: s["spotifyglass.pitchFollowsSpeed"],
      vocalLevel: s["spotifyglass.singEnabled"] ? s["spotifyglass.singVocalLevel"] / 100 : 1.0,
      effectsEnabled: s["spotifyglass.audioEffectsEnabled"],
      bassBoost: s["spotifyglass.bassBoost"],
      reverbMix: s["spotifyglass.reverbMix"],
      crossfeed: s["spotifyglass.crossfeed"],
      eqPreset: s["spotifyglass.eqPreset"],
    });
  }

  function showToast(msg) {
    state.toastText = msg;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    renderToastOnly();
    state.toastTimer = setTimeout(() => {
      state.toastText = "";
      renderToastOnly();
    }, 2400);
  }

  function renderToastOnly() {
    const existing = document.getElementById("app-toast");
    if (existing) existing.remove();
    if (!state.toastText) return;
    const el = document.createElement("div");
    el.id = "app-toast";
    el.className = "toast-banner";
    el.textContent = state.toastText;
    document.body.appendChild(el);
  }

  function updateSetting(key, value, toastMsg = null) {
    state.settings[key] = value;
    Store.saveSettings(state.settings);
    applyTheme();
    syncAudioParams();
    if (toastMsg) showToast(toastMsg);
    render();
  }

  // ===== Playback Actions =====
  async function playTrack(track, queueList = null, contextId = null) {
    if (!track) return;
    registerTracks([track]);

    // Check Taurus Blocked Artists
    const blocked = (state.settings["spotifyglass.blockedArtists"] || []).map((a) => a.toLowerCase());
    if (blocked.some((b) => b && (track.artist || "").toLowerCase().includes(b))) {
      showToast(`Skipped blocked artist: ${track.artist}`);
      if (queueList && queueList.length > 1) {
        const next = queueList.find((x) => x.id !== track.id);
        if (next) return playTrack(next, queueList, contextId);
      }
      return;
    }

    state.currentTrack = track;
    if (contextId) state.currentContextId = contextId;
    if (queueList && queueList.length) {
      registerTracks(queueList);
      state.queue = [...queueList];
    } else if (!state.queue.some((q) => q.id === track.id)) {
      state.queue = [track, ...state.queue];
    }

    // Track recently played (strip blob so localStorage stays lean)
    if (track.source !== "local") {
      state.library.recentTracks = [
        track,
        ...state.library.recentTracks.filter((t) => t.id !== track.id),
      ].slice(0, 20);
      Store.saveLibrary(state.library);
    }

    state.currentTime = 0;
    state.duration = track.duration || 0;
    state.lyricsData = null;
    state.lyricsLoading = true;
    state.lastLyricIdx = -1;
    state.lastMediaSessionLyric = "";
    state.currentPalette = API.hashPalette(track.cover || track.title);

    syncAudioParams();
    render();

    // Extract dynamic album art colors + fetch real synced LRCLIB lyrics in parallel!
    API.extractPalette(track.cover).then((pal) => {
      if (state.currentTrack?.id === track.id) {
        state.currentPalette = pal;
        const bg = document.getElementById("player-bg");
        if (bg) {
          bg.style.setProperty("--p-c1", pal[0]);
          bg.style.setProperty("--p-c2", pal[1]);
          bg.style.setProperty("--p-c3", pal[2]);
        }
      }
    });

    API.fetchLyrics(track).then((lyr) => {
      if (state.currentTrack?.id === track.id) {
        state.lyricsData = lyr;
        state.lyricsLoading = false;
        if (state.lyricsOpen) render();
      }
    });

    await engine.loadAndPlay(track, true);
  }

  function togglePlay() {
    if (!state.currentTrack) {
      if (state.trendingTracks.length) {
        playTrack(state.trendingTracks[0], state.trendingTracks, "trending");
      }
      return;
    }
    if (engine.paused) {
      engine.play();
    } else {
      engine.pause();
    }
  }

  function nextTrack() {
    if (!state.queue.length) return;
    if (state.shuffle && state.queue.length > 1) {
      const others = state.queue.filter((t) => t.id !== state.currentTrack?.id);
      const pick = others[Math.floor(Math.random() * others.length)];
      if (pick) playTrack(pick, state.queue, state.currentContextId);
      return;
    }
    const idx = state.queue.findIndex((t) => t.id === state.currentTrack?.id);
    const nextIdx = idx + 1 >= state.queue.length ? 0 : idx + 1;
    playTrack(state.queue[nextIdx], state.queue, state.currentContextId);
  }

  function prevTrack() {
    if (engine.currentTime > 4) {
      engine.seek(0);
      return;
    }
    if (!state.queue.length) return;
    const idx = state.queue.findIndex((t) => t.id === state.currentTrack?.id);
    const prevIdx = idx <= 0 ? state.queue.length - 1 : idx - 1;
    playTrack(state.queue[prevIdx], state.queue, state.currentContextId);
  }

  function toggleLike(track) {
    if (!track) return;
    if (isLiked(track.id)) {
      state.library.likedTracks = state.library.likedTracks.filter((t) => t.id !== track.id);
      showToast("Removed from Liked Songs");
    } else {
      const serializable = { ...track };
      delete serializable.blob;
      state.library.likedTracks.unshift(serializable);
      showToast("Added to Liked Songs");
    }
    Store.saveLibrary(state.library);
    if (state.openCollection?.id === "liked") {
      state.openCollection.tracks = [...state.library.likedTracks];
      state.openCollection.meta = `Playlist • ${state.library.likedTracks.length} songs`;
    }
    render();
  }

  // ===== Open Collections (Album, Audius Playlist, Liked Songs, Local Files, Custom Playlist, Genre) =====
  async function openCollectionView(spec) {
    state.openCollection = {
      ...spec,
      tracks: spec.tracks || [],
      palette: API.hashPalette(spec.cover || spec.title),
      loading: !spec.tracks,
    };
    render();

    API.extractPalette(spec.cover).then((pal) => {
      if (state.openCollection?.id === spec.id) {
        state.openCollection.palette = pal;
        const page = document.getElementById("collection-page");
        if (page) {
          page.style.setProperty("--field-color", pal[0]);
          page.style.setProperty("--field-bottom", pal[2]);
        }
      }
    });

    if (spec.tracks) return;

    try {
      if (spec.source === "audius-playlist") {
        const tracks = await API.fetchAudiusPlaylistTracks(spec.sourceId);
        registerTracks(tracks);
        if (state.openCollection?.id === spec.id) {
          state.openCollection.tracks = tracks;
          state.openCollection.loading = false;
          render();
        }
      } else if (spec.source === "itunes-album") {
        const { collection, tracks } = await API.fetchCatalogAlbum(spec.sourceId);
        registerTracks(tracks);
        if (state.openCollection?.id === spec.id) {
          if (collection) {
            state.openCollection.title = collection.title;
            state.openCollection.subtitle = collection.subtitle;
            state.openCollection.meta = collection.meta;
            state.openCollection.copyright = collection.copyright;
            state.openCollection.cover = collection.cover;
          }
          state.openCollection.tracks = tracks;
          state.openCollection.loading = false;
          render();
        }
      } else if (spec.source === "audius-genre") {
        const tracks = await API.fetchTrendingTracks(spec.genre, 25);
        registerTracks(tracks);
        if (state.openCollection?.id === spec.id) {
          state.openCollection.tracks = tracks;
          state.openCollection.loading = false;
          render();
        }
      }
    } catch {
      if (state.openCollection?.id === spec.id) {
        state.openCollection.loading = false;
        showToast("Could not load tracks right now");
        render();
      }
    }
  }

  // ===== Live Engine Callbacks =====
  engine.callbacks.onTimeUpdate = (cur, dur) => {
    state.currentTime = cur;
    if (Number.isFinite(dur) && dur > 0) state.duration = dur;
    tickPlaybackUI();
  };

  engine.callbacks.onPlayState = (playing) => {
    state.isPlaying = playing;
    render();
  };

  engine.callbacks.onLoading = (loading) => {
    state.isLoadingAudio = loading;
    render();
  };

  engine.callbacks.onEnded = () => {
    if (state.repeat === "one") {
      engine.seek(0);
      engine.play();
    } else {
      nextTrack();
    }
  };

  engine.callbacks.onError = (msg) => {
    showToast(msg);
  };

  engine.callbacks.onBeat = ({ isKick, isSnare }) => {
    const s = state.settings;
    if (!s["spotifyglass.musicHaptics"]) return;
    const follows = s["spotifyglass.musicHapticsFollows"];
    const hit =
      (follows === "Everything" && (isKick || isSnare)) ||
      (follows === "Beat" && (isKick || isSnare)) ||
      (follows === "Bass" && isKick);
    if (!hit) return;

    const root = document.getElementById("app");
    if (root) {
      root.classList.add("haptic-pulse");
      setTimeout(() => root.classList.remove("haptic-pulse"), 90);
    }
    if (navigator.vibrate) {
      try {
        navigator.vibrate(isKick ? 14 : 8);
      } catch {
        // ignore unsupported vibrate
      }
    }
  };

  engine.bindMediaSessionHandlers({
    onPlay: () => engine.play(),
    onPause: () => engine.pause(),
    onPrev: () => prevTrack(),
    onNext: () => nextTrack(),
    onSeek: (sec) => engine.seek(sec),
  });

  // Sleep timer countdown
  setInterval(() => {
    if (state.sleepTimerSeconds > 0 && state.isPlaying) {
      state.sleepTimerSeconds = Math.max(0, state.sleepTimerSeconds - 1);
      if (state.sleepTimerSeconds === 0) {
        engine.pause();
        showToast("Sleep timer paused playback");
        render();
      }
    }
  }, 1000);

  function getActiveLyricIdx(lines, time) {
    let active = -1;
    for (let i = 0; i < lines.length; i++) {
      if (typeof lines[i].start === "number" && time >= lines[i].start) active = i;
    }
    return active;
  }

  function tickPlaybackUI() {
    const dur = state.duration || 1;
    const pct = Math.min(100, (state.currentTime / dur) * 100);

    const npbFill = document.getElementById("npb-progress-fill");
    if (npbFill) npbFill.style.width = `${pct}%`;

    const scrubFill = document.getElementById("player-scrub-fill");
    if (scrubFill) scrubFill.style.width = `${pct}%`;

    const elap = document.getElementById("player-time-elap");
    if (elap) elap.textContent = fmtTime(state.currentTime);

    const rem = document.getElementById("player-time-rem");
    if (rem) rem.textContent = `-${fmtTime(Math.max(0, dur - state.currentTime))}`;

    // Synced karaoke highlight + live iOS Lock Screen lyrics via MediaSession!
    if (state.lyricsData?.synced && state.lyricsData.lines.length) {
      const lines = state.lyricsData.lines;
      const activeIdx = getActiveLyricIdx(lines, state.currentTime);

      if (state.settings["spotifyglass.lockScreenLyrics"] && activeIdx >= 0) {
        const lineText = lines[activeIdx].instrumental ? "♪ • • • ♪" : lines[activeIdx].text;
        if (lineText && lineText !== state.lastMediaSessionLyric) {
          state.lastMediaSessionLyric = lineText;
          engine.updateMediaSession(state.currentTrack, lineText);
        }
      }

      if (state.lyricsOpen) {
        const nodes = document.querySelectorAll(".lyric-line[data-lidx]");
        nodes.forEach((node) => {
          const idx = Number(node.dataset.lidx);
          node.classList.toggle("active", idx === activeIdx);
          node.classList.toggle("past", idx < activeIdx);
          if (idx === activeIdx && lines[idx]?.words) {
            const wNodes = node.querySelectorAll(".lyric-word");
            lines[idx].words.forEach((w, wi) => {
              if (wNodes[wi]) wNodes[wi].classList.toggle("sung", state.currentTime >= w.start);
            });
          }
        });

        if (activeIdx !== state.lastLyricIdx && activeIdx >= 0) {
          state.lastLyricIdx = activeIdx;
          const activeEl = document.querySelector(`.lyric-line[data-lidx="${activeIdx}"]`);
          if (activeEl) activeEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    }
  }

  // ===== Boot Initial Real Live Data =====
  async function loadInitialData() {
    // Load persisted IndexedDB local audio files
    const localRecs = await Store.listLocalAudioFiles();
    state.localTracks = localRecs.map((rec) => ({
      id: rec.id,
      source: "local",
      title: rec.title,
      artist: rec.artist,
      albumName: rec.album || "Offline Library",
      duration: 0,
      explicit: false,
      cover: API.FALLBACK_COVERS.local,
      blob: rec.blob,
      isFullTrack: true,
    }));
    registerTracks(state.localTracks);
    registerTracks(state.library.likedTracks);
    registerTracks(state.library.recentTracks);
    (state.library.playlists || []).forEach((pl) => registerTracks(pl.tracks));

    // Load live Audius full-length music + curated mainstream albums in parallel
    const [trendingRes, playlistsRes, albumsRes] = await Promise.allSettled([
      API.fetchTrendingTracks(null, 16),
      API.fetchTrendingPlaylists(10),
      API.fetchFeaturedAlbums(),
    ]);

    if (trendingRes.status === "fulfilled") {
      state.trendingTracks = trendingRes.value;
      registerTracks(state.trendingTracks);
    }
    if (playlistsRes.status === "fulfilled") {
      state.trendingPlaylists = playlistsRes.value;
    }
    if (albumsRes.status === "fulfilled") {
      state.featuredAlbums = albumsRes.value;
    }

    // Prepare first track in bar (paused until user taps Play)
    if (!state.currentTrack && state.trendingTracks.length) {
      state.currentTrack = state.trendingTracks[0];
      state.queue = [...state.trendingTracks];
      state.duration = state.currentTrack.duration || 0;
    }

    state.homeLoading = false;
    render();
  }

  // ===== Live Search Execution (Updates search results node without losing focus!) =====
  async function executeSearch(query) {
    const q = query.trim();
    if (!q) {
      state.searchLoading = false;
      state.searchResults = { tracks: [], collections: [] };
      updateSearchResultsDOM();
      return;
    }

    state.searchLoading = true;
    updateSearchResultsDOM();

    try {
      if (state.searchSource === "audius") {
        const res = await API.searchAudius(q, 24);
        registerTracks(res.tracks);
        state.searchResults = { tracks: res.tracks, collections: res.playlists };
      } else {
        const res = await API.searchCatalog(q, 24);
        registerTracks(res.tracks);
        state.searchResults = { tracks: res.tracks, collections: res.albums };
      }
    } catch {
      state.searchResults = { tracks: [], collections: [] };
    }

    state.searchLoading = false;
    updateSearchResultsDOM();
  }

  function renderSearchResultsInner() {
    const q = state.searchQuery.trim();
    if (!q) {
      return `
        <div class="shelf-head"><h2 class="shelf-title" style="font-size:18px;">Browse Genres (Full Tracks)</h2></div>
        <div class="category-grid">
          ${API.GENRE_CATEGORIES.map((cat) => `
            <button class="category-card" data-action="open-genre" data-genre="${esc(cat.name)}" data-label="${esc(cat.label)}" style="background:linear-gradient(145deg, ${cat.color}d8, ${cat.color}55);">
              ${esc(cat.label)}
            </button>
          `).join("")}
        </div>
      `;
    }

    if (state.searchLoading) {
      return `<div style="display:flex;align-items:center;justify-content:center;gap:10px;padding:42px 0;color:var(--text-muted);"><div class="spinner"></div> Searching ${state.searchSource === "audius" ? "full tracks" : "catalog"}...</div>`;
    }

    const { tracks, collections } = state.searchResults;
    if (!tracks.length && !collections.length) {
      return `<div style="text-align:center;padding:40px 12px;color:var(--text-muted);font-size:14px;">No results found for "${esc(q)}". Try switching between <strong>Full Tracks</strong> and <strong>All Songs &amp; Albums</strong> above.</div>`;
    }

    return `
      ${collections.length ? `
        <div class="shelf" style="margin-bottom:20px;">
          <div class="shelf-head"><h2 class="shelf-title" style="font-size:17px;">${state.searchSource === "audius" ? "Playlists" : "Albums"}</h2></div>
          <div class="shelf-row">
            ${collections.map((c) => `
              <button class="shelf-card" data-action="${c.source === "audius" ? "open-audius-pl" : "open-itunes-alb"}" data-id="${esc(c.sourceId)}" data-title="${esc(c.title)}" data-sub="${esc(c.subtitle || c.creator)}" data-cover="${esc(c.cover)}">
                <div class="shelf-cover-wrap"><img src="${esc(c.cover)}" alt="" loading="lazy" /></div>
                <div class="shelf-card-title">${esc(c.title)}</div>
                <div class="shelf-caption">${esc(c.subtitle || c.creator)}</div>
              </button>
            `).join("")}
          </div>
        </div>
      ` : ""}

      ${tracks.length ? `
        <div class="shelf-head"><h2 class="shelf-title" style="font-size:17px;">Songs (${tracks.length})</h2></div>
        <div class="track-list" style="padding:0;">
          ${tracks.map((t) => renderTrackRow(t, true, "search")).join("")}
        </div>
      ` : ""}
    `;
  }

  function updateSearchResultsDOM() {
    const container = document.getElementById("search-results-area");
    if (container) container.innerHTML = renderSearchResultsInner();
  }

  // ===== Screen Renderers =====
  function renderTrackRow(t, showThumb = true, contextTag = "") {
    const active = state.currentTrack?.id === t.id;
    return `
      <div class="track-row ${active ? "playing" : ""}" data-action="play-track" data-id="${esc(t.id)}" data-ctx="${esc(contextTag)}">
        ${showThumb ? `<img class="track-row-thumb" src="${esc(t.cover)}" alt="" loading="lazy" />` : ""}
        <div class="track-row-info">
          <div class="track-row-title">
            ${active ? `<span class="shortcut-eq ${state.isPlaying ? "" : "paused"}" style="margin-right:3px;"><span></span><span></span><span></span></span>` : ""}
            <span>${esc(t.title)}</span>
          </div>
          <div class="track-row-sub">
            ${t.explicit ? `<span class="explicit-tag">E</span>` : ""}
            <span class="mini-pill-tag ${t.isFullTrack ? "full" : ""}">${t.source === "local" ? "LOCAL" : t.isFullTrack ? fmtTime(t.duration) : "30s"}</span>
            <span>${esc(t.artist)}</span>
          </div>
        </div>
        <button class="row-more-btn" data-action="track-more" data-id="${esc(t.id)}" aria-label="More">${ICONS.more}</button>
      </div>
    `;
  }

  function renderHome() {
    const shortcuts = [
      { action: "open-liked", title: "Liked Songs", cover: API.FALLBACK_COVERS.liked, id: "liked" },
      { action: "open-local", title: `Offline Files (${state.localTracks.length})`, cover: API.FALLBACK_COVERS.local, id: "local" },
      ...state.featuredAlbums.slice(0, 3).map((a) => ({
        action: "open-itunes-alb",
        id: a.sourceId,
        title: a.title,
        sub: a.subtitle,
        cover: a.cover,
      })),
      ...state.trendingPlaylists.slice(0, 3).map((p) => ({
        action: "open-audius-pl",
        id: p.sourceId,
        title: p.title,
        sub: p.creator,
        cover: p.cover,
      })),
    ].slice(0, 8);

    return `
      <div class="content-container page-pad reveal-fade">
        <div class="page-header">
          <h1 class="large-title">Home</h1>
          <div class="header-actions">
            <button class="avatar-btn" data-action="open-drawer" aria-label="Menu & Mod Settings">
              <img src="docs/icon.png" alt="taurus" />
            </button>
          </div>
        </div>

        <div class="shortcut-grid">
          ${shortcuts.map((sc) => `
            <button class="shortcut-card" data-action="${sc.action}" data-id="${esc(sc.id)}" data-title="${esc(sc.title)}" data-sub="${esc(sc.sub || "")}" data-cover="${esc(sc.cover)}">
              <div class="shortcut-bg" style="background-image:url('${esc(sc.cover)}')"></div>
              <img class="shortcut-art" src="${esc(sc.cover)}" alt="" loading="lazy" />
              <div class="shortcut-title">${esc(sc.title)}</div>
              ${state.currentContextId === sc.id ? `<div class="shortcut-eq ${state.isPlaying ? "" : "paused"}"><span></span><span></span><span></span></div>` : ""}
            </button>
          `).join("")}
        </div>

        <div class="shelf">
          <div class="shelf-head">
            <h2 class="shelf-title">Trending Full Tracks</h2>
            <span class="shelf-badge">Full Audio</span>
          </div>
          ${state.homeLoading ? `<div class="skeleton-row">${"<div class='skeleton-card'></div>".repeat(5)}</div>` : `
            <div class="shelf-row">
              ${state.trendingTracks.map((t) => `
                <button class="shelf-card" data-action="play-trending" data-id="${esc(t.id)}">
                  <div class="shelf-cover-wrap">
                    <img src="${esc(t.cover)}" alt="" loading="lazy" />
                    <span class="source-corner-tag full">${fmtTime(t.duration)}</span>
                  </div>
                  <div class="shelf-card-title">${esc(t.title)}</div>
                  <div class="shelf-caption">${esc(t.artist)}</div>
                </button>
              `).join("")}
            </div>
          `}
        </div>

        <div class="shelf">
          <div class="shelf-head">
            <h2 class="shelf-title">Featured Albums</h2>
            <span class="shelf-badge">Catalog</span>
          </div>
          ${state.homeLoading ? `<div class="skeleton-row">${"<div class='skeleton-card'></div>".repeat(5)}</div>` : `
            <div class="shelf-row">
              ${state.featuredAlbums.map((a) => `
                <button class="shelf-card" data-action="open-itunes-alb" data-id="${esc(a.sourceId)}" data-title="${esc(a.title)}" data-sub="${esc(a.subtitle)}" data-cover="${esc(a.cover)}">
                  <div class="shelf-cover-wrap">
                    <img src="${esc(a.cover)}" alt="" loading="lazy" />
                    <span class="source-corner-tag">Album</span>
                  </div>
                  <div class="shelf-card-title">${esc(a.title)}</div>
                  <div class="shelf-caption">${esc(a.subtitle)}</div>
                </button>
              `).join("")}
            </div>
          `}
        </div>

        <div class="shelf">
          <div class="shelf-head">
            <h2 class="shelf-title">Trending Playlists</h2>
            <span class="shelf-badge">Full Streams</span>
          </div>
          ${state.homeLoading ? `<div class="skeleton-row">${"<div class='skeleton-card'></div>".repeat(5)}</div>` : `
            <div class="shelf-row">
              ${state.trendingPlaylists.map((p) => `
                <button class="shelf-card" data-action="open-audius-pl" data-id="${esc(p.sourceId)}" data-title="${esc(p.title)}" data-sub="${esc(p.creator)}" data-cover="${esc(p.cover)}">
                  <div class="shelf-cover-wrap">
                    <img src="${esc(p.cover)}" alt="" loading="lazy" />
                    <span class="source-corner-tag full">${p.trackCount} tracks</span>
                  </div>
                  <div class="shelf-card-title">${esc(p.title)}</div>
                  <div class="shelf-caption">${esc(p.creator)}</div>
                </button>
              `).join("")}
            </div>
          `}
        </div>

        ${state.library.recentTracks.length ? `
          <div class="shelf">
            <div class="shelf-head"><h2 class="shelf-title">Recently Played</h2></div>
            <div class="shelf-row">
              ${state.library.recentTracks.slice(0, 10).map((t) => `
                <button class="shelf-card" data-action="play-recent" data-id="${esc(t.id)}">
                  <div class="shelf-cover-wrap"><img src="${esc(t.cover)}" alt="" loading="lazy" /></div>
                  <div class="shelf-card-title">${esc(t.title)}</div>
                  <div class="shelf-caption">${esc(t.artist)}</div>
                </button>
              `).join("")}
            </div>
          </div>
        ` : ""}
      </div>
    `;
  }

  function renderCollection() {
    const col = state.openCollection;
    if (!col) return renderHome();
    const isPlayingThis = state.isPlaying && state.currentContextId === col.id;
    const isSaved = state.library.savedCollections.some((c) => c.id === col.id);
    const isAlbum = col.kind === "album";

    return `
      <div class="collection-page reveal-fade" id="collection-page" style="--field-color:${col.palette[0]};--field-bottom:${col.palette[2]};">
        <div class="collection-topbar">
          <button class="glass-circle" data-action="close-collection" aria-label="Back">${ICONS.back}</button>
          <button class="glass-circle" data-action="toggle-save-collection" aria-label="Save collection" style="color:${isSaved ? "var(--accent)" : "#fff"}">
            ${isSaved ? ICONS.checkCircle : ICONS.plusCircle}
          </button>
        </div>

        <div class="collection-hero">
          <img class="collection-hero-img" src="${esc(col.cover)}" alt="" />
          <div class="collection-hero-dissolve"></div>
        </div>

        <div class="collection-header-meta">
          <h1 class="collection-title">${esc(col.title)}</h1>
          <div class="collection-artist-row">
            <span>${esc(col.subtitle || col.creator || "taurus")}</span>
          </div>
          <div class="collection-submeta">${esc(col.meta || `${col.tracks.length} tracks`)}</div>

          <div class="collection-controls">
            <button class="glass-circle ctrl-glass-btn ${state.shuffle ? "active" : ""}" data-action="toggle-shuffle" aria-label="Shuffle">
              ${ICONS.shuffle}
            </button>
            <button class="glass-pill play-capsule" data-action="play-collection">
              ${isPlayingThis ? ICONS.pause : ICONS.play}
              <span>${isPlayingThis ? "Pause" : "Play"}</span>
            </button>
            ${col.id === "local" ? `
              <button class="glass-circle ctrl-glass-btn" data-action="trigger-import" title="Import Audio Files">
                ${ICONS.upload}
              </button>
            ` : `
              <button class="glass-circle ctrl-glass-btn" data-action="toggle-save-collection" style="color:${isSaved ? "var(--accent)" : "#fff"}" aria-label="Save">
                ${isSaved ? ICONS.checkCircle : ICONS.plusCircle}
              </button>
            `}
          </div>
        </div>

        <div class="track-list">
          ${col.loading ? `
            <div style="display:flex;align-items:center;justify-content:center;gap:10px;padding:42px 0;color:rgba(255,255,255,0.72);">
              <div class="spinner"></div> Loading tracks...
            </div>
          ` : col.tracks.length ? col.tracks.map((t) => renderTrackRow(t, !isAlbum, col.id)).join("") : `
            <div style="text-align:center;padding:34px 16px;color:rgba(255,255,255,0.68);font-size:14px;">
              ${col.id === "local"
                ? `No local audio files imported yet.<br/><button class="glass-pill" style="margin-top:14px;padding:10px 20px;font-weight:700;color:var(--accent);" data-action="trigger-import">+ Import MP3 / M4A / WAV</button>`
                : col.id === "liked"
                  ? "Tap + on any song to save it to your Liked Songs."
                  : "No tracks available in this collection."}
            </div>
          `}
        </div>

        ${col.copyright ? `<div class="collection-copyright">${esc(col.meta)}<br/>${esc(col.copyright)}</div>` : ""}
      </div>
    `;
  }

  function renderSearch() {
    return `
      <div class="content-container page-pad reveal-fade">
        <div class="page-header">
          <h1 class="large-title">Search</h1>
          <button class="avatar-btn" data-action="open-drawer"><img src="docs/icon.png" alt="taurus" /></button>
        </div>

        <div class="glass glass-search-bar">
          ${ICONS.search}
          <input id="search-input" type="search" enterkeyhint="search" autocomplete="off" placeholder="Search artists, songs, or albums..." value="${esc(state.searchQuery)}" />
          <button id="search-clear-btn" data-action="clear-search" style="font-size:14px;color:rgba(255,255,255,0.65);padding:4px;display:${state.searchQuery ? "inline" : "none"};">✕</button>
        </div>

        <div class="chip-row">
          <button class="filter-chip ${state.searchSource === "audius" ? "active" : ""}" data-action="search-source" data-src="audius">Full Tracks (Audius)</button>
          <button class="filter-chip ${state.searchSource === "catalog" ? "active" : ""}" data-action="search-source" data-src="catalog">All Songs &amp; Albums (Catalog)</button>
        </div>

        <div id="search-results-area">${renderSearchResultsInner()}</div>
      </div>
    `;
  }

  function renderLibrary() {
    const filters = ["All", "Playlists", "Albums", "Local Files"];
    const customPlaylists = state.library.playlists || [];
    const savedCols = state.library.savedCollections || [];

    return `
      <div class="content-container page-pad reveal-fade">
        <div class="page-header">
          <h1 class="large-title">Your Library</h1>
          <div class="header-actions">
            <button class="glass-circle" style="width:36px;height:36px;" data-action="trigger-import" title="Import local MP3 / M4A">${ICONS.upload}</button>
            <button class="glass-circle" style="width:36px;height:36px;" data-action="open-create-playlist" title="Create Playlist">${ICONS.plusCircle}</button>
            <button class="avatar-btn" data-action="open-drawer"><img src="docs/icon.png" alt="taurus" /></button>
          </div>
        </div>

        <div class="chip-row">
          ${filters.map((f) => `
            <button class="filter-chip ${state.libraryFilter === f ? "active" : ""}" data-action="lib-filter" data-filter="${f}">${f}</button>
          `).join("")}
        </div>

        ${(state.libraryFilter === "All" || state.libraryFilter === "Playlists") ? `
          <button class="library-row" data-action="open-liked">
            <img src="${API.FALLBACK_COVERS.liked}" alt="" />
            <div>
              <div class="library-row-title">Liked Songs</div>
              <div class="library-row-sub">Playlist • ${state.library.likedTracks.length} songs</div>
            </div>
          </button>
          ${customPlaylists.map((pl) => `
            <button class="library-row" data-action="open-custom-pl" data-id="${esc(pl.id)}">
              <img src="${esc(pl.cover || API.FALLBACK_COVERS.playlist)}" alt="" />
              <div>
                <div class="library-row-title">${esc(pl.title)}</div>
                <div class="library-row-sub">Playlist • ${pl.tracks.length} songs</div>
              </div>
            </button>
          `).join("")}
        ` : ""}

        ${(state.libraryFilter === "All" || state.libraryFilter === "Local Files") ? `
          <button class="library-row" data-action="open-local">
            <img src="${API.FALLBACK_COVERS.local}" alt="" />
            <div style="flex:1;">
              <div class="library-row-title">Imported Offline Files</div>
              <div class="library-row-sub">Stored on device • ${state.localTracks.length} files (MP3/M4A/WAV)</div>
            </div>
          </button>
        ` : ""}

        ${savedCols
          .filter((c) => {
            if (state.libraryFilter === "Albums") return c.kind === "album";
            if (state.libraryFilter === "Playlists") return c.kind !== "album";
            if (state.libraryFilter === "Local Files") return false;
            return true;
          })
          .map((c) => `
            <button class="library-row" data-action="${c.source === "audius-playlist" ? "open-audius-pl" : "open-itunes-alb"}" data-id="${esc(c.sourceId)}" data-title="${esc(c.title)}" data-sub="${esc(c.subtitle || c.creator)}" data-cover="${esc(c.cover)}">
              <img src="${esc(c.cover)}" alt="" />
              <div>
                <div class="library-row-title">${esc(c.title)}</div>
                <div class="library-row-sub">${c.kind === "album" ? "Album" : "Playlist"} • ${esc(c.subtitle || c.creator || "")}</div>
              </div>
            </button>
          `).join("")}
      </div>
    `;
  }

  function renderBottomChrome() {
    const t = state.currentTrack;
    const pct = state.duration > 0 ? Math.min(100, (state.currentTime / state.duration) * 100) : 0;
    const hideLabels = state.settings["spotifyglass.hideTabLabels"];
    const hideDevice = state.settings["spotifyglass.hideDeviceButton"];
    const tabs = (state.settings["spotifyglass.tabs"] || Store.DEFAULT_SETTINGS["spotifyglass.tabs"]).filter((tb) => tb.visible);
    const liked = t && isLiked(t.id);

    return `
      <div class="bottom-chrome">
        ${t ? `
          <div class="now-playing-bar" data-action="open-player">
            <img class="npb-art" src="${esc(t.cover)}" alt="" />
            <div class="npb-text">
              <div class="npb-line">${esc(t.title)} <span>• ${esc(t.artist)}</span></div>
            </div>
            <div class="npb-actions">
              ${!hideDevice ? `<button class="npb-btn" data-action="open-install-guide" aria-label="Devices">${ICONS.connect}</button>` : ""}
              <button class="npb-btn" data-action="toggle-like" data-id="${esc(t.id)}" style="color:${liked ? "var(--accent)" : "#fff"}">
                ${liked ? ICONS.checkCircle : ICONS.plusCircle}
              </button>
              <button class="npb-btn" data-action="toggle-play" aria-label="Play or pause">
                ${state.isLoadingAudio ? `<div class="spinner"></div>` : state.isPlaying ? ICONS.pause : ICONS.play}
              </button>
            </div>
            <div class="npb-progress"><div id="npb-progress-fill" class="npb-progress-fill" style="width:${pct}%"></div></div>
          </div>
        ` : ""}

        <nav class="tab-bar" aria-label="Navigation">
          ${tabs.map((tab) => {
            const active = !state.openCollection && state.activeTab === tab.id;
            return `
              <button class="tab-btn ${active ? "active" : ""}" data-action="switch-tab" data-tab="${tab.id}" ${tab.id === "home" ? `id="home-tab-btn" title="Hold Home for Mod Settings"` : ""}>
                ${ICONS[tab.id] || ICONS.home}
                ${!hideLabels || !state.settings["spotifyglass.redesignedUI"] ? `<span>${esc(tab.label)}</span>` : ""}
              </button>
            `;
          }).join("")}
        </nav>
      </div>
    `;
  }

  function renderFullPlayer() {
    const t = state.currentTrack;
    if (!t) return "";
    const liked = isLiked(t.id);
    const dur = state.duration || t.duration || 1;
    const pct = Math.min(100, (state.currentTime / dur) * 100);
    const movingBg = state.settings["spotifyglass.movingBackground"];
    const singEnabled = state.settings["spotifyglass.singEnabled"];
    const vocalLevel = state.settings["spotifyglass.singVocalLevel"];
    const lyr = state.lyricsData;
    const activeLyricIdx = lyr?.synced ? getActiveLyricIdx(lyr.lines, state.currentTime) : -1;

    return `
      <div class="overlay-screen">
        <div id="player-bg" class="player-bg ${movingBg ? "moving" : ""}" style="--p-c1:${state.currentPalette[0]};--p-c2:${state.currentPalette[1]};--p-c3:${state.currentPalette[2]};"></div>
        <div class="player-inner">
          <div class="player-header">
            <button class="glass-circle" data-action="close-player" aria-label="Dismiss">${ICONS.down}</button>
            <div class="player-context">${esc(t.albumName || "Now Playing")}</div>
            <button class="glass-circle" data-action="open-player-popover" aria-label="More">${ICONS.more}</button>
          </div>

          ${state.lyricsOpen ? `
            <div class="lyrics-mini-bar">
              <img src="${esc(t.cover)}" alt="" />
              <div style="flex:1;min-width:0;">
                <div style="font-size:15px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(t.title)}</div>
                <div style="font-size:12.5px;color:rgba(255,255,255,0.7);">${esc(t.artist)}</div>
              </div>
              <button class="glass-circle" style="width:36px;height:36px;color:${liked ? "var(--accent)" : "#fff"}" data-action="toggle-like" data-id="${esc(t.id)}">
                ${liked ? ICONS.checkCircle : ICONS.plusCircle}
              </button>
            </div>

            ${state.settings["spotifyglass.lyricsShowSource"] && lyr?.lines?.length ? `<div><span class="lyrics-source-pill">✦ ${esc(lyr.source)}</span></div>` : ""}

            <div class="lyrics-stage">
              <div class="lyrics-scroll" id="lyrics-scroll">
                ${state.lyricsLoading ? `
                  <div style="display:flex;align-items:center;gap:10px;padding:42px 4px;color:rgba(255,255,255,0.72);">
                    <div class="spinner"></div> Fetching synced lyrics from LRCLIB...
                  </div>
                ` : lyr?.lines?.length ? lyr.lines.map((line, idx) => {
                  if (line.instrumental) {
                    return `<div class="lyric-line ${idx === activeLyricIdx ? "active" : idx < activeLyricIdx ? "past" : ""}" data-lidx="${idx}"><div class="instrumental-dots"><span></span><span></span><span></span></div></div>`;
                  }
                  if (!lyr.synced) {
                    return `<div class="lyric-line plain">${esc(line.text)}</div>`;
                  }
                  const wordsHtml = (line.words || [])
                    .map((w) => `<span class="lyric-word ${idx === activeLyricIdx && state.currentTime >= w.start ? "sung" : ""}">${esc(w.word)}</span>`)
                    .join(" ");
                  return `<button class="lyric-line ${idx === activeLyricIdx ? "active" : idx < activeLyricIdx ? "past" : ""}" data-lidx="${idx}" data-action="seek-lyric" data-time="${line.start}">${wordsHtml}</button>`;
                }).join("") : `
                  <div style="padding:48px 6px;color:rgba(255,255,255,0.62);font-size:16px;font-weight:600;line-height:1.5;">
                    No synced lyrics found for this track on LRCLIB.<br/><span style="font-size:13px;font-weight:500;opacity:0.75;">You can still use Taurus Sing (vocal slider) on the right!</span>
                  </div>
                `}
              </div>

              ${singEnabled ? `
                <div class="sing-float-corner">
                  ${state.singSliderExpanded ? `
                    <div class="sing-slider-capsule" id="sing-slider-capsule" title="Drag up/down to remove center vocals">
                      <div class="sing-slider-fill" id="sing-slider-fill" style="height:${vocalLevel}%"></div>
                      <span class="sing-slider-pct" id="sing-slider-pct">${vocalLevel}%</span>
                      <span class="sing-slider-icon">${ICONS.mic}</span>
                    </div>
                  ` : `
                    <button class="glass-circle" style="width:46px;height:46px;color:${vocalLevel < 100 ? "var(--accent)" : "#fff"};" data-action="toggle-sing-slider" title="Taurus Sing — Live Vocal Isolation">
                      ${ICONS.mic}
                    </button>
                  `}
                </div>
              ` : ""}
            </div>
          ` : `
            <div class="player-art-stage ${state.isPlaying ? "" : "paused"}" id="player-art-stage" title="Double-tap left / center / right for Taurus Gestures">
              <img class="player-art-img" src="${esc(t.cover)}" alt="" />
              ${state.gestureText ? `<div class="glass gesture-toast">${esc(state.gestureText)}</div>` : ""}
            </div>

            <div class="player-track-meta">
              <div style="min-width:0;flex:1;">
                <div class="player-track-title">${esc(t.title)}</div>
                <div class="player-track-artist">
                  ${t.explicit ? `<span class="explicit-tag">E</span>` : ""}
                  <span>${esc(t.artist)}</span>
                </div>
              </div>
              <button class="glass-circle" style="width:38px;height:38px;color:${liked ? "var(--accent)" : "#fff"}" data-action="toggle-like" data-id="${esc(t.id)}">
                ${liked ? ICONS.checkCircle : ICONS.plusCircle}
              </button>
            </div>
          `}

          <div class="scrubber-wrap">
            <div class="scrubber-track" id="player-scrubber">
              <div class="scrubber-fill" id="player-scrub-fill" style="width:${pct}%"></div>
            </div>
            <div class="scrubber-times">
              <span id="player-time-elap">${fmtTime(state.currentTime)}</span>
              <span id="player-time-rem">-${fmtTime(Math.max(0, dur - state.currentTime))}</span>
            </div>
          </div>

          <div class="transport-row">
            <button class="transport-btn ${state.shuffle ? "active" : ""}" data-action="toggle-shuffle">${ICONS.shuffle}</button>
            <button class="transport-btn" data-action="prev-track">${ICONS.prev}</button>
            <button class="transport-btn big-play" data-action="toggle-play">
              ${state.isLoadingAudio ? `<div class="spinner" style="width:30px;height:30px;border-width:3px;"></div>` : state.isPlaying ? ICONS.pauseLg : ICONS.playLg}
            </button>
            <button class="transport-btn" data-action="next-track">${ICONS.next}</button>
            <button class="transport-btn ${state.repeat !== "off" ? "active" : ""}" data-action="cycle-repeat">
              ${ICONS.repeat}${state.repeat === "one" ? `<span style="font-size:10px;font-weight:900;margin-left:-4px;">1</span>` : ""}
            </button>
          </div>

          <div class="player-footer-dock">
            <button class="dock-icon-btn ${state.lyricsOpen ? "active" : ""}" data-action="toggle-lyrics" aria-label="Lyrics">${ICONS.lyrics}</button>
            <button class="dock-icon-btn" data-action="open-settings-sub" data-sub="audio" aria-label="Audio Effects" style="color:${state.settings["spotifyglass.audioEffectsEnabled"] ? "var(--accent)" : ""}">${ICONS.connect}</button>
            <button class="dock-icon-btn ${state.queueOpen ? "active" : ""}" data-action="open-queue" aria-label="Queue">${ICONS.queue}</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderQueueSheet() {
    const cur = state.currentTrack;
    if (!cur) return "";
    const curIdx = state.queue.findIndex((q) => q.id === cur.id);
    const upcoming = curIdx >= 0 ? state.queue.slice(curIdx + 1) : state.queue;

    return `
      <div class="queue-sheet-backdrop" data-action="close-queue-bg">
        <div class="queue-sheet" onclick="event.stopPropagation()">
          <div class="sheet-handle"></div>
          <div class="queue-header">
            <div>
              <div class="queue-title">Queue</div>
              <div class="queue-sub">Playing <strong>${esc(cur.albumName || cur.title)}</strong></div>
            </div>
            <button class="glass-pill" style="padding:7px 15px;font-size:13px;font-weight:700;" data-action="toggle-queue-edit">
              ${state.queueEdit ? "Done" : "Edit"}
            </button>
          </div>

          <div class="queue-list">
            <div class="queue-row">
              <img src="${esc(cur.cover)}" alt="" />
              <div class="track-row-info">
                <div class="track-row-title" style="color:var(--accent);">
                  <span class="shortcut-eq ${state.isPlaying ? "" : "paused"}" style="margin-right:4px;"><span></span><span></span><span></span></span>
                  <span>${esc(cur.title)}</span>
                </div>
                <div class="track-row-sub">${esc(cur.artist)}</div>
              </div>
              <button class="queue-pause-circle" data-action="toggle-play">${state.isPlaying ? ICONS.pause : ICONS.play}</button>
            </div>

            ${upcoming.map((t) => `
              <div class="queue-row">
                <button style="display:flex;align-items:center;gap:12px;flex:1;min-width:0;text-align:left;" data-action="play-track" data-id="${esc(t.id)}">
                  <img src="${esc(t.cover)}" alt="" loading="lazy" />
                  <div class="track-row-info">
                    <div class="track-row-title">${esc(t.title)}</div>
                    <div class="track-row-sub">${esc(t.artist)}</div>
                  </div>
                </button>
                ${state.queueEdit ? `
                  <div style="display:flex;gap:5px;">
                    <button class="glass-circle" style="width:28px;height:28px;font-size:11px;" data-action="queue-move-up" data-id="${esc(t.id)}">↑</button>
                    <button class="glass-circle" style="width:28px;height:28px;font-size:11px;color:#ff453a;" data-action="queue-remove" data-id="${esc(t.id)}">✕</button>
                  </div>
                ` : `<span style="color:rgba(255,255,255,0.42);padding:4px;">${ICONS.drag}</span>`}
              </div>
            `).join("")}
          </div>

          <div class="queue-reshuffle-row">
            <button class="glass-pill" style="padding:8px 18px;font-size:12.5px;font-weight:700;" data-action="reshuffle-queue">Reshuffle</button>
          </div>

          <div class="queue-dock">
            <button class="queue-dock-tile ${state.shuffle ? "active" : ""}" data-action="toggle-shuffle">
              ${ICONS.shuffle}
              <span>Shuffle</span>
            </button>
            <button class="queue-dock-tile ${state.repeat !== "off" ? "active" : ""}" data-action="cycle-repeat">
              ${ICONS.repeat}
              <span>${state.repeat === "one" ? "Repeat 1" : "Repeat"}</span>
            </button>
            <button class="queue-dock-tile ${state.sleepTimerSeconds > 0 ? "active" : ""}" data-action="open-timer-modal">
              ${ICONS.timer}
              <span>${state.sleepTimerSeconds > 0 ? fmtTime(state.sleepTimerSeconds) : "Timer"}</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderPopover() {
    const t = state.popoverTrack || state.currentTrack;
    if (!t) return "";
    const s = state.settings;
    const speed = s["spotifyglass.speed"];
    const varispeed = s["spotifyglass.pitchFollowsSpeed"];

    return `
      <div class="popover-backdrop" data-action="close-popover">
        <div class="glass-popover" onclick="event.stopPropagation()">
          <div style="display:flex;align-items:center;gap:10px;padding:2px 4px 10px;border-bottom:1px solid rgba(255,255,255,0.1);margin-bottom:10px;">
            <img src="${esc(t.cover)}" style="width:38px;height:38px;border-radius:8px;object-fit:cover;" alt="" />
            <div style="min-width:0;flex:1;">
              <div style="font-size:13.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(t.title)}</div>
              <div style="font-size:11.5px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(t.artist)}</div>
            </div>
          </div>

          <div class="popover-top-tiles">
            <button class="popover-tile" data-action="open-add-playlist" data-id="${esc(t.id)}">
              ${ICONS.plusCircle}
              <span>Add to list</span>
            </button>
            <button class="popover-tile" data-action="add-to-queue" data-id="${esc(t.id)}">
              ${ICONS.queue}
              <span>Queue</span>
            </button>
            <button class="popover-tile" data-action="share-track" data-id="${esc(t.id)}">
              ${ICONS.share}
              <span>Share</span>
            </button>
          </div>

          <button class="popover-row" data-action="toggle-speed-pitch">
            <span>Speed &amp; pitch</span>
            <span style="font-size:12.5px;color:var(--accent);font-weight:700;">${speed.toFixed(2)}× ${state.popoverSpeedExpanded ? "▾" : "▸"}</span>
          </button>

          ${state.popoverSpeedExpanded ? `
            <div class="speed-pitch-box">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12.5px;">
                <span>Pitch follows speed<br/><small style="color:var(--text-muted);font-size:11px;">Varispeed vinyl resample</small></span>
                <button class="sg-switch ${varispeed ? "on" : ""}" data-action="toggle-setting" data-key="spotifyglass.pitchFollowsSpeed"></button>
              </div>
              <div class="slider-line">
                <div class="slider-line-head"><span>Speed</span><span>${speed.toFixed(2)}×</span></div>
                <input type="range" min="0.5" max="1.8" step="0.05" value="${speed}" data-range-key="spotifyglass.speed" />
              </div>
              <button class="soft-btn" style="padding:7px;font-size:12px;" data-action="reset-speed-pitch">Reset 1.00×</button>
            </div>
          ` : ""}

          <button class="popover-row" data-action="open-settings-sub" data-sub="audio">
            <span>Audio effects (Bass &amp; Reverb)</span>
            <span style="font-size:12px;color:var(--text-muted);">${s["spotifyglass.audioEffectsEnabled"] ? "On" : "Off"}</span>
          </button>

          ${t.collectionId ? `
            <button class="popover-row" data-action="open-itunes-alb" data-id="${esc(t.collectionId)}" data-title="${esc(t.albumName)}" data-sub="${esc(t.artist)}" data-cover="${esc(t.cover)}">
              <span>Go to album</span>
              ${ICONS.chevron}
            </button>
          ` : ""}

          <button class="popover-row" data-action="open-timer-modal">
            <span>Sleep timer</span>
            <span style="font-size:12px;color:var(--text-muted);">${state.sleepTimerSeconds > 0 ? fmtTime(state.sleepTimerSeconds) : "Off"}</span>
          </button>

          <button class="popover-row" data-action="open-settings">
            <span>Mod Settings</span>
            ${ICONS.chevron}
          </button>

          ${t.source === "local" ? `
            <button class="popover-row danger" data-action="delete-local" data-id="${esc(t.id)}">
              <span>Delete local file</span>
            </button>
          ` : ""}
        </div>
      </div>
    `;
  }

  function renderModSettings() {
    const s = state.settings;
    const sub = state.settingsSubpage;
    let title = "Mod Settings";
    let body = "";

    if (!sub) {
      body = `
        <div class="settings-card" style="background:linear-gradient(135deg, rgba(var(--accent-rgb), 0.16), rgba(23,23,28,0.95));border-color:rgba(var(--accent-rgb),0.32);">
          <button class="settings-row" data-action="open-install-guide">
            <div class="settings-row-left">
              <img src="docs/icon.png" style="width:38px;height:38px;border-radius:10px;" alt="" />
              <div class="settings-row-text">
                <strong>taurus. v0.60.6</strong>
                <small>Add to iPhone Home Screen for full-screen app</small>
              </div>
            </div>
            <div class="settings-row-right"><span>Install</span>${ICONS.chevron}</div>
          </button>
        </div>

        <div class="settings-card-label">Appearance</div>
        <div class="settings-card">
          <div class="settings-row">
            <div class="settings-row-left"><div class="settings-row-text"><strong>Redesigned UI</strong><small>iOS 26 Liquid Glass across the app</small></div></div>
            <button class="sg-switch glow ${s["spotifyglass.redesignedUI"] ? "on" : ""}" data-action="toggle-setting" data-key="spotifyglass.redesignedUI"></button>
          </div>
          <div class="settings-row" style="flex-direction:column;align-items:flex-start;gap:10px;">
            <div style="display:flex;justify-content:space-between;width:100%;">
              <strong>Accent Colour</strong>
              <span style="font-size:12.5px;color:var(--accent);font-weight:700;">${esc(s["spotifyglass.accentColor"])}</span>
            </div>
            <div class="accent-swatches">
              ${Store.ACCENT_PRESETS.map((p) => `
                <button class="swatch ${s["spotifyglass.accentColor"] === p.value ? "active" : ""}" style="background:${p.value}" data-action="set-accent" data-val="${p.value}" title="${p.name}"></button>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="settings-card-label">Karaoke</div>
        <div class="settings-card">
          <div class="settings-row">
            <div class="settings-row-left"><div class="settings-row-text"><strong>Sing (Live Vocal Isolation)</strong><small>Mid/Side vocal removal slider in Lyrics</small></div></div>
            <button class="sg-switch ${s["spotifyglass.singEnabled"] ? "on" : ""}" data-action="toggle-setting" data-key="spotifyglass.singEnabled"></button>
          </div>
        </div>

        <div class="settings-card-label">Parts</div>
        <div class="settings-card">
          <button class="settings-row" data-action="open-settings-sub" data-sub="navbar">
            <div class="settings-row-left"><div class="settings-row-text"><strong>Navbar</strong><small>Reorder tabs, hide labels</small></div></div>
            <div class="settings-row-right">${ICONS.chevron}</div>
          </button>
          <button class="settings-row" data-action="open-settings-sub" data-sub="lyrics">
            <div class="settings-row-left"><div class="settings-row-text"><strong>Lyrics</strong><small>LRCLIB synced lyrics &amp; lock screen lyrics</small></div></div>
            <div class="settings-row-right">${ICONS.chevron}</div>
          </button>
          <button class="settings-row" data-action="open-settings-sub" data-sub="player">
            <div class="settings-row-left"><div class="settings-row-text"><strong>Player &amp; Blocked Artists</strong><small>Gestures, moving background, auto-skip</small></div></div>
            <div class="settings-row-right">${ICONS.chevron}</div>
          </button>
          <button class="settings-row" data-action="open-settings-sub" data-sub="audio">
            <div class="settings-row-left"><div class="settings-row-text"><strong>Audio Effects (Live DSP)</strong><small>Bass Boost, Reverb2 Hall &amp; EQ presets</small></div></div>
            <div class="settings-row-right"><span>${s["spotifyglass.audioEffectsEnabled"] ? "On" : "Off"}</span>${ICONS.chevron}</div>
          </button>
          <button class="settings-row" data-action="open-settings-sub" data-sub="haptics">
            <div class="settings-row-left"><div class="settings-row-text"><strong>Vibrations &amp; Music Haptics</strong><small>Live FFT bass &amp; drum pulse</small></div></div>
            <div class="settings-row-right"><span>${s["spotifyglass.musicHaptics"] ? "On" : "Off"}</span>${ICONS.chevron}</div>
          </button>
        </div>

        <div class="settings-card-label">Mod</div>
        <div class="settings-card">
          <button class="settings-row" data-action="open-settings-sub" data-sub="flags">
            <div class="settings-row-left"><div class="settings-row-text"><strong>Labs &amp; All Flags</strong><small>Remote-config flags</small></div></div>
            <div class="settings-row-right">${ICONS.chevron}</div>
          </button>
          <button class="settings-row" data-action="export-backup">
            <div class="settings-row-left"><div class="settings-row-text"><strong>Export Settings Backup</strong><small>Copy spotifyglass.* JSON to clipboard</small></div></div>
            <div class="settings-row-right">${ICONS.chevron}</div>
          </button>
          <button class="settings-row" data-action="reset-settings">
            <div class="settings-row-left"><div class="settings-row-text"><strong style="color:#ff453a;">Reset all settings</strong><small>Restores default taurus configuration</small></div></div>
          </button>
        </div>
      `;
    } else if (sub === "navbar") {
      title = "Navbar";
      const tabs = s["spotifyglass.tabs"];
      body = `
        <div class="settings-card">
          <div class="settings-row">
            <div class="settings-row-left"><div class="settings-row-text"><strong>Hide labels</strong><small>Icons only on the floating glass tab bar</small></div></div>
            <button class="sg-switch ${s["spotifyglass.hideTabLabels"] ? "on" : ""}" data-action="toggle-setting" data-key="spotifyglass.hideTabLabels"></button>
          </div>
        </div>
        <div class="settings-card-label">Tab Order</div>
        <div class="settings-card">
          ${tabs.map((tb, idx) => `
            <div class="settings-row">
              <strong>${esc(tb.label)}</strong>
              <div class="settings-row-right">
                ${idx > 0 ? `<button class="glass-circle" style="width:28px;height:28px;font-size:12px;" data-action="move-tab-up" data-idx="${idx}">↑</button>` : ""}
                <button class="sg-switch ${tb.visible ? "on" : ""}" data-action="toggle-tab-vis" data-idx="${idx}"></button>
              </div>
            </div>
          `).join("")}
        </div>
      `;
    } else if (sub === "lyrics") {
      title = "Lyrics";
      body = `
        <div class="settings-card">
          <div class="settings-row">
            <div class="settings-row-left"><div class="settings-row-text"><strong>Lock Screen Lyrics</strong><small>Pushes live sung line to OS Lock Screen via MediaSession</small></div></div>
            <button class="sg-switch ${s["spotifyglass.lockScreenLyrics"] ? "on" : ""}" data-action="toggle-setting" data-key="spotifyglass.lockScreenLyrics"></button>
          </div>
          <div class="settings-row">
            <div class="settings-row-left"><div class="settings-row-text"><strong>Show source badge</strong><small>Display LRCLIB sync status</small></div></div>
            <button class="sg-switch ${s["spotifyglass.lyricsShowSource"] ? "on" : ""}" data-action="toggle-setting" data-key="spotifyglass.lyricsShowSource"></button>
          </div>
        </div>
      `;
    } else if (sub === "player") {
      title = "Player & Blocked Artists";
      const blocked = s["spotifyglass.blockedArtists"] || [];
      body = `
        <div class="settings-card">
          <div class="settings-row">
            <div class="settings-row-left"><div class="settings-row-text"><strong>Hide device button on bar</strong></div></div>
            <button class="sg-switch ${s["spotifyglass.hideDeviceButton"] ? "on" : ""}" data-action="toggle-setting" data-key="spotifyglass.hideDeviceButton"></button>
          </div>
          <div class="settings-row">
            <div class="settings-row-left"><div class="settings-row-text"><strong>Moving player background</strong><small>Animated album-palette mesh</small></div></div>
            <button class="sg-switch ${s["spotifyglass.movingBackground"] ? "on" : ""}" data-action="toggle-setting" data-key="spotifyglass.movingBackground"></button>
          </div>
        </div>

        <div class="settings-card-label">Blocked Artists (${blocked.length})</div>
        <div class="settings-card">
          <div class="settings-row" style="gap:8px;">
            <input id="blocked-artist-input" type="text" placeholder="Artist name to auto-skip..." style="flex:1;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.14);border-radius:10px;padding:9px 11px;font-size:13.5px;outline:none;" />
            <button class="glass-pill" style="padding:8px 14px;font-size:12.5px;font-weight:700;" data-action="add-blocked-artist">Block</button>
          </div>
          ${blocked.map((name, idx) => `
            <div class="settings-row">
              <span>${esc(name)}</span>
              <button style="color:#ff453a;font-size:12.5px;font-weight:700;" data-action="remove-blocked-artist" data-idx="${idx}">Remove</button>
            </div>
          `).join("")}
        </div>
      `;
    } else if (sub === "audio") {
      title = "Audio Effects (Live DSP)";
      body = `
        <div class="settings-card">
          <div class="settings-row">
            <div class="settings-row-left"><div class="settings-row-text"><strong>Enable DSP Audio Engine</strong><small>Applies live to streaming &amp; local audio</small></div></div>
            <button class="sg-switch ${s["spotifyglass.audioEffectsEnabled"] ? "on" : ""}" data-action="toggle-setting" data-key="spotifyglass.audioEffectsEnabled"></button>
          </div>
        </div>
        <div class="settings-card" style="${s["spotifyglass.audioEffectsEnabled"] ? "" : "opacity:0.5;"}">
          <div class="settings-row" style="flex-direction:column;align-items:stretch;gap:7px;">
            <div class="slider-line-head"><span>Bass Boost</span><span>+${s["spotifyglass.bassBoost"]}%</span></div>
            <input type="range" min="0" max="100" step="5" value="${s["spotifyglass.bassBoost"]}" data-range-key="spotifyglass.bassBoost" />
          </div>
          <div class="settings-row" style="flex-direction:column;align-items:stretch;gap:7px;">
            <div class="slider-line-head"><span>Reverb2 Spatial Hall</span><span>${s["spotifyglass.reverbMix"]}%</span></div>
            <input type="range" min="0" max="80" step="5" value="${s["spotifyglass.reverbMix"]}" data-range-key="spotifyglass.reverbMix" />
          </div>
          <div class="settings-row" style="flex-direction:column;align-items:flex-start;gap:9px;">
            <strong>EQ Preset</strong>
            <div class="chip-row" style="margin:0;width:100%;">
              ${["Flat", "Bass Booster", "Vocal Clarity", "Late Night", "Liquid Glass"].map((eq) => `
                <button class="filter-chip ${s["spotifyglass.eqPreset"] === eq ? "active" : ""}" data-action="set-setting" data-key="spotifyglass.eqPreset" data-val="${eq}">${eq}</button>
              `).join("")}
            </div>
          </div>
        </div>
      `;
    } else if (sub === "haptics") {
      title = "Vibrations & Music Haptics";
      body = `
        <div class="settings-card">
          <div class="settings-row">
            <div class="settings-row-left"><div class="settings-row-text"><strong>Music Haptics</strong><small>Real-time FFT sub-bass &amp; drum pulse</small></div></div>
            <button class="sg-switch ${s["spotifyglass.musicHaptics"] ? "on" : ""}" data-action="toggle-setting" data-key="spotifyglass.musicHaptics"></button>
          </div>
          ${s["spotifyglass.musicHaptics"] ? `
            <div class="settings-row">
              <span>Follows</span>
              <div class="segmented">
                ${["Everything", "Beat", "Bass"].map((m) => `
                  <button class="${s["spotifyglass.musicHapticsFollows"] === m ? "active" : ""}" data-action="set-setting" data-key="spotifyglass.musicHapticsFollows" data-val="${m}">${m}</button>
                `).join("")}
              </div>
            </div>
          ` : ""}
        </div>
      `;
    } else if (sub === "flags") {
      title = "Labs & Flags";
      body = `
        <div class="settings-card">
          ${Store.REMOTE_FLAGS.map((f) => {
            const locked = f.forcedInRedesign && s["spotifyglass.redesignedUI"];
            const curVal = locked ? "On" : (s["spotifyglass.flags"]?.[f.key] || "Auto");
            return `
              <div class="settings-row" style="flex-direction:column;align-items:stretch;gap:8px;">
                <div>
                  <strong style="font-size:13.5px;">${esc(f.label)}</strong>
                  <div style="font-size:11px;color:var(--text-muted);font-family:monospace;">${esc(f.key)}</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span style="font-size:11.5px;color:${locked ? "var(--accent)" : "var(--text-subtle)"};">${locked ? "Forced by Redesign" : "Override"}</span>
                  <div class="segmented" style="${locked ? "opacity:0.55;pointer-events:none;" : ""}">
                    ${["Auto", "Off", "On"].map((opt) => `
                      <button class="${curVal === opt ? "active" : ""}" data-action="set-flag" data-flag="${esc(f.key)}" data-val="${opt}">${opt}</button>
                    `).join("")}
                  </div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
    }

    return `
      <div class="settings-screen">
        <div class="settings-nav">
          <button class="glass-circle" style="width:36px;height:36px;" data-action="${sub ? "settings-back" : "close-settings"}">${ICONS.back}</button>
          <div class="settings-nav-title">${esc(title)}</div>
          <button style="font-size:14px;font-weight:700;color:var(--accent);" data-action="close-settings">Done</button>
        </div>
        <div class="settings-body">
          <div class="settings-inner">${body}</div>
        </div>
      </div>
    `;
  }

  function renderSideDrawer() {
    return `
      <div class="drawer-backdrop" data-action="close-drawer">
        <div class="side-drawer" onclick="event.stopPropagation()">
          <div style="display:flex;align-items:center;gap:12px;padding-bottom:16px;border-bottom:1px solid rgba(255,255,255,0.1);margin-bottom:8px;">
            <img src="docs/icon.png" style="width:46px;height:46px;border-radius:12px;" alt="" />
            <div>
              <div style="font-size:17px;font-weight:800;">taurus.</div>
              <div style="font-size:12px;color:var(--accent);font-weight:600;">Liquid Glass Web App</div>
            </div>
          </div>

          <button class="popover-row" style="background:rgba(var(--accent-rgb),0.16);border:1px solid rgba(var(--accent-rgb),0.34);" data-action="open-settings">
            <span style="font-weight:700;">✦ Mod Settings</span>
            ${ICONS.chevron}
          </button>
          <button class="popover-row" data-action="trigger-import"><span>Import Local Audio (MP3/M4A)</span>${ICONS.chevron}</button>
          <button class="popover-row" data-action="open-create-playlist"><span>Create Playlist</span>${ICONS.chevron}</button>
          <button class="popover-row" data-action="open-install-guide"><span>Install on iPhone Home Screen</span>${ICONS.chevron}</button>

          <div style="margin-top:auto;font-size:11.5px;color:var(--text-subtle);line-height:1.45;padding:8px;">
            Hold the <strong>Home</strong> tab anytime to jump straight to Mod Settings.
          </div>
        </div>
      </div>
    `;
  }

  function renderModals() {
    if (state.addToPlaylistTrack) {
      const t = state.addToPlaylistTrack;
      return `
        <div class="modal-overlay" data-action="close-modals">
          <div class="modal-card" onclick="event.stopPropagation()">
            <h3 style="font-size:18px;font-weight:800;margin-bottom:4px;">Add to Playlist</h3>
            <p style="font-size:12.5px;color:var(--text-muted);margin-bottom:14px;">${esc(t.title)} — ${esc(t.artist)}</p>
            <div class="settings-card" style="margin-bottom:10px;">
              <button class="settings-row" data-action="toggle-like" data-id="${esc(t.id)}">
                <strong>Liked Songs</strong>
                <span style="color:var(--accent);font-weight:700;">${isLiked(t.id) ? "Saved ✓" : "+ Add"}</span>
              </button>
              ${state.library.playlists.map((pl) => `
                <button class="settings-row" data-action="add-track-to-pl" data-pl="${esc(pl.id)}" data-track="${esc(t.id)}">
                  <strong>${esc(pl.title)}</strong>
                  <span style="color:var(--text-muted);">${pl.tracks.length} tracks</span>
                </button>
              `).join("")}
            </div>
            <button class="primary-cta" data-action="open-create-playlist">New Playlist</button>
            <button class="soft-btn" style="margin-top:8px;" data-action="close-modals">Cancel</button>
          </div>
        </div>
      `;
    }

    if (state.createPlaylistModalOpen) {
      return `
        <div class="modal-overlay" data-action="close-modals">
          <div class="modal-card" onclick="event.stopPropagation()">
            <h3 style="font-size:19px;font-weight:800;margin-bottom:10px;">New Playlist</h3>
            <input id="new-playlist-name" type="text" placeholder="Playlist name..." autofocus style="width:100%;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.16);border-radius:12px;padding:12px;font-size:15px;outline:none;margin-bottom:8px;" />
            <button class="primary-cta" data-action="confirm-create-playlist">Create</button>
            <button class="soft-btn" style="margin-top:8px;" data-action="close-modals">Cancel</button>
          </div>
        </div>
      `;
    }

    if (state.sleepTimerModalOpen) {
      return `
        <div class="modal-overlay" data-action="close-modals">
          <div class="modal-card" onclick="event.stopPropagation()">
            <h3 style="font-size:18px;font-weight:800;margin-bottom:12px;">Sleep Timer</h3>
            <div class="settings-card" style="margin-bottom:10px;">
              ${[5, 10, 15, 30, 45, 60].map((m) => `
                <button class="settings-row" data-action="set-timer" data-min="${m}">
                  <span>${m} minutes</span>${ICONS.chevron}
                </button>
              `).join("")}
              <button class="settings-row" data-action="set-timer" data-min="0">
                <span style="color:#ff453a;font-weight:600;">Turn off timer</span>
              </button>
            </div>
            <button class="soft-btn" data-action="close-modals">Cancel</button>
          </div>
        </div>
      `;
    }

    if (state.installGuideOpen) {
      return `
        <div class="modal-overlay" data-action="close-modals">
          <div class="modal-card" onclick="event.stopPropagation()">
            <img src="docs/banner.png" style="width:100%;border-radius:16px;margin-bottom:14px;" alt="taurus" />
            <h3 style="font-size:20px;font-weight:800;margin-bottom:8px;">Install taurus. on iPhone</h3>
            <p style="font-size:13.5px;line-height:1.55;color:var(--text-muted);margin-bottom:12px;">
              1. Open this site in <strong>Safari</strong> on your iPhone (works on any Wi-Fi or 5G).<br/>
              2. Tap the <strong>Share</strong> button at the bottom of Safari.<br/>
              3. Scroll down and tap <strong>Add to Home Screen</strong>.<br/>
              4. Launch <strong>taurus</strong> from your Home Screen — it opens full-screen like a native iOS app with lock-screen controls!
            </p>
            <button class="primary-cta" data-action="close-modals">Got it</button>
          </div>
        </div>
      `;
    }

    return "";
  }

  function render() {
    applyTheme();
    const app = document.getElementById("app");
    if (!app) return;

    app.innerHTML = `
      <div class="app-viewport" id="app-viewport">
        ${state.openCollection
          ? renderCollection()
          : state.activeTab === "search"
            ? renderSearch()
            : state.activeTab === "library"
              ? renderLibrary()
              : renderHome()}
      </div>
      ${renderBottomChrome()}
      ${state.playerOpen ? renderFullPlayer() : ""}
      ${state.queueOpen ? renderQueueSheet() : ""}
      ${state.popoverOpen ? renderPopover() : ""}
      ${state.drawerOpen ? renderSideDrawer() : ""}
      ${state.settingsOpen ? renderModSettings() : ""}
      ${renderModals()}
      <input type="file" id="local-audio-picker" accept="audio/*" multiple hidden />
    `;

    renderToastOnly();
    bindDynamicInputs();
  }

  function bindDynamicInputs() {
    // Live Search input (never re-renders whole page while typing!)
    const searchInput = document.getElementById("search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        const clr = document.getElementById("search-clear-btn");
        if (clr) clr.style.display = state.searchQuery ? "inline" : "none";
        if (state.searchTimer) clearTimeout(state.searchTimer);
        state.searchTimer = setTimeout(() => executeSearch(state.searchQuery), 360);
      });
      searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          if (state.searchTimer) clearTimeout(state.searchTimer);
          executeSearch(state.searchQuery);
          searchInput.blur();
        }
      });
    }

    // Local audio file picker (IndexedDB offline storage)
    const filePicker = document.getElementById("local-audio-picker");
    if (filePicker) {
      filePicker.addEventListener("change", async (e) => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;
        let added = 0;
        for (const f of files) {
          try {
            const rec = await Store.saveLocalAudioFile(f);
            const track = {
              id: rec.id,
              source: "local",
              title: rec.title,
              artist: rec.artist,
              albumName: "Offline Library",
              duration: 0,
              explicit: false,
              cover: API.FALLBACK_COVERS.local,
              blob: rec.blob,
              isFullTrack: true,
            };
            state.localTracks.unshift(track);
            registerTracks([track]);
            added++;
          } catch {
            // skip invalid file
          }
        }
        showToast(`Imported ${added} audio file${added === 1 ? "" : "s"} offline`);
        if (state.openCollection?.id === "local") {
          state.openCollection.tracks = [...state.localTracks];
        }
        render();
      });
    }

    // Hold Home tab -> Mod Settings
    const homeBtn = document.getElementById("home-tab-btn");
    if (homeBtn) {
      let holdTimer = null;
      const startHold = () => {
        holdTimer = setTimeout(() => {
          holdTimer = null;
          state.settingsOpen = true;
          state.settingsSubpage = null;
          showToast("Mod Settings");
          render();
        }, 450);
      };
      const cancelHold = () => {
        if (holdTimer) clearTimeout(holdTimer);
      };
      homeBtn.addEventListener("pointerdown", startHold);
      homeBtn.addEventListener("pointerup", cancelHold);
      homeBtn.addEventListener("pointerleave", cancelHold);
    }

    // Interactive scrubber click
    const scrubber = document.getElementById("player-scrubber");
    if (scrubber) {
      scrubber.addEventListener("click", (e) => {
        const rect = scrubber.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        engine.seek(ratio * (state.duration || state.currentTrack?.duration || 0));
      });
    }

    // Double-tap gesture zones on Now Playing artwork
    const artStage = document.getElementById("player-art-stage");
    if (artStage) {
      artStage.addEventListener("click", (e) => {
        const now = Date.now();
        if (now - state.lastTapTime < 320) {
          state.lastTapTime = 0;
          const rect = artStage.getBoundingClientRect();
          const xRatio = (e.clientX - rect.left) / rect.width;
          if (xRatio < 0.33) {
            engine.seek(Math.max(0, engine.currentTime - 10));
            triggerGesture("↺ Rewind 10s");
          } else if (xRatio > 0.66) {
            engine.seek(engine.currentTime + 10);
            triggerGesture("↻ Forward 10s");
          } else {
            togglePlay();
            triggerGesture(engine.paused ? "⏸ Paused" : "▶ Playing");
          }
        } else {
          state.lastTapTime = now;
        }
      });
    }

    // Sing vertical vocal-isolation slider drag
    const singCap = document.getElementById("sing-slider-capsule");
    if (singCap) {
      const updateFromY = (clientY) => {
        const rect = singCap.getBoundingClientRect();
        const pct = Math.round(Math.max(0, Math.min(1, (rect.bottom - clientY) / rect.height)) * 100);
        state.settings["spotifyglass.singVocalLevel"] = pct;
        Store.saveSettings(state.settings);
        syncAudioParams();
        const fill = document.getElementById("sing-slider-fill");
        const txt = document.getElementById("sing-slider-pct");
        if (fill) fill.style.height = `${pct}%`;
        if (txt) txt.textContent = `${pct}%`;
      };
      let dragging = false;
      singCap.addEventListener("pointerdown", (e) => {
        dragging = true;
        singCap.setPointerCapture(e.pointerId);
        updateFromY(e.clientY);
      });
      singCap.addEventListener("pointermove", (e) => {
        if (dragging) updateFromY(e.clientY);
      });
      singCap.addEventListener("pointerup", () => {
        dragging = false;
      });
    }

    // Range sliders (Speed, Bass Boost, Reverb)
    document.querySelectorAll("input[data-range-key]").forEach((input) => {
      input.addEventListener("input", (e) => {
        const key = e.target.dataset.rangeKey;
        state.settings[key] = Number(e.target.value);
        Store.saveSettings(state.settings);
        syncAudioParams();
        render();
      });
    });
  }

  function triggerGesture(label) {
    state.gestureText = label;
    if (state.gestureTimer) clearTimeout(state.gestureTimer);
    render();
    state.gestureTimer = setTimeout(() => {
      state.gestureText = "";
      render();
    }, 650);
  }

  // ===== Global Click Delegation =====
  document.addEventListener("click", async (e) => {
    const el = e.target.closest("[data-action]");
    if (!el) return;
    const action = el.dataset.action;

    switch (action) {
      case "switch-tab":
        state.openCollection = null;
        state.activeTab = el.dataset.tab;
        render();
        break;

      case "open-liked":
        openCollectionView({
          id: "liked",
          kind: "playlist",
          title: "Liked Songs",
          creator: "You",
          cover: API.FALLBACK_COVERS.liked,
          meta: `Playlist • ${state.library.likedTracks.length} songs`,
          tracks: [...state.library.likedTracks],
        });
        break;

      case "open-local":
        openCollectionView({
          id: "local",
          kind: "playlist",
          title: "Imported Offline Files",
          creator: "On Device",
          cover: API.FALLBACK_COVERS.local,
          meta: `Offline • ${state.localTracks.length} files`,
          tracks: [...state.localTracks],
        });
        break;

      case "open-custom-pl": {
        const pl = state.library.playlists.find((p) => p.id === el.dataset.id);
        if (!pl) break;
        registerTracks(pl.tracks);
        openCollectionView({
          id: pl.id,
          kind: "playlist",
          title: pl.title,
          creator: "You",
          cover: pl.cover || API.FALLBACK_COVERS.playlist,
          meta: `Playlist • ${pl.tracks.length} songs`,
          tracks: [...pl.tracks],
        });
        break;
      }

      case "open-audius-pl":
        state.popoverOpen = false;
        state.playerOpen = false;
        openCollectionView({
          id: `audius-pl-${el.dataset.id}`,
          source: "audius-playlist",
          sourceId: el.dataset.id,
          kind: "playlist",
          title: el.dataset.title || "Playlist",
          creator: el.dataset.sub || "Audius",
          cover: el.dataset.cover || API.FALLBACK_COVERS.playlist,
        });
        break;

      case "open-itunes-alb":
        state.popoverOpen = false;
        state.playerOpen = false;
        openCollectionView({
          id: `itunes-alb-${el.dataset.id}`,
          source: "itunes-album",
          sourceId: el.dataset.id,
          kind: "album",
          title: el.dataset.title || "Album",
          subtitle: el.dataset.sub || "Artist",
          cover: el.dataset.cover || API.FALLBACK_COVERS.playlist,
        });
        break;

      case "open-genre":
        openCollectionView({
          id: `genre-${el.dataset.genre}`,
          source: "audius-genre",
          genre: el.dataset.genre,
          kind: "playlist",
          title: `${el.dataset.label} — Full Tracks`,
          creator: "Audius Charts",
          cover: API.FALLBACK_COVERS.playlist,
          meta: "Trending Full-Length Tracks",
        });
        break;

      case "close-collection":
        state.openCollection = null;
        render();
        break;

      case "toggle-save-collection": {
        const col = state.openCollection;
        if (!col || col.id === "liked" || col.id === "local") break;
        const exists = state.library.savedCollections.some((c) => c.id === col.id);
        if (exists) {
          state.library.savedCollections = state.library.savedCollections.filter((c) => c.id !== col.id);
          showToast("Removed from Your Library");
        } else {
          state.library.savedCollections.unshift({
            id: col.id,
            kind: col.kind,
            source: col.source,
            sourceId: col.sourceId,
            title: col.title,
            subtitle: col.subtitle || col.creator,
            cover: col.cover,
          });
          showToast("Saved to Your Library");
        }
        Store.saveLibrary(state.library);
        render();
        break;
      }

      case "play-collection": {
        const col = state.openCollection;
        if (!col || !col.tracks.length) break;
        if (state.currentContextId === col.id && state.isPlaying) {
          togglePlay();
        } else {
          const list = state.shuffle ? [...col.tracks].sort(() => Math.random() - 0.5) : col.tracks;
          playTrack(list[0], list, col.id);
        }
        break;
      }

      case "play-trending": {
        const track = state.trendingTracks.find((t) => t.id === el.dataset.id);
        if (track) playTrack(track, state.trendingTracks, "trending");
        break;
      }

      case "play-recent": {
        const track = state.library.recentTracks.find((t) => t.id === el.dataset.id);
        if (track) playTrack(track, state.library.recentTracks, "recent");
        break;
      }

      case "play-track": {
        const track = findTrack(el.dataset.id);
        if (!track) break;
        const ctx = el.dataset.ctx;
        const list =
          ctx === state.openCollection?.id
            ? state.openCollection.tracks
            : ctx === "search"
              ? state.searchResults.tracks
              : state.queue;
        playTrack(track, list.length ? list : [track], ctx || state.currentContextId);
        break;
      }

      case "track-more":
        e.stopPropagation();
        state.popoverTrack = findTrack(el.dataset.id);
        state.popoverOpen = true;
        render();
        break;

      case "open-player":
        if (e.target.closest(".npb-btn")) return;
        state.playerOpen = true;
        render();
        break;

      case "close-player":
        state.playerOpen = false;
        state.lyricsOpen = false;
        state.queueOpen = false;
        state.popoverOpen = false;
        render();
        break;

      case "open-player-popover":
        state.popoverTrack = state.currentTrack;
        state.popoverOpen = true;
        render();
        break;

      case "close-popover":
        state.popoverOpen = false;
        render();
        break;

      case "toggle-play":
        e.stopPropagation();
        togglePlay();
        break;

      case "next-track":
        nextTrack();
        break;

      case "prev-track":
        prevTrack();
        break;

      case "toggle-shuffle":
        state.shuffle = !state.shuffle;
        showToast(state.shuffle ? "Shuffle on" : "Shuffle off");
        render();
        break;

      case "cycle-repeat":
        state.repeat = state.repeat === "off" ? "all" : state.repeat === "all" ? "one" : "off";
        showToast(`Repeat: ${state.repeat}`);
        render();
        break;

      case "toggle-like":
        e.stopPropagation();
        toggleLike(findTrack(el.dataset.id) || state.currentTrack);
        break;

      case "toggle-lyrics":
        state.lyricsOpen = !state.lyricsOpen;
        state.lastLyricIdx = -1;
        render();
        break;

      case "seek-lyric":
        engine.seek(Number(el.dataset.time) + 0.05);
        if (engine.paused) engine.play();
        break;

      case "toggle-sing-slider":
        state.singSliderExpanded = !state.singSliderExpanded;
        render();
        break;

      case "open-queue":
        state.queueOpen = true;
        render();
        break;

      case "close-queue-bg":
        state.queueOpen = false;
        state.queueEdit = false;
        render();
        break;

      case "toggle-queue-edit":
        state.queueEdit = !state.queueEdit;
        render();
        break;

      case "queue-move-up": {
        const idx = state.queue.findIndex((q) => q.id === el.dataset.id);
        if (idx > 1) {
          [state.queue[idx - 1], state.queue[idx]] = [state.queue[idx], state.queue[idx - 1]];
          render();
        }
        break;
      }

      case "queue-remove":
        state.queue = state.queue.filter((q) => q.id !== el.dataset.id);
        render();
        break;

      case "reshuffle-queue": {
        if (!state.currentTrack) break;
        const rest = state.queue.filter((q) => q.id !== state.currentTrack.id).sort(() => Math.random() - 0.5);
        state.queue = [state.currentTrack, ...rest];
        showToast("Queue reshuffled");
        render();
        break;
      }

      case "add-to-queue": {
        const track = findTrack(el.dataset.id);
        if (track) {
          state.queue.push(track);
          state.popoverOpen = false;
          showToast(`Queued "${track.title}"`);
          render();
        }
        break;
      }

      case "share-track": {
        const track = findTrack(el.dataset.id);
        if (!track) break;
        const shareData = { title: `${track.title} — ${track.artist}`, text: `Listening to ${track.title} by ${track.artist} on taurus.`, url: location.href };
        if (navigator.share) {
          navigator.share(shareData).catch(() => {});
        } else {
          navigator.clipboard?.writeText(`${track.title} - ${track.artist} (${location.href})`).catch(() => {});
          showToast("Copied link to clipboard");
        }
        state.popoverOpen = false;
        render();
        break;
      }

      case "toggle-speed-pitch":
        state.popoverSpeedExpanded = !state.popoverSpeedExpanded;
        render();
        break;

      case "reset-speed-pitch":
        updateSetting("spotifyglass.speed", 1.0, "Speed reset to 1.00×");
        break;

      case "search-source":
        state.searchSource = el.dataset.src;
        render();
        if (state.searchQuery.trim()) executeSearch(state.searchQuery);
        break;

      case "clear-search":
        state.searchQuery = "";
        state.searchResults = { tracks: [], collections: [] };
        render();
        break;

      case "lib-filter":
        state.libraryFilter = el.dataset.filter;
        render();
        break;

      case "trigger-import":
        state.drawerOpen = false;
        document.getElementById("local-audio-picker")?.click();
        break;

      case "delete-local": {
        const id = el.dataset.id;
        await Store.deleteLocalAudioFile(id);
        state.localTracks = state.localTracks.filter((t) => t.id !== id);
        if (state.openCollection?.id === "local") {
          state.openCollection.tracks = [...state.localTracks];
        }
        state.popoverOpen = false;
        showToast("Deleted local audio file");
        render();
        break;
      }

      case "open-add-playlist":
        state.popoverOpen = false;
        state.addToPlaylistTrack = findTrack(el.dataset.id);
        render();
        break;

      case "add-track-to-pl": {
        const pl = state.library.playlists.find((p) => p.id === el.dataset.pl);
        const track = findTrack(el.dataset.track);
        if (pl && track) {
          const clean = { ...track };
          delete clean.blob;
          if (!pl.tracks.some((x) => x.id === clean.id)) {
            pl.tracks.push(clean);
            if (!pl.cover || pl.cover === API.FALLBACK_COVERS.playlist) pl.cover = clean.cover;
            Store.saveLibrary(state.library);
          }
          showToast(`Added to "${pl.title}"`);
        }
        state.addToPlaylistTrack = null;
        render();
        break;
      }

      case "open-create-playlist":
        state.drawerOpen = false;
        state.createPlaylistModalOpen = true;
        render();
        break;

      case "confirm-create-playlist": {
        const inp = document.getElementById("new-playlist-name");
        const name = (inp?.value || "").trim() || `Playlist #${state.library.playlists.length + 1}`;
        const initialTrack = state.addToPlaylistTrack ? [{ ...state.addToPlaylistTrack, blob: undefined }] : [];
        state.library.playlists.unshift({
          id: `pl-${Date.now()}`,
          title: name,
          creator: "You",
          cover: initialTrack[0]?.cover || API.FALLBACK_COVERS.playlist,
          tracks: initialTrack,
        });
        Store.saveLibrary(state.library);
        state.createPlaylistModalOpen = false;
        state.addToPlaylistTrack = null;
        showToast(`Created "${name}"`);
        render();
        break;
      }

      case "open-timer-modal":
        state.popoverOpen = false;
        state.sleepTimerModalOpen = true;
        render();
        break;

      case "set-timer": {
        const m = Number(el.dataset.min);
        state.sleepTimerSeconds = m * 60;
        state.sleepTimerModalOpen = false;
        showToast(m > 0 ? `Sleep timer set for ${m}m` : "Sleep timer off");
        render();
        break;
      }

      case "open-install-guide":
        state.drawerOpen = false;
        state.settingsOpen = false;
        state.installGuideOpen = true;
        render();
        break;

      case "close-modals":
        state.addToPlaylistTrack = null;
        state.createPlaylistModalOpen = false;
        state.sleepTimerModalOpen = false;
        state.installGuideOpen = false;
        render();
        break;

      case "open-drawer":
        state.drawerOpen = true;
        render();
        break;

      case "close-drawer":
        state.drawerOpen = false;
        render();
        break;

      case "open-settings":
        state.drawerOpen = false;
        state.popoverOpen = false;
        state.settingsOpen = true;
        state.settingsSubpage = null;
        render();
        break;

      case "open-settings-sub":
        state.popoverOpen = false;
        state.settingsOpen = true;
        state.settingsSubpage = el.dataset.sub;
        render();
        break;

      case "settings-back":
        state.settingsSubpage = null;
        render();
        break;

      case "close-settings":
        state.settingsOpen = false;
        state.settingsSubpage = null;
        render();
        break;

      case "toggle-setting": {
        const key = el.dataset.key;
        const val = !state.settings[key];
        const msg =
          key === "spotifyglass.redesignedUI"
            ? val
              ? "iOS 26 Liquid Glass active"
              : "Legacy Native UI active"
            : null;
        updateSetting(key, val, msg);
        break;
      }

      case "set-setting":
        updateSetting(el.dataset.key, el.dataset.val);
        break;

      case "set-accent":
        updateSetting("spotifyglass.accentColor", el.dataset.val, "Accent colour updated");
        break;

      case "move-tab-up": {
        const idx = Number(el.dataset.idx);
        const tabs = [...state.settings["spotifyglass.tabs"]];
        if (idx > 0) {
          [tabs[idx - 1], tabs[idx]] = [tabs[idx], tabs[idx - 1]];
          updateSetting("spotifyglass.tabs", tabs);
        }
        break;
      }

      case "toggle-tab-vis": {
        const idx = Number(el.dataset.idx);
        const tabs = state.settings["spotifyglass.tabs"].map((tb, i) => (i === idx ? { ...tb, visible: !tb.visible } : tb));
        if (tabs.some((tb) => tb.visible)) updateSetting("spotifyglass.tabs", tabs);
        break;
      }

      case "add-blocked-artist": {
        const inp = document.getElementById("blocked-artist-input");
        const name = (inp?.value || "").trim();
        if (!name) break;
        const next = [...(state.settings["spotifyglass.blockedArtists"] || []), name];
        updateSetting("spotifyglass.blockedArtists", next, `Blocked ${name}`);
        break;
      }

      case "remove-blocked-artist": {
        const idx = Number(el.dataset.idx);
        const next = (state.settings["spotifyglass.blockedArtists"] || []).filter((_, i) => i !== idx);
        updateSetting("spotifyglass.blockedArtists", next);
        break;
      }

      case "set-flag":
        updateSetting("spotifyglass.flags", {
          ...state.settings["spotifyglass.flags"],
          [el.dataset.flag]: el.dataset.val,
        });
        break;

      case "export-backup":
        navigator.clipboard?.writeText(JSON.stringify(state.settings, null, 2)).catch(() => {});
        showToast("Copied spotifyglass.* JSON backup");
        break;

      case "reset-settings":
        state.settings = structuredClone(Store.DEFAULT_SETTINGS);
        Store.saveSettings(state.settings);
        syncAudioParams();
        showToast("Settings reset to defaults");
        render();
        break;
    }
  });

  // Register PWA Service Worker
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  // Boot
  applyTheme();
  syncAudioParams();
  render();
  loadInitialData();
})();

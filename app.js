(function () {
  "use strict";

  var WALLPAPERS = [
    { file: "bg1.jpg", name: "Mercedes-AMG GT Harbor", fallback: "linear-gradient(135deg,#0f172a,#1e293b)" },
    { file: "bg2.jpg", name: "Porsche 911 GT3 RS Alpine", fallback: "linear-gradient(135deg,#111827,#1f2937)" },
    { file: "bg3.jpg", name: "Anime Coastal Train Night", fallback: "linear-gradient(135deg,#172554,#312e81)" },
    { file: "bg4.jpg", name: "Anime Rainy Lantern Alley", fallback: "linear-gradient(135deg,#271812,#1c1917)" },
    { file: "bg5.jpg", name: "Deep Space Milky Way", fallback: "linear-gradient(135deg,#09090b,#2e1065)" },
    { file: "bg6.jpg", name: "Aurora Borealis Fjord", fallback: "linear-gradient(135deg,#022c22,#0f172a)" },
    { file: "bg7.jpg", name: "Mount Fuji Twilight", fallback: "linear-gradient(135deg,#0f172a,#1e3a5f)" },
    { file: "bg8.jpg", name: "Anime Ocean Cliff Dusk", fallback: "linear-gradient(135deg,#1e1b4b,#4c1d95)" }
  ];

  // Crisp, 100% offline inline SVG brand logos with colored glass backgrounds
  var FAVORITE_APPS = [
    {
      id: "samsung-tv-plus",
      name: "Samsung TV Plus",
      appId: "3201710015037",
      bg: "linear-gradient(135deg, rgba(11, 22, 51, 0.65) 0%, rgba(37, 99, 235, 0.55) 100%)",
      svg: '<svg viewBox="0 0 260 120"><text x="130" y="52" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="800" font-size="22" letter-spacing="3">SAMSUNG</text><rect x="52" y="64" width="156" height="36" rx="18" fill="#2563eb"/><text x="130" y="89" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="800" font-size="22" letter-spacing="1">TV PLUS</text></svg>'
    },
    {
      id: "youtube",
      name: "YouTube",
      appId: "111299001912",
      bg: "linear-gradient(135deg, rgba(255, 0, 0, 0.52) 0%, rgba(160, 0, 0, 0.42) 100%)",
      svg: '<svg viewBox="0 0 260 120"><rect x="24" y="34" width="70" height="50" rx="13" fill="#ff0000"/><polygon points="52,48 52,70 72,59" fill="#ffffff"/><text x="106" y="71" fill="#ffffff" font-family="Arial,sans-serif" font-weight="800" font-size="32" letter-spacing="-1">YouTube</text></svg>'
    },
    {
      id: "jiohotstar",
      name: "JioHotstar",
      appId: "3201606009684",
      bg: "linear-gradient(135deg, rgba(8, 19, 73, 0.62) 0%, rgba(29, 57, 166, 0.52) 55%, rgba(184, 29, 119, 0.55) 100%)",
      svg: '<svg viewBox="0 0 260 120"><path d="M56 26 L63 48 L85 55 L63 62 L56 84 L49 62 L27 55 L49 48 Z" fill="#ffffff"/><text x="158" y="68" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="800" font-size="29" letter-spacing="-0.5">JioHotstar</text></svg>'
    },
    {
      id: "apple-music",
      name: "Apple Music",
      appId: "3201908019041",
      bg: "linear-gradient(135deg, rgba(252, 60, 68, 0.58) 0%, rgba(217, 28, 92, 0.52) 100%)",
      svg: '<svg viewBox="0 0 260 120"><path d="M58 78 V41 L92 34 V71" stroke="#ffffff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><ellipse cx="49" cy="79" rx="11" ry="8" fill="#ffffff"/><ellipse cx="83" cy="72" rx="11" ry="8" fill="#ffffff"/><text x="112" y="70" fill="#ffffff" font-family="Arial,sans-serif" font-weight="700" font-size="31" letter-spacing="-0.5">Music</text></svg>'
    },
    {
      id: "spotify",
      name: "Spotify",
      appId: "3201606009684_spotify",
      bg: "linear-gradient(135deg, rgba(29, 185, 84, 0.52) 0%, rgba(18, 18, 18, 0.65) 100%)",
      svg: '<svg viewBox="0 0 260 120"><circle cx="58" cy="60" r="28" fill="#1db954"/><path d="M44 52 C54 49 66 50 74 55" stroke="#121212" stroke-width="4.5" stroke-linecap="round" fill="none"/><path d="M46 61 C55 59 64 60 71 64" stroke="#121212" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M49 70 C56 68 63 69 68 72" stroke="#121212" stroke-width="3.5" stroke-linecap="round" fill="none"/><text x="98" y="70" fill="#ffffff" font-family="Arial,sans-serif" font-weight="800" font-size="34" letter-spacing="-0.8">Spotify</text></svg>'
    },
    {
      id: "netflix",
      name: "Netflix",
      appId: "11101200001",
      bg: "linear-gradient(135deg, rgba(20, 20, 24, 0.68) 0%, rgba(150, 12, 20, 0.55) 100%)",
      svg: '<svg viewBox="0 0 260 120"><text x="130" y="74" text-anchor="middle" fill="#e50914" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="44" letter-spacing="3">NETFLIX</text></svg>'
    }
  ];

  var SECONDARY_APPS = [
    {
      id: "tizenbrew",
      name: "TizenBrew",
      appId: "tizenbrew",
      bg: "linear-gradient(135deg, rgba(14, 165, 233, 0.55) 0%, rgba(3, 105, 161, 0.62) 100%)",
      svg: '<svg viewBox="0 0 280 120"><rect x="46" y="38" width="44" height="48" rx="8" fill="none" stroke="#ffffff" stroke-width="5"/><path d="M90 48 H100 C106 48 106 72 100 72 H90" fill="none" stroke="#ffffff" stroke-width="5"/><path d="M46 38 Q56 24 68 32 Q80 22 90 38" fill="#fbbf24"/><text x="184" y="70" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="800" font-size="28">TizenBrew</text></svg>'
    },
    {
      id: "sonyliv",
      name: "SonyLIV",
      appId: "3201611011056",
      bg: "linear-gradient(135deg, rgba(12, 13, 20, 0.68) 0%, rgba(49, 46, 129, 0.58) 100%)",
      svg: '<svg viewBox="0 0 280 120"><text x="98" y="72" text-anchor="middle" fill="#ffffff" font-family="Georgia,serif" font-weight="700" font-size="34">SONY</text><rect x="156" y="34" width="76" height="52" rx="12" fill="url(#livg)"/><defs><linearGradient id="livg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f97316"/><stop offset="50%" stop-color="#ec4899"/><stop offset="100%" stop-color="#3b82f6"/></linearGradient></defs><text x="194" y="71" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="900" font-size="30">LIV</text></svg>'
    },
    {
      id: "prime-video",
      name: "Prime Video",
      appId: "3201512006785",
      bg: "linear-gradient(135deg, rgba(0, 26, 46, 0.68) 0%, rgba(0, 114, 206, 0.55) 100%)",
      svg: '<svg viewBox="0 0 280 120"><text x="140" y="64" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="800" font-size="34">prime video</text><path d="M84 78 Q140 100 196 78" stroke="#00a8e1" stroke-width="6" stroke-linecap="round" fill="none"/><polygon points="190,72 204,78 192,88" fill="#00a8e1"/></svg>'
    },
    {
      id: "apple-tv",
      name: "Apple TV+",
      appId: "3201807016597",
      bg: "linear-gradient(135deg, rgba(24, 24, 27, 0.68) 0%, rgba(63, 63, 70, 0.55) 100%)",
      svg: '<svg viewBox="0 0 280 120"><text x="140" y="74" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="700" font-size="44" letter-spacing="-1">tv+</text></svg>'
    },
    {
      id: "zee5",
      name: "ZEE5",
      appId: "3201805016311",
      bg: "linear-gradient(135deg, rgba(22, 12, 40, 0.68) 0%, rgba(91, 33, 182, 0.52) 100%)",
      svg: '<svg viewBox="0 0 280 120"><circle cx="140" cy="60" r="42" fill="none" stroke="#c084fc" stroke-width="4"/><text x="140" y="72" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="900" font-size="34" letter-spacing="1">ZEE5</text></svg>'
    },
    {
      id: "gallery",
      name: "Gallery",
      appId: "com.samsung.tv.gallery",
      bg: "linear-gradient(135deg, rgba(219, 39, 119, 0.58) 0%, rgba(147, 51, 234, 0.55) 100%)",
      svg: '<svg viewBox="0 0 280 120"><circle cx="76" cy="44" r="10" fill="#fb923c"/><circle cx="92" cy="54" r="10" fill="#facc15"/><circle cx="86" cy="72" r="10" fill="#f472b6"/><circle cx="66" cy="72" r="10" fill="#fde047"/><circle cx="60" cy="54" r="10" fill="#fb7185"/><circle cx="76" cy="60" r="7" fill="#ffffff"/><text x="176" y="70" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="800" font-size="32">Gallery</text></svg>'
    },
    {
      id: "browser",
      name: "Internet",
      appId: "org.tizen.browser",
      bg: "linear-gradient(135deg, rgba(79, 70, 229, 0.58) 0%, rgba(14, 165, 233, 0.55) 100%)",
      svg: '<svg viewBox="0 0 280 120"><circle cx="78" cy="60" r="28" fill="none" stroke="#ffffff" stroke-width="5"/><ellipse cx="78" cy="60" rx="13" ry="28" fill="none" stroke="#ffffff" stroke-width="4"/><line x1="50" y1="60" x2="106" y2="60" stroke="#ffffff" stroke-width="4"/><text x="176" y="70" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="800" font-size="30">Internet</text></svg>'
    }
  ];

  var DEFAULT_SETTINGS = {
    userName: "ABHIBRAR",
    bgIndex: 0,
    rotateSec: 25,
    wpSource: "online",
    customIds: {}
  };

  var state = {
    settings: loadSettings(),
    section: "dock", // "top", "dock", "grid"
    index: 0,
    activeModal: null, // "settings" | "inputs" | null
    modalIndex: 0,
    activeBgLayer: "a",
    rotateTimer: null,
    toastTimer: null
  };

  var GRID_COLS = 4;
  SECONDARY_APPS.unshift(FAVORITE_APPS.pop());

  function loadSettings() {
    try {
      var raw = localStorage.getItem("abhibrar_tv_os_v1");
      if (raw) {
        var parsed = JSON.parse(raw);
        return {
          userName: parsed.userName || DEFAULT_SETTINGS.userName,
          bgIndex: typeof parsed.bgIndex === "number" ? parsed.bgIndex % WALLPAPERS.length : 0,
          rotateSec: typeof parsed.rotateSec === "number" ? parsed.rotateSec : 25,
          wpSource: parsed.wpSource || "online",
          customIds: parsed.customIds || {}
        };
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
  }

  function saveSettings() {
    try {
      localStorage.setItem("abhibrar_tv_os_v1", JSON.stringify(state.settings));
    } catch (e) {}
  }

  function fitStageToViewport() {
    var stage = document.getElementById("tv-stage");
    var scaleX = window.innerWidth / 1920;
    var scaleY = window.innerHeight / 1080;
    var scale = Math.min(scaleX, scaleY);
    var offsetX = (window.innerWidth - 1920 * scale) / 2;
    var offsetY = (window.innerHeight - 1080 * scale) / 2;
    stage.style.transform = "translate3d(" + offsetX + "px," + offsetY + "px,0) scale(" + scale + ")";
  }

  function updateClock() {
    var now = new Date();
    var h = now.getHours();
    var m = now.getMinutes();
    var ampm = h >= 12 ? "PM" : "AM";
    var h12 = h % 12;
    if (h12 === 0) h12 = 12;
    var mm = m < 10 ? "0" + m : "" + m;

    var greet = "GOOD EVENING";
    if (h >= 5 && h < 12) greet = "GOOD MORNING";
    else if (h >= 12 && h < 17) greet = "GOOD AFTERNOON";

    var days = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
    var months = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];

    document.getElementById("greeting").textContent = greet + ", " + state.settings.userName.toUpperCase();
    document.getElementById("clock-time").textContent = h12 + ":" + mm;
    document.getElementById("clock-ampm").textContent = ampm;
    document.getElementById("clock-date").textContent = days[now.getDay()] + " " + now.getDate() + " " + months[now.getMonth()];
  }

  function updateSystemStatus() {
    var label = "BG " + (state.settings.bgIndex + 1) + "/" + WALLPAPERS.length;
    var el = document.getElementById("sys-status-text");
    try {
      if (window.tizen && tizen.systeminfo) {
        tizen.systeminfo.getPropertyValue("MEMORY", function (mem) {
          var pct = Math.round(((mem.total - mem.available) / mem.total) * 100);
          el.textContent = "RAM " + pct + "% · " + label;
        }, function () {
          el.textContent = "60Hz · " + label;
        });
        return;
      }
    } catch (e) {}
    el.textContent = "60Hz · " + label;
  }

  function preloadWallpapers() {
    for (var i = 0; i < WALLPAPERS.length; i++) {
      var img = new Image();
      img.src = WALLPAPERS[i].file;
    }
  }

  var onlineWallpapers = [];

  function loadOnlineWallpapers(done) {
    if (onlineWallpapers.length) { done(); return; }
    var apiUrl = "https://commons.wikimedia.org/w/api.php?action=query&generator=categorymembers&gcmtitle=Category:Featured_pictures_of_landscapes&gcmtype=file&gcmlimit=30&prop=imageinfo&iiprop=url&iiurlwidth=1920&format=json&origin=*";
    web(apiUrl, function (data) {
      if (data && data.query && data.query.pages) {
        var keys = Object.keys(data.query.pages);
        for (var i = 0; i < keys.length; i++) {
          var info = data.query.pages[keys[i]].imageinfo;
          if (info && info[0] && info[0].thumburl) {
            onlineWallpapers.push(info[0].thumburl);
          }
        }
        onlineWallpapers.sort(function () { return 0.5 - Math.random(); });
      }
      done();
    }, done);
  }

  function applyWallpaper(idx, announce) {
    state.settings.bgIndex = ((idx % WALLPAPERS.length) + WALLPAPERS.length) % WALLPAPERS.length;
    saveSettings();
    var wp = WALLPAPERS[state.settings.bgIndex];
    updateSystemStatus();

    function show(css) {
      var nextKey = state.activeBgLayer === "a" ? "b" : "a";
      var nextEl = document.getElementById("bg-" + nextKey);
      var currEl = document.getElementById("bg-" + state.activeBgLayer);
      nextEl.style.backgroundImage = css;
      nextEl.classList.add("active");
      currEl.classList.remove("active");
      state.activeBgLayer = nextKey;
    }

    if (state.settings.wpSource === "local") {
      show("url('" + wp.file + "'), " + wp.fallback);
      if (announce) showToast("Wallpaper: " + wp.name);
      return;
    }

    var ticket = applyWallpaper.ticket = (applyWallpaper.ticket || 0) + 1;
    loadOnlineWallpapers(function () {
      if (!onlineWallpapers.length) {
        if (ticket === applyWallpaper.ticket) show("url('" + wp.file + "'), " + wp.fallback);
        return;
      }
      applyWallpaper.n = (applyWallpaper.n || 0) + 1;
      var url = onlineWallpapers[applyWallpaper.n % onlineWallpapers.length];
      var img = new Image();
      img.onload = function () {
        if (ticket === applyWallpaper.ticket) show("url('" + url + "')");
      };
      img.onerror = function () {
        if (ticket === applyWallpaper.ticket) show("url('" + wp.file + "'), " + wp.fallback);
      };
      img.src = url;
    });
    if (announce) showToast("Loading HD landscape wallpaper...");
  }

  function resetWallpaperTimer() {
    if (state.rotateTimer) {
      clearInterval(state.rotateTimer);
      state.rotateTimer = null;
    }
    if (state.settings.rotateSec > 0) {
      state.rotateTimer = setInterval(function () {
        applyWallpaper(state.settings.bgIndex + 1, false);
      }, state.settings.rotateSec * 1000);
    }
  }

  function createAppCard(app, section, index) {
    var card = document.createElement("div");
    card.className = "app-card focusable";
    card.setAttribute("data-section", section);
    card.setAttribute("data-index", String(index));
    card.style.background = app.bg;
    card.innerHTML = '<div class="app-logo-wrap">' + app.svg + "</div>";
    card.setAttribute("data-app", app.id);
    setLogo(card, app);
    card.addEventListener("click", function () {
      state.section = section;
      state.index = index;
      updateFocus();
      activateCurrent();
    });
    return card;
  }

  function renderApps() {
    var dockRow = document.getElementById("dock-row");
    var gridEl = document.getElementById("apps-grid");
    dockRow.innerHTML = "";
    gridEl.innerHTML = "";

    for (var i = 0; i < FAVORITE_APPS.length; i++) {
      dockRow.appendChild(createAppCard(FAVORITE_APPS[i], "dock", i));
    }
    for (var j = 0; j < SECONDARY_APPS.length; j++) {
      gridEl.appendChild(createAppCard(SECONDARY_APPS[j], "grid", j));
    }
  }

  function setHeroTitle(text) {
    var titleEl = document.getElementById("hero-title");
    if (titleEl.textContent === text) return;
    titleEl.classList.add("switching");
    setTimeout(function () {
      titleEl.textContent = text;
      titleEl.classList.remove("switching");
    }, 90);
  }

  function updateFocus() {
    var all = document.querySelectorAll(".focusable");
    for (var i = 0; i < all.length; i++) {
      all[i].classList.remove("focused");
    }

    var target = document.querySelector('.focusable[data-section="' + state.section + '"][data-index="' + state.index + '"]');
    if (target) {
      target.classList.add("focused");
    }

    document.body.classList.toggle("in-grid", state.section === "grid");
    var track = document.getElementById("content-track");
    if (state.section === "top") {
      track.style.transform = "translate3d(0, 0, 0)";
      var names = ["Fix apps", "Next Wallpaper", "Settings"];
      setHeroTitle(names[state.index] || "ABHIBRAR TV");
    } else if (state.section === "dock") {
      track.style.transform = "translate3d(0, 0, 0)";
      if (FAVORITE_APPS[state.index]) setHeroTitle(FAVORITE_APPS[state.index].name);
    } else if (state.section === "grid") {
      var row = Math.floor(state.index / GRID_COLS);
      var offset = 290 + row * 256;
      track.style.transform = "translate3d(0, -" + offset + "px, 0)";
      if (SECONDARY_APPS[state.index]) setHeroTitle(SECONDARY_APPS[state.index].name);
    }
  }

  function launchTizenApp(app) {
    if (app.id === "mystore") { openStore(); return; }
    var id = state.settings.customIds[app.id] || realId(app) || app.appId;
    if (tvReady && !id) { showToast(app.name + " not found. Use Fix apps to link it."); return; }
    if (tvReady) {
      showToast("Opening " + app.name + "...");
      ask("/launch?id=" + encodeURIComponent(id), function () {}, function (j) {
        showToast(app.name + " did not open" + (j && j.error ? ": " + j.error : ""));
      });
      return;
    }
    try {
      if (window.tizen && tizen.application) {
        tizen.application.launch(id, function () {
          showToast("Launching " + app.name + "...");
        }, function () {
          showToast(app.name + " not installed or App ID differs (check Fix apps)");
        });
        return;
      }
    } catch (e) {}
    showToast("Launching " + app.name + " (Tizen ID: " + id + ")");
  }

  function activateCurrent() {
    if (state.section === "top") {
      if (state.index === 0) { fixing = !fixing; showToast(fixing ? "Choose the card that opens the wrong app" : "Fix mode off"); }
      else if (state.index === 1) applyWallpaper(state.settings.bgIndex + 1, true);
      else if (state.index === 2) openMenu();
    } else if (fixing) {
      openPicker((state.section === "dock" ? FAVORITE_APPS : SECONDARY_APPS)[state.index]);
    } else if (state.section === "dock") {
      launchTizenApp(FAVORITE_APPS[state.index]);
    } else if (state.section === "grid") {
      launchTizenApp(SECONDARY_APPS[state.index]);
    }
  }

  function getSettingsItems() {
    var rotateLabels = { 15: "Every 15s", 25: "Every 25s", 60: "Every 60s", 0: "Off (Locked)" };
    return [
      {
        label: "Next Wallpaper",
        value: state.settings.wpSource === "local"
          ? WALLPAPERS[state.settings.bgIndex].name + " (" + (state.settings.bgIndex + 1) + "/8)"
          : "Load New HD Photo",
        action: function () { applyWallpaper(state.settings.bgIndex + 1, false); renderSettingsModal(); }
      },
      {
        label: "Wallpaper Source",
        value: state.settings.wpSource === "local" ? "My Local (bg1-bg8)" : "Online HD Landscapes",
        action: function () {
          state.settings.wpSource = state.settings.wpSource === "local" ? "online" : "local";
          saveSettings();
          applyWallpaper(state.settings.bgIndex, true);
          renderSettingsModal();
        }
      },
      {
        label: "Photo Frame Mode",
        value: "Start Now (Green Key)",
        action: function () {
          closeModals();
          startPhotoFrame();
        }
      },
      {
        label: "Auto-Rotate Wallpapers",
        value: rotateLabels[state.settings.rotateSec] || "Every 25s",
        action: function () {
          var cycle = [15, 25, 60, 0];
          var pos = cycle.indexOf(state.settings.rotateSec);
          state.settings.rotateSec = cycle[(pos + 1) % cycle.length];
          saveSettings();
          resetWallpaperTimer();
          renderSettingsModal();
        }
      },
      {
        label: "Profile Name",
        value: state.settings.userName,
        action: function () {
          var val = window.prompt("Enter display name:", state.settings.userName);
          if (val && val.trim()) {
            state.settings.userName = val.trim();
            saveSettings();
            updateClock();
            renderSettingsModal();
          }
        }
      },
      {
        label: "Close Settings",
        value: "OK",
        action: closeModals
      }
    ];
  }

  function renderSettingsModal() {
    var list = document.getElementById("settings-list");
    var items = getSettingsItems();
    list.innerHTML = "";
    for (var i = 0; i < items.length; i++) {
      (function (idx, item) {
        var row = document.createElement("div");
        row.className = "modal-row" + (idx === state.modalIndex ? " focused" : "");
        row.innerHTML = '<span>' + item.label + '</span><span class="row-val">' + item.value + '</span>';
        row.addEventListener("click", function () {
          state.modalIndex = idx;
          item.action();
        });
        list.appendChild(row);
      })(i, items[i]);
    }
  }

  function openSettingsModal() {
    state.activeModal = "settings";
    state.modalIndex = 0;
    renderSettingsModal();
    document.getElementById("settings-modal").classList.remove("hidden");
  }

  function openInputsModal() {
    state.activeModal = "inputs";
    state.modalIndex = 0;
    var sources = ["HDMI 1", "HDMI 2 (eARC)", "HDMI 3", "Live TV / Broadcast", "Close"];
    var list = document.getElementById("inputs-list");
    list.innerHTML = "";
    for (var i = 0; i < sources.length; i++) {
      (function (idx, name) {
        var row = document.createElement("div");
        row.className = "modal-row" + (idx === state.modalIndex ? " focused" : "");
        row.innerHTML = '<span>' + name + '</span><span class="row-val">' + (name === "Close" ? "OK" : "Source") + '</span>';
        row.addEventListener("click", function () {
          if (name === "Close") closeModals();
          else showToast("Use Samsung Remote Source button for " + name);
        });
        list.appendChild(row);
      })(i, sources[i]);
    }
    document.getElementById("inputs-modal").classList.remove("hidden");
  }

  function closeModals() {
    state.activeModal = null;
    document.getElementById("settings-modal").classList.add("hidden");
    document.getElementById("inputs-modal").classList.add("hidden");
  }

  function showToast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      el.classList.remove("show");
    }, 2600);
  }

  function handleKeyDown(e) {
    var code = e.keyCode;
    if ([37, 38, 39, 40, 13, 10009, 27, 8, 406, 87].indexOf(code) !== -1) {
      e.preventDefault();
    }

    // Blue key (406) or W key (87): quick switch wallpaper
    if (code === 406 || code === 87) {
      applyWallpaper(state.settings.bgIndex + 1, true);
      resetWallpaperTimer();
      return;
    }

    // Modal navigation
    if (state.activeModal) {
      var rows = document.querySelectorAll("#" + state.activeModal + "-list .modal-row");
      if (code === 10009 || code === 27 || code === 8) {
        closeModals();
      } else if (code === 38) {
        state.modalIndex = Math.max(0, state.modalIndex - 1);
      } else if (code === 40) {
        state.modalIndex = Math.min(rows.length - 1, state.modalIndex + 1);
      } else if (code === 13) {
        if (state.activeModal === "settings") {
          getSettingsItems()[state.modalIndex].action();
        } else {
          rows[state.modalIndex].click();
        }
        return;
      }
      for (var r = 0; r < rows.length; r++) {
        rows[r].classList.toggle("focused", r === state.modalIndex);
      }
      return;
    }

    // Main spatial navigation
    if (code === 13) {
      activateCurrent();
      return;
    }
    if (code === 10009) {
      try {
        if (window.tizen && tizen.application) {
          tizen.application.getCurrentApplication().exit();
        }
      } catch (err) {}
      return;
    }

    if (state.section === "top") {
      if (code === 37) state.index = Math.max(0, state.index - 1);
      else if (code === 39) state.index = Math.min(2, state.index + 1);
      else if (code === 40) {
        state.section = "dock";
        state.index = Math.min(FAVORITE_APPS.length - 1, state.index * 2);
      }
    } else if (state.section === "dock") {
      if (code === 37) state.index = Math.max(0, state.index - 1);
      else if (code === 39) state.index = Math.min(FAVORITE_APPS.length - 1, state.index + 1);
      else if (code === 38) {
        state.section = "top";
        state.index = Math.min(2, Math.floor(state.index / 2));
      } else if (code === 40) {
        state.section = "grid";
        state.index = Math.min(SECONDARY_APPS.length - 1, Math.min(GRID_COLS - 1, state.index));
      }
    } else if (state.section === "grid") {
      if (code === 37 && state.index % GRID_COLS > 0) state.index -= 1;
      else if (code === 39 && state.index % GRID_COLS < GRID_COLS - 1 && state.index + 1 < SECONDARY_APPS.length) state.index += 1;
      else if (code === 38) {
        if (state.index < GRID_COLS) {
          state.section = "dock";
          state.index = Math.min(FAVORITE_APPS.length - 1, state.index);
        } else {
          state.index -= GRID_COLS;
        }
      } else if (code === 40) {
        if (state.index + GRID_COLS < SECONDARY_APPS.length) {
          state.index += GRID_COLS;
        }
      }
    }

    updateFocus();
  }

  function bindTopClicks() {
    var pills = document.querySelectorAll("#top-pills .pill-btn");
    for (var i = 0; i < pills.length; i++) {
      (function (idx) {
        pills[idx].addEventListener("click", function () {
          state.section = "top";
          state.index = idx;
          updateFocus();
          activateCurrent();
        });
      })(i);
    }
  }

  function registerTizenKeys() {
    try {
      if (window.tizen && tizen.tvinputdevice) {
        tizen.tvinputdevice.registerKey("ColorF1Green");
        tizen.tvinputdevice.registerKey("ColorF3Blue");
      }
    } catch (e) {}
  }

  function init() {
    fitStageToViewport();
    window.addEventListener("resize", fitStageToViewport);
    registerTizenKeys();
    preloadWallpapers();
    renderApps();
    bindTopClicks();
    updateClock();
    setInterval(updateClock, 10000);
    applyWallpaper(state.settings.bgIndex, false);
    resetWallpaperTimer();
    updateFocus();
    document.addEventListener("keydown", handleKeyDown);
  }

  window.addEventListener("DOMContentLoaded", init);

  // ---- TizenBrew bridge: the page has no TV API, so service.js does that work ----
  var API = "http://127.0.0.1:8095", tvApps = [], tvReady = false;
  function ask(path, ok, fail) {
    var x = new XMLHttpRequest(); x.open("GET", API + path); x.timeout = 8000;
    x.onload = function () { var j; try { j = JSON.parse(x.responseText); } catch (e) { return fail(); } j.ok ? ok(j) : fail(j); };
    x.onerror = x.ontimeout = fail; x.send();
  }
  function norm(n) { return String(n).toLowerCase().replace(/[^a-z0-9]/g, "").replace(/^webbrowser$/, "internet").replace(/^hotstar$/, "jiohotstar").replace(/^tvplus$/, "samsungtvplus"); }
  var MATCH = { samsungtvplus: /tv ?plus/i, youtube: /^youtube$/i, jiohotstar: /hotstar/i, spotify: /^spotify/i, applemusic: /^apple ?music/i, netflix: /^netflix$/i, primevideo: /prime ?video/i, appletv: /^apple ?tv/i, sonyliv: /sony ?liv/i, zee5: /zee ?5/i, tizenbrew: /tizenbrew/i, gallery: /^gallery$/i, internet: /^(internet|web ?browser|browser)$/i };
  function realId(app) {
    var re = MATCH[norm(app.name)];
    var hit = tvApps.filter(function (a) { return re ? re.test(a.name.trim()) || (re.source === "tv ?plus" && /tv[-_.]?plus/i.test(a.id)) : norm(a.name) === norm(app.name); });
    hit.sort(function (x, y) { return x.name.length - y.name.length; });
    return hit[0] && hit[0].id;
  }
  // Installed apps that are not already listed get added with the TV's own icon.
  var JUNK = /service|widget|popup|agent|daemon|component|provider|engine|sample|setup|guide|viewer|alert|^app$|^com\.|^org\./i;
  var USER = /^(apple tv|youtube kids|jiocinema|jiotv.*|tizenbrew|tizentube|gallery|jellyfin|apps)$/i;
  var shown = {}; try { shown = JSON.parse(localStorage.getItem("shown")) || {}; } catch (x) {}
  function addMine() {
    var seen = {}, ids = {};
    for (var i = SECONDARY_APPS.length - 1; i >= 0; i--) {
      if (!realId(SECONDARY_APPS[i]) && !state.settings.customIds[SECONDARY_APPS[i].id]) SECONDARY_APPS.splice(i, 1);
    }
    FAVORITE_APPS.concat(SECONDARY_APPS).forEach(function (a) { seen[norm(a.name)] = 1; var id = state.settings.customIds[a.id] || realId(a); if (id) ids[id] = 1; });
    tvApps.slice().sort(function (a, b) { return a.name.localeCompare(b.name); }).forEach(function (a) {
      var installed = /^[A-Za-z0-9]{10}\./.test(a.id) || /^\d{8,}$/.test(a.id);
      if (shown[a.id] === false || ids[a.id] || seen[norm(a.name)] || !(shown[a.id] || USER.test(a.name) || (installed && !JUNK.test(a.name)))) return;
      seen[norm(a.name)] = 1;
      var name = a.name.replace(/[<>&"]/g, "");
      SECONDARY_APPS.push({ id: "tv_" + a.id, name: name, appId: a.id, bg: "linear-gradient(135deg, rgba(79, 70, 229, 0.58), rgba(219, 39, 119, 0.55))",
        svg: a.icon ? '<img alt="" style="max-width:100%;max-height:100%" title="' + name + '" onerror="this.parentNode.textContent=this.title" src="' + API + "/icon?id=" + encodeURIComponent(a.id) + '">' : '<span style="font-size:30px;font-weight:700">' + name + "</span>" });
    });
    SECONDARY_APPS.push({ id: "mystore", name: "My Store", bg: "linear-gradient(135deg, rgba(245, 158, 11, 0.62), rgba(239, 68, 68, 0.58))", svg: '<span style="font-size:44px;font-weight:700;color:#fff">My Store</span>' });
    [FAVORITE_APPS, SECONDARY_APPS].forEach(function (list) { for (var n = list.length - 1; n >= 0; n--) { var id = state.settings.customIds[list[n].id] || realId(list[n]); if (id && shown[id] === false) list.splice(n, 1); } });
    state.index = 0; renderApps(); updateFocus();
  }
  function openStore() {
    var el = document.createElement("div"); el.className = "picker"; document.getElementById("tv-stage").appendChild(el);
    picker = { el: el, i: 0, title: "My Store", list: [{ name: "Samsung app store", go: 1 }, { name: "TizenTube: add NPM module @foxreis/tizentube", tip: 1 }, { name: "Close" }],
      run: function (x) {
        if (x.go) { var st = tvApps.filter(function (a) { return /^(apps|samsung apps)$/i.test(a.name); })[0]; if (st) ask("/launch?id=" + encodeURIComponent(st.id), function () {}, function () { showToast("Press Home, then Apps"); }); else showToast("Press Home, then Apps"); }
        if (x.tip) showToast("In TizenBrew choose Add NPM Module and type @foxreis/tizentube");
      } };
    drawPicker();
  }
  function connect(n) {
    ask("/apps", function (j) { tvApps = j.apps; tvReady = true; addMine(); },
      function () { setTimeout(function () { connect(n + 1); }, n < 20 ? 1000 : 5000); });
  }
  connect(0);
  document.addEventListener("keydown", function (e) {
    var open = document.querySelector(".modal-backdrop:not(.hidden)");
    if (e.keyCode === 10009 && !open && !picker) { e.preventDefault(); e.stopImmediatePropagation(); fixing = false; state.section = "dock"; state.index = 0; updateFocus(); }
  }, true);

  // ---- Link a card to the right TV app ----
  var fixing = false, picker = null;
  function openPicker(app) {
    if (!tvApps.length) { showToast("App list is still loading"); return; }
    var list = tvApps.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
    var el = document.createElement("div"); el.className = "picker"; document.getElementById("tv-stage").appendChild(el);
    picker = { el: el, list: list, i: 0, app: app }; drawPicker();
  }
  function drawPicker() {
    var p = picker, from = Math.max(0, p.i - 4);
    p.el.innerHTML = "<h2></h2>"; p.el.firstChild.textContent = p.title || "Which app is " + p.app.name + "?";
    p.list.slice(from, from + 9).forEach(function (a, n) {
      var d = document.createElement("div"); d.textContent = a.name; if (from + n === p.i) d.className = "sel"; p.el.appendChild(d);
    });
  }
  window.addEventListener("keydown", function (e) {
    if (!picker) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var k = e.keyCode, n = picker.list.length;
    if (k === 38 || k === 40) { picker.i = (picker.i + (k === 38 ? -1 : 1) + n) % n; drawPicker(); return; }
    if (k === 37 || k === 39) { picker.i = Math.max(0, Math.min(n - 1, picker.i + (k === 37 ? -9 : 9))); drawPicker(); return; }
    if (k !== 13 && k !== 10009 && k !== 27) return;
    if (k === 13 && picker.run) {
      var run = picker.run, item = picker.list[picker.i];
      picker.el.parentNode.removeChild(picker.el); picker = null; run(item); return;
    }
    if (k === 13) {
      state.settings.customIds[picker.app.id] = picker.list[picker.i].id;
      try { localStorage.setItem("fix_" + picker.app.id, picker.list[picker.i].id); } catch (x) {}
      showToast(picker.app.name + " linked"); fixing = false;
    }
    picker.el.parentNode.removeChild(picker.el); picker = null;
  }, true);
  FAVORITE_APPS.concat(SECONDARY_APPS).forEach(function (a) {
    try { var v = localStorage.getItem("fix_" + a.id); if (v) state.settings.customIds[a.id] = v; } catch (x) {}
  });

  // ---- Instant Photo Frame / Zen Mode (Apple TV Aerial style) ----
  function startPhotoFrame() {
    idle = Date.now() - 130000;
    document.body.classList.add("saving");
    if (saver) {
      saver.innerHTML = "<b>" + document.getElementById("clock-time").textContent + "</b><span></span>";
      saver.lastChild.textContent = document.getElementById("clock-date").textContent + (weatherText ? "  \u00b7  " + weatherText : "");
    }
  }
  window.addEventListener("keydown", function (e) {
    if ((e.keyCode === 404 || e.keyCode === 90) && !state.activeModal && !picker) {
      e.preventDefault();
      startPhotoFrame();
    }
  });

  function box(cls, parent) { var d = document.createElement("div"); d.className = cls; parent.appendChild(d); return d; }
  function web(url, ok, fail) {
    var x = new XMLHttpRequest(); x.open("GET", url); x.timeout = 8000;
    x.onload = function () { try { ok(JSON.parse(x.responseText)); } catch (e) { if (fail) fail(); } };
    x.onerror = x.ontimeout = function () { if (fail) fail(); };
    x.send();
  }
  // ---- Weather (city comes from the internet connection) and a thought for the day ----
  var head = document.querySelector(".brand-clock"), sky = box("weather", head), thought = box("thought", head);
  var LINES = ["Small steps every day go a long way.", "Kindness costs nothing and gives much.", "Learn one new thing today.", "Patience makes hard work easier.", "Be grateful for what is here now.", "Honest work brings quiet sleep.", "Start now, improve as you go."];
  thought.textContent = LINES[Math.floor(Date.now() / 86400000) % LINES.length];
  var weatherText = "";
  function weather() {
    web("https://ipwho.is/", function (p) {
      web("https://api.open-meteo.com/v1/forecast?current_weather=true&latitude=" + p.latitude + "&longitude=" + p.longitude, function (w) {
        weatherText = p.city + "  " + Math.round(w.current_weather.temperature) + "\u00b0C";
        sky.textContent = weatherText;
      });
    });
  }
  weather(); setInterval(weather, 1800000);
  // ---- Screensaver after 2 quiet minutes ----
  var stage = document.getElementById("tv-stage"), saver = box("saver", stage), idle = Date.now();
  setInterval(function () {
    var on = Date.now() - idle > 120000;
    document.body.classList.toggle("saving", on);
    if (on) saver.innerHTML = "<b>" + document.getElementById("clock-time").textContent + "</b><span></span>",
      saver.lastChild.textContent = document.getElementById("clock-date").textContent + (weatherText ? "  \u00b7  " + weatherText : "");
  }, 1000);
  window.addEventListener("keydown", function (e) {
    var asleep = document.body.classList.contains("saving");
    idle = Date.now(); document.body.classList.remove("saving");
    if (asleep) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  // ---- Welcome ----
  var hi = box("welcome", stage); hi.innerHTML = '<i></i><i></i><i></i><small>ABHIBRAR TV OS</small><b>Welcome</b><span>Powered by Abhibrar</span><u></u>';
  setTimeout(function () { hi.parentNode.removeChild(hi); }, 4200);

  // Keep crisp inline SVG logos intact; never overwrite them with TV pinwheel icons
  function setLogo(card, app) {
    if (app.svg && app.svg.indexOf("<svg") !== -1) return;
  }

  // ---- Add or block apps ----
  function list(title, items, run, at) {
    var el = document.createElement("div"); el.className = "picker"; document.getElementById("tv-stage").appendChild(el);
    picker = { el: el, i: at || 0, title: title, list: items, run: run }; drawPicker();
  }
  function openMenu() {
    list("Settings", [{ name: "Add or block apps", go: function () { manage(0); } }, { name: "Display settings", go: openSettingsModal }, { name: "Close", go: function () {} }], function (x) { x.go(); });
  }
  function manage(at) {
    var cards = {};
    FAVORITE_APPS.concat(SECONDARY_APPS).forEach(function (a) { var id = state.settings.customIds[a.id] || realId(a) || a.appId; if (id) cards[id] = 1; });
    var items = tvApps.slice().sort(function (a, b) { return a.name.localeCompare(b.name); })
      .filter(function (a) { return cards[a.id] || shown[a.id] !== undefined || !JUNK.test(a.name); })
      .map(function (a) { var on = shown[a.id] === undefined ? !!cards[a.id] : shown[a.id]; return { name: (on ? "\u2713  " : "\u2715  ") + a.name, id: a.id, on: on }; });
    items.unshift({ name: "Save and close" });
    list("OK to add or block", items, function (x) {
      if (!x.id) { location.reload(); return; }
      shown[x.id] = !x.on;
      try { localStorage.setItem("shown", JSON.stringify(shown)); } catch (e) {}
      manage(items.indexOf(x));
    }, at);
  }
  // Back must never leave the home screen
  try { history.pushState(1, ""); window.addEventListener("popstate", function () { history.pushState(1, ""); }); } catch (x) {}
})();

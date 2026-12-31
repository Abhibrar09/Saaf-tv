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

  // Convert SVG string to a rock-solid data URI <img> so 2021 Tizen WebView NEVER drops or blanks logos
  function svgToDataUri(svgStr) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgStr);
  }

  // Crisp, 100% offline brand logos with colored frosted-glass card tints
  var FAVORITE_APPS = [
    {
      id: "samsung-tv-plus",
      name: "Samsung TV Plus",
      appId: "3201907018807",
      fallbackIds: ["com.samsung.tv.tvplus", "org.tizen.tvplus", "3201710015037", "com.samsung.tv.aria-video", "3201808016802"],
      bg: "linear-gradient(145deg, rgba(15, 32, 76, 0.78) 0%, rgba(37, 99, 235, 0.62) 100%)",
      glow: "rgba(56, 189, 248, 0.55)",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" width="260" height="120" viewBox="0 0 260 120"><rect x="24" y="34" width="58" height="44" rx="10" fill="none" stroke="#38bdf8" stroke-width="6"/><rect x="42" y="84" width="22" height="5" rx="2.5" fill="#fb923c"/><text x="98" y="54" fill="#ffffff" font-family="Arial,sans-serif" font-weight="800" font-size="22" letter-spacing="1.2">Samsung</text><rect x="98" y="64" width="126" height="28" rx="14" fill="#2563eb"/><text x="161" y="84" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="800" font-size="18" letter-spacing="1">TV PLUS</text></svg>'
    },
    {
      id: "youtube",
      name: "YouTube",
      appId: "111299001912",
      fallbackIds: ["9Ur5IzDKqV.TizenYouTube", "com.google.youtube.tv"],
      bg: "linear-gradient(145deg, rgba(220, 38, 38, 0.68) 0%, rgba(127, 29, 29, 0.74) 100%)",
      glow: "rgba(239, 68, 68, 0.55)",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" width="260" height="120" viewBox="0 0 260 120"><rect x="22" y="35" width="72" height="50" rx="14" fill="#ff0000"/><polygon points="50,48 50,72 72,60" fill="#ffffff"/><text x="106" y="71" fill="#ffffff" font-family="Arial,sans-serif" font-weight="800" font-size="32" letter-spacing="-0.8">YouTube</text></svg>'
    },
    {
      id: "jiohotstar",
      name: "JioHotstar",
      appId: "3201606009684",
      fallbackIds: ["3201909019271", "3201809017014"],
      bg: "linear-gradient(145deg, rgba(12, 24, 92, 0.8) 0%, rgba(37, 72, 196, 0.68) 52%, rgba(219, 39, 119, 0.68) 100%)",
      glow: "rgba(236, 72, 153, 0.55)",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" width="260" height="120" viewBox="0 0 260 120"><path d="M52 24 L59 48 L83 55 L59 62 L52 86 L45 62 L21 55 L45 48 Z" fill="#ffffff"/><text x="162" y="68" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="800" font-size="29" letter-spacing="-0.5">JioHotstar</text></svg>'
    },
    {
      id: "apple-music",
      name: "Apple Music",
      appId: "3201908019041",
      fallbackIds: ["3201908019041"],
      bg: "linear-gradient(145deg, rgba(252, 60, 68, 0.74) 0%, rgba(200, 24, 88, 0.72) 100%)",
      glow: "rgba(251, 113, 133, 0.55)",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" width="260" height="120" viewBox="0 0 260 120"><path d="M56 78 V40 L92 33 V71" stroke="#ffffff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><ellipse cx="47" cy="80" rx="11" ry="8" fill="#ffffff"/><ellipse cx="83" cy="73" rx="11" ry="8" fill="#ffffff"/><text x="112" y="70" fill="#ffffff" font-family="Arial,sans-serif" font-weight="700" font-size="33" letter-spacing="-0.5">Music</text></svg>'
    },
    {
      id: "spotify",
      name: "Spotify",
      appId: "3201606009684",
      fallbackIds: ["3201504001965"],
      bg: "linear-gradient(145deg, rgba(22, 163, 74, 0.68) 0%, rgba(16, 26, 22, 0.82) 100%)",
      glow: "rgba(34, 197, 94, 0.55)",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" width="260" height="120" viewBox="0 0 260 120"><circle cx="56" cy="60" r="29" fill="#1db954"/><path d="M41 51 C52 48 65 49 74 54" stroke="#111111" stroke-width="4.8" stroke-linecap="round" fill="none"/><path d="M44 61 C53 59 63 60 70 64" stroke="#111111" stroke-width="4.2" stroke-linecap="round" fill="none"/><path d="M47 70 C54 68 62 69 67 72" stroke="#111111" stroke-width="3.6" stroke-linecap="round" fill="none"/><text x="98" y="71" fill="#ffffff" font-family="Arial,sans-serif" font-weight="800" font-size="34" letter-spacing="-0.8">Spotify</text></svg>'
    },
    {
      id: "netflix",
      name: "Netflix",
      appId: "11101200001",
      fallbackIds: ["11101200001"],
      bg: "linear-gradient(145deg, rgba(20, 20, 26, 0.84) 0%, rgba(153, 27, 27, 0.68) 100%)",
      glow: "rgba(229, 9, 20, 0.55)",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" width="260" height="120" viewBox="0 0 260 120"><text x="130" y="75" text-anchor="middle" fill="#e50914" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="44" letter-spacing="3">NETFLIX</text></svg>'
    }
  ];

  var SECONDARY_APPS = [
    {
      id: "tizenbrew",
      name: "TizenBrew",
      appId: "xvC5904972.TizenBrewStandalone",
      fallbackIds: ["tizenbrew"],
      bg: "linear-gradient(145deg, rgba(14, 165, 233, 0.68) 0%, rgba(3, 105, 161, 0.76) 100%)",
      glow: "rgba(56, 189, 248, 0.5)",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" width="280" height="120" viewBox="0 0 280 120"><rect x="40" y="40" width="44" height="46" rx="8" fill="none" stroke="#ffffff" stroke-width="5"/><path d="M84 50 H95 C102 50 102 74 95 74 H84" fill="none" stroke="#ffffff" stroke-width="5"/><path d="M38 40 Q48 22 62 30 Q76 20 86 40 Z" fill="#fbbf24"/><text x="186" y="70" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="800" font-size="28">TizenBrew</text></svg>'
    },
    {
      id: "sonyliv",
      name: "SonyLIV",
      appId: "3201611011056",
      bg: "linear-gradient(145deg, rgba(16, 18, 32, 0.8) 0%, rgba(67, 56, 202, 0.68) 100%)",
      glow: "rgba(129, 140, 248, 0.5)",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" width="280" height="120" viewBox="0 0 280 120"><defs><linearGradient id="livg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f97316"/><stop offset="50%" stop-color="#ec4899"/><stop offset="100%" stop-color="#3b82f6"/></linearGradient></defs><text x="96" y="72" text-anchor="middle" fill="#ffffff" font-family="Georgia,serif" font-weight="700" font-size="34">SONY</text><rect x="156" y="34" width="78" height="52" rx="12" fill="url(#livg)"/><text x="195" y="71" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="900" font-size="30">LIV</text></svg>'
    },
    {
      id: "prime-video",
      name: "Prime Video",
      appId: "3201512006785",
      bg: "linear-gradient(145deg, rgba(0, 32, 58, 0.8) 0%, rgba(0, 114, 206, 0.68) 100%)",
      glow: "rgba(0, 168, 225, 0.5)",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" width="280" height="120" viewBox="0 0 280 120"><text x="140" y="62" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="800" font-size="34">prime video</text><path d="M84 78 Q140 100 196 78" stroke="#00a8e1" stroke-width="6" stroke-linecap="round" fill="none"/><polygon points="190,71 205,77 193,88" fill="#00a8e1"/></svg>'
    },
    {
      id: "apple-tv",
      name: "Apple TV+",
      appId: "3201807016597",
      bg: "linear-gradient(145deg, rgba(24, 24, 30, 0.82) 0%, rgba(72, 72, 82, 0.68) 100%)",
      glow: "rgba(255, 255, 255, 0.4)",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" width="280" height="120" viewBox="0 0 280 120"><path d="M104 42 C108 35 115 35 115 35 C115 35 116 42 111 47 C106 51 101 50 104 42 Z" fill="#ffffff"/><path d="M98 52 C104 49 111 52 114 52 C117 52 123 48 129 52 C134 55 136 62 132 69 C129 76 123 84 118 84 C114 84 112 81 108 81 C104 81 102 84 98 84 C93 84 87 75 85 67 C83 58 89 51 98 52 Z" fill="#ffffff"/><text x="176" y="79" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="700" font-size="44" letter-spacing="-1">tv+</text></svg>'
    },
    {
      id: "zee5",
      name: "ZEE5",
      appId: "3201805016311",
      bg: "linear-gradient(145deg, rgba(26, 14, 48, 0.82) 0%, rgba(109, 40, 217, 0.64) 100%)",
      glow: "rgba(192, 132, 252, 0.5)",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" width="280" height="120" viewBox="0 0 280 120"><circle cx="140" cy="60" r="42" fill="none" stroke="#c084fc" stroke-width="4.5"/><text x="140" y="72" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="900" font-size="34" letter-spacing="1">ZEE5</text></svg>'
    },
    {
      id: "gallery",
      name: "Gallery",
      appId: "com.samsung.tv.gallery",
      bg: "linear-gradient(145deg, rgba(219, 39, 119, 0.7) 0%, rgba(147, 51, 234, 0.68) 100%)",
      glow: "rgba(244, 114, 182, 0.5)",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" width="280" height="120" viewBox="0 0 280 120"><circle cx="72" cy="44" r="10" fill="#fb923c"/><circle cx="88" cy="54" r="10" fill="#facc15"/><circle cx="82" cy="72" r="10" fill="#f472b6"/><circle cx="62" cy="72" r="10" fill="#fde047"/><circle cx="56" cy="54" r="10" fill="#fb7185"/><circle cx="72" cy="60" r="7" fill="#ffffff"/><text x="176" y="70" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="800" font-size="32">Gallery</text></svg>'
    },
    {
      id: "browser",
      name: "Internet",
      appId: "org.tizen.browser",
      bg: "linear-gradient(145deg, rgba(79, 70, 229, 0.7) 0%, rgba(14, 165, 233, 0.66) 100%)",
      glow: "rgba(56, 189, 248, 0.5)",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" width="280" height="120" viewBox="0 0 280 120"><circle cx="74" cy="60" r="24" fill="#ffffff" opacity="0.92"/><ellipse cx="74" cy="60" rx="38" ry="12" transform="rotate(-24 74 60)" fill="none" stroke="#38bdf8" stroke-width="5"/><text x="178" y="70" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="800" font-size="30">Internet</text></svg>'
    }
  ];

  // Clean SVG monogram generator for any extra installed TV apps
  function makeAutoSvg(name) {
    var clean = String(name || "App").trim();
    var words = clean.split(/\s+/);
    var initials = words.length > 1
      ? (words[0].charAt(0) + words[1].charAt(0)).toUpperCase()
      : clean.slice(0, 2).toUpperCase();
    var label = clean.length > 13 ? clean.slice(0, 12) + "…" : clean;
    var safeInit = initials.replace(/[<>&"]/g, "");
    var safeLabel = label.replace(/[<>&"]/g, "");
    return '<svg xmlns="http://www.w3.org/2000/svg" width="280" height="120" viewBox="0 0 280 120">' +
      '<circle cx="62" cy="60" r="28" fill="rgba(255,255,255,0.22)" stroke="#ffffff" stroke-width="3"/>' +
      '<text x="62" y="70" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="800" font-size="24">' + safeInit + '</text>' +
      '<text x="174" y="69" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="700" font-size="24">' + safeLabel + '</text></svg>';
  }

  var DEFAULT_SETTINGS = {
    userName: "ABHIBRAR",
    bgIndex: 0,
    rotateSec: 25,
    wpSource: "online",
    clock24: false,
    saverMin: 1 // Default: 1 minute auto Sleep Clock timer
  };

  var state = {
    settings: loadSettings(),
    section: "dock", // "top", "dock", "grid"
    index: 0,
    activeModal: null,
    modalIndex: 0,
    activeBgLayer: "a",
    rotateTimer: null,
    toastTimer: null,
    topActions: []
  };

  var GRID_COLS = 4;
  SECONDARY_APPS.unshift(FAVORITE_APPS.pop());

  // Clean up any stale "fix_*" links left over from old Fix Apps feature
  try {
    ["samsung-tv-plus", "youtube", "jiohotstar", "apple-music", "spotify", "netflix", "tizenbrew", "sonyliv", "prime-video", "apple-tv", "zee5", "gallery", "browser"].forEach(function (k) {
      localStorage.removeItem("fix_" + k);
    });
  } catch (e) {}

  function loadSettings() {
    try {
      var raw = localStorage.getItem("abhibrar_tv_os_v2");
      if (raw) {
        var parsed = JSON.parse(raw);
        return {
          userName: parsed.userName || DEFAULT_SETTINGS.userName,
          bgIndex: typeof parsed.bgIndex === "number" ? parsed.bgIndex % WALLPAPERS.length : 0,
          rotateSec: typeof parsed.rotateSec === "number" ? parsed.rotateSec : 25,
          wpSource: parsed.wpSource || "online",
          clock24: !!parsed.clock24,
          saverMin: typeof parsed.saverMin === "number" ? parsed.saverMin : 1
        };
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
  }

  function saveSettings() {
    try {
      localStorage.setItem("abhibrar_tv_os_v2", JSON.stringify(state.settings));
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

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function formatTimeParts(now) {
    var h = now.getHours();
    var m = now.getMinutes();
    var s = now.getSeconds();
    var ampm = h >= 12 ? "PM" : "AM";
    var hh;
    if (state.settings.clock24) {
      hh = h < 10 ? "0" + h : "" + h;
      ampm = "";
    } else {
      var h12 = h % 12;
      if (h12 === 0) h12 = 12;
      hh = "" + h12;
    }
    var mm = m < 10 ? "0" + m : "" + m;
    var ss = s < 10 ? "0" + s : "" + s;
    return { hh: hh, mm: mm, ss: ss, ampm: ampm, hour24: h };
  }

  function updateClock() {
    var now = new Date();
    var t = formatTimeParts(now);

    var greet = "GOOD EVENING";
    if (t.hour24 >= 5 && t.hour24 < 12) greet = "GOOD MORNING";
    else if (t.hour24 >= 12 && t.hour24 < 17) greet = "GOOD AFTERNOON";

    var days = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
    var months = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];

    document.getElementById("greeting").innerHTML =
      greet + ', <span class="user-highlight">' + escapeHtml(state.settings.userName.toUpperCase()) + "</span>";
    document.getElementById("clock-time").textContent = t.hh + ":" + t.mm;
    document.getElementById("clock-ampm").textContent = t.ampm;
    document.getElementById("clock-date").textContent = days[now.getDay()] + " " + now.getDate() + " " + months[now.getMonth()];
  }

  function updateSystemStatus() {
    var label = "BG " + (state.settings.bgIndex + 1) + "/" + WALLPAPERS.length;
    var el = document.getElementById("sys-status-text");
    if (!el) return;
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

  // Safely checks if user uploaded a custom PNG logo (e.g. logo-youtube.png) without ever blanking the SVG logo
  function tryCustomPng(imgEl, app) {
    var file = "logo-" + app.id + ".png";
    var probe = new Image();
    probe.onload = function () {
      imgEl.src = file;
    };
    probe.src = file;
  }

  function createAppCard(app, section, index) {
    var card = document.createElement("div");
    card.className = "app-card focusable";
    card.setAttribute("data-section", section);
    card.setAttribute("data-index", String(index));
    card.setAttribute("data-app", app.id);
    card.style.background = app.bg;
    if (app.glow) card.style.setProperty("--card-glow", app.glow);

    var wrap = document.createElement("div");
    wrap.className = "app-logo-wrap";

    var img = document.createElement("img");
    img.className = "app-logo-img";
    img.alt = app.name;
    img.draggable = false;
    img.src = svgToDataUri(app.svg);
    wrap.appendChild(img);
    card.appendChild(wrap);

    // Optional: automatically uses logo-<id>.png if present in GitHub repo
    tryCustomPng(img, app);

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
    if (!titleEl || titleEl.textContent === text) return;
    titleEl.classList.add("switching");
    setTimeout(function () {
      titleEl.textContent = text;
      titleEl.classList.remove("switching");
    }, 80);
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
      var act = state.topActions[state.index];
      setHeroTitle(act ? act.label : "ABHIBRAR TV");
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

  // Build ordered list of real App IDs (never lets Samsung TV Plus accidentally launch YouTube)
  function getCandidateIds(app) {
    var out = [];
    function pushId(id) {
      if (!id || out.indexOf(id) !== -1) return;
      if (app.id === "samsung-tv-plus" && /youtube|111299001912/i.test(id)) return;
      out.push(id);
    }
    var matches = allRealIds(app);
    for (var i = 0; i < matches.length; i++) pushId(matches[i]);
    pushId(app.appId);
    if (app.fallbackIds) {
      for (var j = 0; j < app.fallbackIds.length; j++) pushId(app.fallbackIds[j]);
    }
    return out;
  }

  function launchTizenApp(app) {
    if (app.id === "mystore") { openStore(); return; }
    var candidates = getCandidateIds(app);
    if (!candidates.length) {
      showToast(app.name + " not found on this TV");
      return;
    }

    if (tvReady) {
      showToast("Opening " + app.name + "...");
      (function tryNext(idx) {
        if (idx >= candidates.length) {
          showToast(app.name + " could not open on this TV");
          return;
        }
        var cid = candidates[idx];
        ask("/launch?id=" + encodeURIComponent(cid), function () {}, function () {
          tryNext(idx + 1);
        });
      })(0);
      return;
    }

    try {
      if (window.tizen && tizen.application) {
        (function tryTizen(idx) {
          if (idx >= candidates.length) {
            showToast(app.name + " is not installed on this TV");
            return;
          }
          tizen.application.launch(candidates[idx], function () {
            showToast("Launching " + app.name + "...");
          }, function () {
            tryTizen(idx + 1);
          });
        })(0);
        return;
      }
    } catch (e) {}
    showToast("Launching " + app.name + " (ID: " + candidates[0] + ")");
  }

  function activateCurrent() {
    if (state.section === "top") {
      var act = state.topActions[state.index];
      if (act && act.run) act.run();
    } else if (state.section === "dock") {
      if (FAVORITE_APPS[state.index]) launchTizenApp(FAVORITE_APPS[state.index]);
    } else if (state.section === "grid") {
      if (SECONDARY_APPS[state.index]) launchTizenApp(SECONDARY_APPS[state.index]);
    }
  }

  function getSettingsItems() {
    var rotateLabels = { 15: "Every 15s", 25: "Every 25s", 60: "Every 60s", 0: "Off (Locked)" };
    var saverLabels = { 1: "After 1 min", 2: "After 2 min", 5: "After 5 min", 0: "Off" };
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
        label: "Sleep Clock / Photo Frame",
        value: "Start Now (Green Key)",
        action: function () {
          closeModals();
          startPhotoFrame();
        }
      },
      {
        label: "Auto Sleep Timer",
        value: saverLabels[state.settings.saverMin] !== undefined ? saverLabels[state.settings.saverMin] : "After 1 min",
        action: function () {
          var cycle = [1, 2, 5, 0];
          var pos = cycle.indexOf(state.settings.saverMin);
          state.settings.saverMin = cycle[(pos + 1) % cycle.length];
          saveSettings();
          renderSettingsModal();
        }
      },
      {
        label: "Clock Format",
        value: state.settings.clock24 ? "24-Hour" : "12-Hour (AM/PM)",
        action: function () {
          state.settings.clock24 = !state.settings.clock24;
          saveSettings();
          updateClock();
          renderSettingsModal();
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

  function closeModals() {
    state.activeModal = null;
    document.getElementById("settings-modal").classList.add("hidden");
    var imp = document.getElementById("inputs-modal");
    if (imp) imp.classList.add("hidden");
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
        } else if (rows[state.modalIndex]) {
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

    var maxTop = Math.max(0, state.topActions.length - 1);
    if (state.section === "top") {
      if (code === 37) state.index = Math.max(0, state.index - 1);
      else if (code === 39) state.index = Math.min(maxTop, state.index + 1);
      else if (code === 40) {
        state.section = "dock";
        state.index = Math.min(FAVORITE_APPS.length - 1, state.index * 2);
      }
    } else if (state.section === "dock") {
      if (code === 37) state.index = Math.max(0, state.index - 1);
      else if (code === 39) state.index = Math.min(FAVORITE_APPS.length - 1, state.index + 1);
      else if (code === 38) {
        state.section = "top";
        state.index = Math.min(maxTop, Math.floor(state.index / 2));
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

  // Delete "Fix apps" pill from top bar and wire remaining pills cleanly (Wallpaper + Settings)
  function setupTopPills() {
    var container = document.getElementById("top-pills");
    if (!container) return;
    var pills = Array.prototype.slice.call(container.querySelectorAll(".pill-btn"));
    state.topActions = [];

    for (var i = 0; i < pills.length; i++) {
      var pill = pills[i];
      var txt = (pill.textContent || "").toLowerCase();
      if (txt.indexOf("fix") !== -1 || txt.indexOf("input") !== -1) {
        pill.parentNode.removeChild(pill);
        continue;
      }
      var idx = state.topActions.length;
      pill.setAttribute("data-section", "top");
      pill.setAttribute("data-index", String(idx));

      (function (btnIdx, isSettings) {
        var action = isSettings
          ? { label: "Settings", run: openMenu }
          : { label: "Next Wallpaper", run: function () { applyWallpaper(state.settings.bgIndex + 1, true); } };
        state.topActions.push(action);
        pill.addEventListener("click", function () {
          state.section = "top";
          state.index = btnIdx;
          updateFocus();
          activateCurrent();
        });
      })(idx, txt.indexOf("setting") !== -1);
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
    setupTopPills();
    renderApps();
    updateClock();
    setInterval(updateClock, 5000);
    applyWallpaper(state.settings.bgIndex, false);
    resetWallpaperTimer();
    updateFocus();
    document.addEventListener("keydown", handleKeyDown);
  }

  window.addEventListener("DOMContentLoaded", init);

  // ---- TizenBrew bridge ----
  var API = "http://127.0.0.1:8095", tvApps = [], tvReady = false;
  function ask(path, ok, fail) {
    var x = new XMLHttpRequest(); x.open("GET", API + path); x.timeout = 8000;
    x.onload = function () { var j; try { j = JSON.parse(x.responseText); } catch (e) { return fail(); } j.ok ? ok(j) : fail(j); };
    x.onerror = x.ontimeout = fail; x.send();
  }
  function norm(n) { return String(n).toLowerCase().replace(/[^a-z0-9]/g, "").replace(/^webbrowser$/, "internet").replace(/^hotstar$/, "jiohotstar").replace(/^tvplus$/, "samsungtvplus"); }
  var MATCH = {
    samsungtvplus: /^samsung\s*tv\s*plus$|^tv\s*plus$/i,
    youtube: /^youtube$/i,
    jiohotstar: /hotstar/i,
    spotify: /^spotify/i,
    applemusic: /^apple\s*music/i,
    netflix: /^netflix$/i,
    primevideo: /prime\s*video/i,
    appletv: /^apple\s*tv/i,
    sonyliv: /sony\s*liv/i,
    zee5: /zee\s*5/i,
    tizenbrew: /tizenbrew/i,
    gallery: /^gallery$/i,
    internet: /^(internet|web\s*browser|browser)$/i
  };
  var JUNK = /service|widget|popup|agent|daemon|component|provider|engine|sample|setup|guide|viewer|alert|helper|launcher|receiver|^app$|^com\.|^org\./i;

  function isJunkApp(a) {
    return JUNK.test(a.name || "") || /service|widget|daemon|provider|popup/i.test(a.id || "");
  }

  function allRealIds(app) {
    var re = MATCH[norm(app.name)];
    var hit = tvApps.filter(function (a) {
      if (isJunkApp(a)) return false;
      if (app.id === "samsung-tv-plus") {
        if (/youtube|111299001912/i.test(a.name + " " + a.id)) return false;
        return re.test(a.name.trim()) || /tv[-_.]?plus|3201907018807|3201710015037/i.test(a.id);
      }
      if (re) return re.test(a.name.trim());
      return norm(a.name) === norm(app.name);
    });
    hit.sort(function (x, y) { return x.name.length - y.name.length; });
    return hit.map(function (a) { return a.id; });
  }

  function realId(app) {
    var ids = allRealIds(app);
    return ids[0];
  }

  var USER = /^(apple tv|youtube kids|jiocinema|jiotv.*|tizenbrew|tizentube|gallery|jellyfin|apps)$/i;
  var shown = {}; try { shown = JSON.parse(localStorage.getItem("shown_v2")) || {}; } catch (x) {}
  var AUTO_COLORS = [
    "linear-gradient(145deg, rgba(79, 70, 229, 0.72), rgba(219, 39, 119, 0.68))",
    "linear-gradient(145deg, rgba(14, 165, 233, 0.72), rgba(99, 102, 241, 0.68))",
    "linear-gradient(145deg, rgba(16, 185, 129, 0.72), rgba(14, 116, 144, 0.68))",
    "linear-gradient(145deg, rgba(245, 158, 11, 0.72), rgba(234, 88, 12, 0.68))"
  ];

  function addMine() {
    var seen = {}, ids = {};
    for (var i = SECONDARY_APPS.length - 1; i >= 0; i--) {
      if (!realId(SECONDARY_APPS[i])) SECONDARY_APPS.splice(i, 1);
    }
    FAVORITE_APPS.concat(SECONDARY_APPS).forEach(function (a) {
      seen[norm(a.name)] = 1;
      var id = realId(a);
      if (id) ids[id] = 1;
    });
    var colorIdx = 0;
    tvApps.slice().sort(function (a, b) { return a.name.localeCompare(b.name); }).forEach(function (a) {
      if (isJunkApp(a)) return;
      var key = norm(a.name);
      var installed = /^[A-Za-z0-9]{10}\./.test(a.id) || /^\d{8,}$/.test(a.id);
      if (shown[key] === false || ids[a.id] || seen[key] || !(shown[key] === true || USER.test(a.name) || installed)) return;
      seen[key] = 1;
      var name = a.name.replace(/[<>&"]/g, "");
      SECONDARY_APPS.push({
        id: "tv_" + a.id,
        name: name,
        appId: a.id,
        bg: AUTO_COLORS[colorIdx++ % AUTO_COLORS.length],
        svg: makeAutoSvg(name)
      });
    });
    SECONDARY_APPS.push({
      id: "mystore",
      name: "My Store",
      bg: "linear-gradient(145deg, rgba(245, 158, 11, 0.74), rgba(239, 68, 68, 0.7))",
      glow: "rgba(251, 146, 60, 0.5)",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" width="280" height="120" viewBox="0 0 280 120"><rect x="44" y="44" width="46" height="42" rx="8" fill="none" stroke="#ffffff" stroke-width="5"/><path d="M55 44 C55 30 79 30 79 44" fill="none" stroke="#ffffff" stroke-width="5"/><text x="176" y="72" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="800" font-size="32">My Store</text></svg>'
    });
    [FAVORITE_APPS, SECONDARY_APPS].forEach(function (list) {
      for (var n = list.length - 1; n >= 0; n--) {
        if (shown[norm(list[n].name)] === false) list.splice(n, 1);
      }
    });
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
    ask("/apps", function (j) { tvApps = j.apps || []; tvReady = true; addMine(); },
      function () { setTimeout(function () { connect(n + 1); }, n < 20 ? 1000 : 5000); });
  }
  connect(0);
  document.addEventListener("keydown", function (e) {
    var open = document.querySelector(".modal-backdrop:not(.hidden)");
    if (e.keyCode === 10009 && !open && !picker) { e.preventDefault(); e.stopImmediatePropagation(); state.section = "dock"; state.index = 0; updateFocus(); }
  }, true);

  // ---- Clean Menu Picker ----
  var picker = null;
  function drawPicker() {
    var p = picker, from = Math.max(0, p.i - 4);
    p.el.innerHTML = "<h2></h2>"; p.el.firstChild.textContent = p.title || "Select";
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
    picker.el.parentNode.removeChild(picker.el); picker = null;
  }, true);

  function box(cls, parent) { var d = document.createElement("div"); d.className = cls; parent.appendChild(d); return d; }
  function web(url, ok, fail) {
    var x = new XMLHttpRequest(); x.open("GET", url); x.timeout = 8000;
    x.onload = function () { try { ok(JSON.parse(x.responseText)); } catch (e) { if (fail) fail(); } };
    x.onerror = x.ontimeout = function () { if (fail) fail(); };
    x.send();
  }

  // ---- Weather and thought for the day ----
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

  // ---- Auto 1-Minute Sleep Clock / Photo Frame with Live Seconds ----
  var stage = document.getElementById("tv-stage"), saver = box("saver", stage), idle = Date.now();
  var manualSleep = false;

  function renderSaverClock() {
    var now = new Date();
    var t = formatTimeParts(now);
    var ampmHtml = t.ampm ? '<em class="saver-ampm">' + t.ampm + '</em>' : "";
    saver.innerHTML =
      '<div class="saver-time">' + t.hh + ':' + t.mm + '<span class="saver-sec">:' + t.ss + '</span>' + ampmHtml + '</div>' +
      '<div class="saver-meta"></div>';
    saver.lastChild.textContent = document.getElementById("clock-date").textContent + (weatherText ? "  \u00b7  " + weatherText : "");
  }

  function startPhotoFrame() {
    manualSleep = true;
    document.body.classList.add("saving");
    renderSaverClock();
  }

  setInterval(function () {
    var limitMs = (state.settings.saverMin || 0) * 60000;
    var autoOn = limitMs > 0 && (Date.now() - idle >= limitMs);
    var on = manualSleep || autoOn;
    document.body.classList.toggle("saving", on);
    if (on) renderSaverClock();
  }, 1000);

  window.addEventListener("keydown", function (e) {
    if ((e.keyCode === 404 || e.keyCode === 90) && !state.activeModal && !picker && !document.body.classList.contains("saving")) {
      e.preventDefault();
      startPhotoFrame();
      return;
    }
    var asleep = document.body.classList.contains("saving");
    idle = Date.now();
    manualSleep = false;
    document.body.classList.remove("saving");
    if (asleep) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);

  // ---- Bottom Remote Hint Bar ----
  var hintBar = box("remote-hints", stage);
  hintBar.innerHTML = '<span><b>OK</b> Open</span><span><b>Blue / W</b> Wallpaper</span><span><b>Green / Z</b> Sleep Clock</span><span><b>Back</b> Home</span>';

  // ---- Welcome ----
  var hi = box("welcome", stage); hi.innerHTML = '<i></i><i></i><i></i><small>ABHIBRAR TV OS</small><b>Welcome</b><span>Powered by Abhibrar</span><u></u>';
  setTimeout(function () { if (hi.parentNode) hi.parentNode.removeChild(hi); }, 4200);

  // ---- Deduplicated Add or Block Apps (each app name appears only ONCE) ----
  function list(title, items, run, at) {
    var el = document.createElement("div"); el.className = "picker"; document.getElementById("tv-stage").appendChild(el);
    picker = { el: el, i: at || 0, title: title, list: items, run: run }; drawPicker();
  }
  function openMenu() {
    list("Settings", [
      { name: "Add or block apps", go: function () { manage(0); } },
      { name: "Display & timer settings", go: openSettingsModal },
      { name: "Start Sleep Clock now", go: startPhotoFrame },
      { name: "Close", go: function () {} }
    ], function (x) { x.go(); });
  }
  function manage(at) {
    var activeNames = {};
    FAVORITE_APPS.concat(SECONDARY_APPS).forEach(function (a) { activeNames[norm(a.name)] = 1; });

    // Deduplicate tvApps by normalized app name so Spotify/etc. never appear 3-4 times
    var uniqueMap = {};
    tvApps.forEach(function (a) {
      if (isJunkApp(a)) return;
      var key = norm(a.name);
      if (!key) return;
      if (!uniqueMap[key]) {
        uniqueMap[key] = a.name.trim();
      }
    });

    var keys = Object.keys(uniqueMap).sort(function (a, b) {
      return uniqueMap[a].localeCompare(uniqueMap[b]);
    });

    var items = keys.map(function (key) {
      var on = shown[key] === undefined ? !!activeNames[key] : shown[key];
      return { name: (on ? "\u2713  " : "\u2715  ") + uniqueMap[key], key: key, on: on };
    });

    items.unshift({ name: "Save and close" });
    list("OK to add or block", items, function (x) {
      if (!x.key) { location.reload(); return; }
      shown[x.key] = !x.on;
      try { localStorage.setItem("shown_v2", JSON.stringify(shown)); } catch (e) {}
      manage(items.indexOf(x));
    }, at);
  }

  // Back must never leave the home screen
  try { history.pushState(1, ""); window.addEventListener("popstate", function () { history.pushState(1, ""); }); } catch (x) {}
})();

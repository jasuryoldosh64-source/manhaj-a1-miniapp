let episodes = [];
let currentEpIdx = 0;
let activeCueIdx = 0;
let showSub = true;
let showUz = true;

const vid = document.getElementById("vid");

const fmtTime = sec => {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};

async function init() {
  try {
    const res = await fetch("./podcasts.json", { cache: "no-store" });
    if (!res.ok) throw new Error("podcasts.json topilmadi");
    const data = await res.json();
    if (!Array.isArray(data) || !data.length) throw new Error("Ro‘yxat bo‘sh");
    episodes = data;
    document.getElementById("epCounter").textContent = `${episodes.length} ta podkast tayyor`;
    renderEpisodeCards();
    selectEpisode(0, false);
  } catch (err) {
    document.getElementById("epCounter").textContent = `Xato: ${err.message}`;
  }
}

function renderEpisodeCards() {
  const list = document.getElementById("epList");
  list.innerHTML = episodes.map((ep, idx) => `
    <button type="button" class="ep-card ${idx === currentEpIdx ? "active" : ""}" onclick="selectEpisode(${idx}, true)">
      <div class="ep-card-top">
        <span>#${idx + 1} • ${ep.tag || "Podkast"}</span>
        <span>${ep.duration || ""}</span>
      </div>
      <div class="ep-card-title">${ep.title || ""}</div>
    </button>
  `).join("");
}

function selectEpisode(idx, autoplay) {
  const ep = episodes[idx];
  if (!ep) return;
  currentEpIdx = idx;
  activeCueIdx = 0;
  renderEpisodeCards();

  document.getElementById("epTitle").textContent = ep.title || "";
  document.getElementById("epArTitle").textContent = ep.arTitle || "";

  if (ep.videoSrc && vid.src !== ep.videoSrc) {
    vid.src = ep.videoSrc;
    vid.load();
  }

  renderDialog(ep.cues || []);
  renderVocab(ep.vocabulary || []);
  setCue(0, false);

  if (autoplay) vid.play().catch(() => {});
}

function setCue(idx, seekVideo = true) {
  const cues = episodes[currentEpIdx]?.cues || [];
  if (!cues.length) return;
  const safeIdx = Math.max(0, Math.min(cues.length - 1, idx));
  activeCueIdx = safeIdx;
  const c = cues[safeIdx];

  document.getElementById("liveSpeaker").textContent = c.n || c.s || "";
  document.getElementById("liveTime").textContent = fmtTime(c.t || 0);
  document.getElementById("liveAr").textContent = c.ar || "";
  document.getElementById("liveUz").textContent = c.uz || "";

  document.querySelectorAll(".cue-item").forEach((el, i) => {
    el.classList.toggle("active", i === safeIdx);
  });

  if (seekVideo && typeof c.t === "number") {
    vid.currentTime = c.t;
    vid.play().catch(() => {});
  }
}

function renderDialog(cues) {
  const wrap = document.getElementById("dialogList");
  wrap.innerHTML = cues.map((c, i) => `
    <div class="cue-item ${i === activeCueIdx ? "active" : ""}" onclick="setCue(${i}, true)">
      <div class="live-meta">
        <span>${c.n || c.s || ""}</span>
        <span>${fmtTime(c.t || 0)}</span>
      </div>
      <div class="ar-line ${showSub ? "" : "hidden"}">${c.ar || ""}</div>
      <div class="uz-line ${showUz ? "" : "hidden"}">${c.uz || ""}</div>
    </div>
  `).join("");
}

function renderVocab(vocab) {
  const wrap = document.getElementById("vocabList");
  wrap.innerHTML = vocab.map(v => `
    <div class="vocab-card">
      <div class="vocab-ar">${v.ar || ""}</div>
      <div class="vocab-uz ${showUz ? "" : "hidden"}">${v.uz || ""}</div>
    </div>
  `).join("");
}

function togglePlay() {
  if (vid.paused) vid.play().catch(() => {});
  else vid.pause();
}

function prevCue() { setCue(activeCueIdx - 1, true); }
function nextCue() { setCue(activeCueIdx + 1, true); }
function changeSpeed(val) { vid.playbackRate = parseFloat(val) || 1; }

function toggleSub() {
  showSub = !showSub;
  document.getElementById("btnSub").textContent = `💬 Subtitr: ${showSub ? "ON" : "OFF"}`;
  document.getElementById("liveAr").classList.toggle("hidden", !showSub);
  renderDialog(episodes[currentEpIdx]?.cues || []);
}

function toggleUz() {
  showUz = !showUz;
  document.getElementById("btnUz").textContent = `🇺🇿 Tarjima: ${showUz ? "ON" : "OFF"}`;
  document.getElementById("liveUz").classList.toggle("hidden", !showUz);
  renderDialog(episodes[currentEpIdx]?.cues || []);
  renderVocab(episodes[currentEpIdx]?.vocabulary || []);
}

function toggleTheme() {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "night" ? "sepia" : "night";
  html.setAttribute("data-theme", next);
}

function switchTab(tab) {
  const isDialog = tab === "dialog";
  document.getElementById("tabDialog").classList.toggle("active", isDialog);
  document.getElementById("tabVocab").classList.toggle("active", !isDialog);
  document.getElementById("dialogList").style.display = isDialog ? "grid" : "none";
  document.getElementById("vocabList").style.display = isDialog ? "none" : "grid";
}

vid.addEventListener("play", () => {
  document.getElementById("btnPlay").textContent = "⏸ Pauza";
});

vid.addEventListener("pause", () => {
  document.getElementById("btnPlay").textContent = "▶ Davom etish";
});

vid.addEventListener("timeupdate", () => {
  const cues = episodes[currentEpIdx]?.cues || [];
  if (!cues.length) return;
  const t = vid.currentTime;
  let found = 0;
  for (let i = cues.length - 1; i >= 0; i--) {
    if (t >= (cues[i].t || 0)) {
      found = i;
      break;
    }
  }
  if (found !== activeCueIdx) setCue(found, false);
});

init();

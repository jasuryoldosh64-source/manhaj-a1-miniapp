const BOOK_WISDOMS = [
  { ar: "آفَةُ الْعِلْمِ النِّسْيَانُ.", tr: "“Ilmning ofati unutuvchanlikdir.”" },
  { ar: "الْعِلْمُ صَيْدٌ وَضَبْطُهُ قَيْدٌ.", tr: "“Ilm bir ovdir, uni tutib saqlash esa yozib qo‘yish bilandir.”" },
  { ar: "الْعَاقِلُ مَنْ عَقَلَ لِسَانَهُ.", tr: "“Aqlli odam — tilini tiya olgan kishidir.”" },
  { ar: "أَدَبُ الْمَرْءِ خَيْرٌ مِنْ ذَهَبِهِ.", tr: "“Kishining odobi oltinidan yaxshiroqdir.”" }
];
const WISDOM_IDX_KEY = "manhaj_top_wisdom_idx_v3";
let currentWisdomIdx = 0;

function syncWisdomVisibility() {
  const banner = document.getElementById("topWisdomBanner");
  const isBooksScreen = document.getElementById("screenBooks")?.classList.contains("active");
  if (banner) banner.style.display = isBooksScreen ? "block" : "none";
}
function pickNextWisdomIndex() {
  const prev = parseInt(localStorage.getItem(WISDOM_IDX_KEY) || "-1", 10);
  let next = Math.floor(Math.random() * BOOK_WISDOMS.length);
  if (BOOK_WISDOMS.length > 1 && next === prev) next = (prev + 1) % BOOK_WISDOMS.length;
  localStorage.setItem(WISDOM_IDX_KEY, String(next));
  return next;
}
function renderTopWisdom() {
  const w = BOOK_WISDOMS[currentWisdomIdx] || BOOK_WISDOMS[0];
  const arEl = document.getElementById("topWisdomAr");
  const uzEl = document.getElementById("topWisdomUz");
  const badgeEl = document.getElementById("wisdomBadgeLabel");
  if (badgeEl) badgeEl.textContent = `✦ ${tStr("KUNDALIK HIKMAT")} #${currentWisdomIdx + 1}/${BOOK_WISDOMS.length}`;
  if (arEl) arEl.textContent = w.ar;
  if (uzEl) uzEl.textContent = tStr(w.tr);
}
function cycleTopWisdom(animated = true) {
  currentWisdomIdx = pickNextWisdomIndex();
  const grid = document.getElementById("wisdomContentGrid");
  if (!animated || !grid) { renderTopWisdom(); return; }
  grid.classList.add("is-fading");
  setTimeout(() => { renderTopWisdom(); grid.classList.remove("is-fading"); }, 170);
}

function renderBooks() {
  const wrap = document.getElementById("booksList");
  if (!wrap) return;
  wrap.innerHTML = `
    <div class="book-showcase-card locked-book">
      <div class="book-banner geo-pattern">
        <span class="book-badge-tag">🔒 ${tStr("Yopiq bo‘lim")}</span>
        <h2 class="book-banner-title">🔒 ••••••••••••••••</h2>
        <div class="book-banner-ar">الْقِسْمُ مُقْفَلٌ حَالِيًّا</div>
      </div>
      <div class="book-body">
        <div class="book-tags">
          <span class="mini-tag">🔒 ${tStr("Kitob nomi yashirilgan")}</span>
          <span class="mini-tag">${tStr("Faqat admin ruxsati bilan")}</span>
        </div>
        <p class="section-sub">${tStr("Manhaj bo‘limi hozircha qulflangan. Pastdagi «Videolar» bo‘limidagi podkast darsidan foydalanishingiz mumkin.")}</p>
        <button type="button" class="book-open-btn" disabled>🔒 ${tStr("Manhaj bo‘limi qulflangan")}</button>
      </div>
    </div>
  `;
}

let PODCAST_EPISODES = [];
let currentEpisodeIdx = 0;
let cues = [];
let vocabulary = [];

function selectVideoTab(tab) {
  const podBtn = document.getElementById("catPodcastBtn");
  const carBtn = document.getElementById("catCartoonBtn");
  const podSec = document.getElementById("podcastPostSection");
  const carSec = document.getElementById("cartoonEmptySection");
  if (tab === "cartoon") {
    podBtn?.classList.remove("active");
    carBtn?.classList.add("active");
    if (podSec) podSec.style.display = "none";
    if (carSec) carSec.style.display = "block";
    pausePodcastMedia();
  } else {
    carBtn?.classList.remove("active");
    podBtn?.classList.add("active");
    if (podSec) podSec.style.display = "block";
    if (carSec) carSec.style.display = "none";
  }
}

function toggleMySavedWordsDrawer() {
  const el = document.getElementById("vdSavedWordsDrawer");
  if (!el) return;
  el.style.display = el.style.display === "none" ? "block" : "none";
  const wrap = document.getElementById("vdSavedWordsList");
  if (wrap) {
    wrap.innerHTML = vocabulary.map(v => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px dashed var(--border);gap:8px;">
        <span style="font-size:12.5px;font-weight:700;">${tStr(v.uz)}</span>
        <span class="ar-text" style="font-size:18px;font-weight:700;color:var(--accent);cursor:pointer;" onclick="speakWord('${v.ar.replace(/'/g, "\\'")}')">🔊 ${v.ar}</span>
      </div>
    `).join("");
  }
}

const vid = document.getElementById("vid");
const aud = document.getElementById("aud");
const list = document.getElementById("list");
const vocabGrid = document.getElementById("vocabGrid");
const liveBox = document.getElementById("liveBox");
const liveAr = document.getElementById("liveAr");
const liveUz = document.getElementById("liveUz");
const loopBanner = document.getElementById("loopBanner");
const loopInfo = document.getElementById("loopInfo");
const btnPlayPause = document.getElementById("btnPlayPause");

let activeIdx = 0;
let lastWordIdx = -1;
let loopIdx = -1;
let remainingLoops = 0;
let showSub = true;
let showTrans = true;
let showHarakat = true;

const stripHarakat = str => str.replace(/[\u064B-\u065F\u0670]/g, "");
const formatAr = str => showHarakat ? str : stripHarakat(str);
const fmt = s => `${Math.floor(s / 60).toString().padStart(2, "0")}:${Math.floor(s % 60).toString().padStart(2, "0")}`;

function getCueEnd(i) {
  const ep = PODCAST_EPISODES[currentEpisodeIdx] || {};
  return i < cues.length - 1 ? cues[i + 1].t : (vid.duration || ep.durationSec || 1116);
}
function pausePodcastMedia() {
  if (vid && !vid.paused) vid.pause();
  if (aud && !aud.paused) aud.pause();
}

function renderContinueEpisodesList() {
  const wrap = document.getElementById("podcastEpisodesList");
  if (!wrap) return;
  wrap.innerHTML = PODCAST_EPISODES.map((ep, idx) => {
    const selected = idx === currentEpisodeIdx;
    return `
      <button type="button" class="episode-row-card ${selected ? "is-selected" : ""}" onclick="selectPodcastEpisode(${idx}, true)">
        <div class="ep-thumb-box">
          <span class="ep-thumb-badge-top">PODKAST #${idx + 1}</span>
          <span class="ep-thumb-dur">${ep.duration || "00:00"}</span>
          <div class="ep-thumb-art">
            <div class="ep-thumb-ar">${ep.arTitle || ""}</div>
            <div class="ep-thumb-sub">${tStr("Arab podkasti")}</div>
          </div>
        </div>
        <div class="ep-meta-col">
          <div class="ep-row-title">${tStr(ep.title)}</div>
          <div class="ep-row-tag">
            <span>${tStr(ep.tag || "Faqat arabcha")}</span>
            ${selected ? `<span class="ep-active-pill">▶ ${tStr("Tanlangan")}</span>` : ""}
          </div>
        </div>
      </button>
    `;
  }).join("");
}

window.selectPodcastEpisode = (idx, autoPlay = false) => {
  const ep = PODCAST_EPISODES[idx];
  if (!ep) return;
  pausePodcastMedia();
  stopLoop();
  currentEpisodeIdx = idx;
  cues = ep.cues || [];
  vocabulary = ep.vocabulary || [];
  activeIdx = 0;
  lastWordIdx = -1;

  document.getElementById("podBadgeChip").textContent = tStr(ep.badge || "🎙️ Podkast");
  document.getElementById("podActiveTitle").textContent = tStr(ep.title || "");
  document.getElementById("podActiveArTitle").textContent = ep.arTitle || "";
  document.getElementById("vdMyWordsCount").textContent = String(vocabulary.length);
  document.getElementById("tabDialog").textContent = `📜 ${tStr("To‘liq dialog")} (${cues.length} ${tStr("qism")})`;
  document.getElementById("tabVocab").textContent = `📚 ${tStr("Asosiy lug‘at")} (${vocabulary.length} ${tStr("ta")})`;

  vid.src = ep.videoSrc || "";
  aud.src = ep.audioSrc || "";
  vid.load();
  aud.load();

  if (cues[0]) {
    const spk = document.getElementById("liveSpk");
    spk.textContent = tStr(cues[0].n);
    spk.className = `spk-pill ${cues[0].s}`;
    document.getElementById("liveTime").textContent = fmt(cues[0].t);
    liveUz.textContent = tStr(cues[0].uz);
  }

  renderContinueEpisodesList();
  renderLiveWords(0);
  renderDialogList();
  renderVocabList();

  if (autoPlay) {
    recordCompletedTaskForToday("Podkast tinglash", ep.title);
    vid.play().catch(() => {});
  }
};

function renderLiveWords(idx) {
  if (!liveAr || !cues[idx]) return;
  const c = cues[idx];
  const words = formatAr(c.ar).split(/\s+/);
  const startT = c.t;
  const endT = getCueEnd(idx);
  const dur = Math.max(0.5, endT - startT);
  const weights = words.map(w => Math.max(2, stripHarakat(w).length));
  const totalW = weights.reduce((a, b) => a + b, 0);
  let acc = 0;
  liveAr.innerHTML = words.map((w, wi) => {
    const wTime = startT + (acc / totalW) * dur;
    acc += weights[wi];
    return `<span class="w-tok" id="wt-${wi}" onclick="seekToWord(${wTime.toFixed(2)})">${w}</span>`;
  }).join(" ");
}

window.seekToWord = time => {
  vid.currentTime = time;
  aud.currentTime = time;
  vid.play().catch(() => {});
};

function renderDialogList() {
  if (!list) return;
  list.innerHTML = cues.map((c, i) => `
    <div class="pod-cue-card ${c.s} ${i === activeIdx ? "active" : ""}" id="c-${i}" onclick="go(${i})">
      <div class="pod-card-top">
        <span class="spk-pill ${c.s}">${tStr(c.n)}</span>
        <span>${fmt(c.t)}</span>
      </div>
      <div class="pod-ar ${showSub ? "" : "hidden-text"}">${formatAr(c.ar)}</div>
      <div class="pod-uz ${showTrans ? "" : "hidden-text"}">${tStr(c.uz)}</div>
      <div class="pod-repeat-bar" onclick="event.stopPropagation()">
        <span style="font-size:11px;color:var(--muted);">🎧 ${tStr("Gapni takror eshitish")}:</span>
        <div class="pod-rep-btns">
          <button type="button" class="rep-btn" onclick="playOnce(${i})">▶ 1×</button>
          <button type="button" class="rep-btn ${loopIdx === i && remainingLoops === 3 ? "looping" : ""}" id="rep3-${i}" onclick="startLoop(${i}, 3)">🔁 3×</button>
          <button type="button" class="rep-btn ${loopIdx === i && remainingLoops === 0 ? "looping" : ""}" id="repInf-${i}" onclick="startLoop(${i}, 0)">🔁 ∞</button>
        </div>
      </div>
    </div>
  `).join("");
}

function renderVocabList() {
  if (!vocabGrid) return;
  vocabGrid.innerHTML = vocabulary.map(v => `
    <div class="pod-vocab-card" onclick="speakWord('${v.ar.replace(/'/g, "\\'")}')">
      <div class="pod-vocab-ar">🔊 ${formatAr(v.ar)}</div>
      <div class="pod-vocab-uz ${showTrans ? "" : "hidden-text"}">${tStr(v.uz)}</div>
    </div>
  `).join("");
}

window.toggleSub = () => {
  showSub = !showSub;
  const btn = document.getElementById("btnSub");
  btn.textContent = showSub ? "💬 Subtitr: ON" : "💬 Subtitr: OFF";
  btn.className = `pod-ctrl-btn ${showSub ? "toggle-on" : "toggle-off"}`;
  liveAr.classList.toggle("hidden-text", !showSub);
  liveBox.classList.toggle("hidden-box", !showSub && !showTrans);
  renderDialogList();
};
window.toggleTrans = () => {
  showTrans = !showTrans;
  const btn = document.getElementById("btnTrans");
  btn.textContent = showTrans ? "🇺🇿 Tarjima: ON" : "🇺🇿 Tarjima: OFF";
  btn.className = `pod-ctrl-btn ${showTrans ? "toggle-on" : "toggle-off"}`;
  liveUz.classList.toggle("hidden-text", !showTrans);
  liveBox.classList.toggle("hidden-box", !showSub && !showTrans);
  renderDialogList();
  renderVocabList();
};
window.toggleHarakat = () => {
  showHarakat = !showHarakat;
  const btn = document.getElementById("btnHarakat");
  btn.textContent = showHarakat ? "عَـ Harakat: ON" : "عـ Harakat: OFF";
  btn.className = `pod-ctrl-btn ${showHarakat ? "toggle-on" : "toggle-off"}`;
  lastWordIdx = -1;
  renderLiveWords(activeIdx);
  renderDialogList();
  renderVocabList();
};
window.togglePlay = () => {
  if (vid.paused) {
    const ep = PODCAST_EPISODES[currentEpisodeIdx] || {};
    recordCompletedTaskForToday("Podkast tinglash", ep.title);
    vid.play().catch(() => {});
  } else vid.pause();
};
window.skipTime = sec => {
  const ep = PODCAST_EPISODES[currentEpisodeIdx] || {};
  const nt = Math.max(0, Math.min(vid.duration || ep.durationSec || 1116, vid.currentTime + sec));
  vid.currentTime = nt;
  aud.currentTime = nt;
};
window.prevCue = () => go(Math.max(0, activeIdx - 1));
window.nextCue = () => go(Math.min(cues.length - 1, activeIdx + 1));
window.repeatCurrentCue = () => playOnce(Math.max(0, activeIdx));
window.speakWord = text => {
  if ("speechSynthesis" in window) {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ar-SA";
    speechSynthesis.speak(u);
  }
};
function updateLoopUI() {
  document.querySelectorAll(".rep-btn").forEach(b => b.classList.remove("looping"));
  if (loopIdx === -1) loopBanner.classList.remove("show");
  else {
    loopBanner.classList.add("show");
    if (remainingLoops === 0) {
      document.getElementById(`repInf-${loopIdx}`)?.classList.add("looping");
      loopInfo.textContent = `🔁 ${loopIdx + 1}-gap cheksiz takrorlanmoqda (${fmt(cues[loopIdx].t)})`;
    } else {
      document.getElementById(`rep3-${loopIdx}`)?.classList.add("looping");
      loopInfo.textContent = `🔁 ${loopIdx + 1}-gap takrorlanmoqda (yana ${remainingLoops} marta)`;
    }
  }
}
window.stopLoop = () => { loopIdx = -1; remainingLoops = 0; updateLoopUI(); };
window.go = i => { stopLoop(); vid.currentTime = cues[i].t; aud.currentTime = cues[i].t; vid.play().catch(() => {}); };
window.playOnce = i => { loopIdx = i; remainingLoops = 1; updateLoopUI(); vid.currentTime = cues[i].t; aud.currentTime = cues[i].t; vid.play().catch(() => {}); };
window.startLoop = (i, count) => {
  if (loopIdx === i && remainingLoops === count) { stopLoop(); return; }
  loopIdx = i; remainingLoops = count; updateLoopUI(); vid.currentTime = cues[i].t; aud.currentTime = cues[i].t; vid.play().catch(() => {});
};

vid.addEventListener("play", () => { btnPlayPause.textContent = "⏸ Pauza"; aud.currentTime = vid.currentTime; aud.play().catch(() => {}); });
vid.addEventListener("pause", () => { btnPlayPause.textContent = "▶ Davom etish"; aud.pause(); });
vid.addEventListener("seeked", () => { aud.currentTime = vid.currentTime; });
document.getElementById("speed").addEventListener("change", e => { const r = parseFloat(e.target.value); vid.playbackRate = r; aud.playbackRate = r; });

vid.addEventListener("timeupdate", () => {
  if (!cues.length) return;
  const t = vid.currentTime;
  if (Math.abs(aud.currentTime - t) > 0.35 && !vid.paused) aud.currentTime = t;

  if (loopIdx !== -1 && !vid.paused) {
    const startT = cues[loopIdx].t;
    const endT = getCueEnd(loopIdx);
    if (t >= endT - 0.12) {
      if (remainingLoops === 0) { vid.currentTime = startT; aud.currentTime = startT; return; }
      if (remainingLoops > 1) { remainingLoops--; updateLoopUI(); vid.currentTime = startT; aud.currentTime = startT; return; }
      vid.pause(); vid.currentTime = startT; aud.currentTime = startT; stopLoop(); return;
    }
  }

  let idx = 0;
  for (let i = cues.length - 1; i >= 0; i--) { if (t >= cues[i].t) { idx = i; break; } }
  if (idx !== activeIdx) {
    activeIdx = idx; lastWordIdx = -1;
    document.querySelectorAll(".pod-cue-card").forEach(el => el.classList.remove("active"));
    const el = document.getElementById(`c-${idx}`);
    if (el) { el.classList.add("active"); el.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
    const spk = document.getElementById("liveSpk");
    spk.textContent = tStr(cues[idx].n); spk.className = `spk-pill ${cues[idx].s}`;
    document.getElementById("liveTime").textContent = fmt(cues[idx].t);
    liveUz.textContent = tStr(cues[idx].uz);
    renderLiveWords(idx);
  }

  const c = cues[activeIdx];
  const startT = c.t, endT = getCueEnd(activeIdx), dur = Math.max(0.5, endT - startT);
  const words = stripHarakat(c.ar).split(/\s+/);
  const weights = words.map(w => Math.max(2, w.length));
  const totalW = weights.reduce((a, b) => a + b, 0);
  const targetWeight = Math.max(0, Math.min(1, (t - startT) / dur)) * totalW;
  let acc = 0, wIdx = 0;
  for (let i = 0; i < weights.length; i++) { acc += weights[i]; if (targetWeight <= acc) { wIdx = i; break; } }
  if (wIdx !== lastWordIdx) {
    lastWordIdx = wIdx;
    document.querySelectorAll(".w-tok").forEach(el => el.classList.remove("spoken"));
    document.getElementById(`wt-${wIdx}`)?.classList.add("spoken");
  }
});

document.getElementById("tabDialog").onclick = () => {
  document.getElementById("tabDialog").classList.add("primary");
  document.getElementById("tabVocab").classList.remove("primary");
  list.classList.remove("hidden"); vocabGrid.classList.remove("visible");
};
document.getElementById("tabVocab").onclick = () => {
  document.getElementById("tabVocab").classList.add("primary");
  document.getElementById("tabDialog").classList.remove("primary");
  list.classList.add("hidden"); vocabGrid.classList.add("visible");
};

const HABIT_REPORT_KEY = "manhaj_habit_task_report_v2";
const UZ_MONTHS = ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"];
const REPORT_HABITS = [
  { title: "Podkast tinglash", category: "Audio va tinglash", icon: "🎙️", stickerBg: "#E0F2FE" },
  { title: "Multfilm ko‘rish", category: "Ko‘rish va tushunish", icon: "🎬", stickerBg: "#E8F5E9" },
  { title: "Asosiy lug‘at yodlash", category: "So‘z boyligi", icon: "📖", stickerBg: "#FFF3E0" },
  { title: "Kundalik hikmat mutolaasi", category: "Hikmatlar", icon: "✦", stickerBg: "#F3E5F5" }
];
function getRealNowParts() {
  const d = new Date();
  return {
    year: d.getFullYear(), month: d.getMonth(), day: d.getDate(),
    dateKey: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
    timeStr: d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  };
}
function readHabitReportData() {
  try { const p = JSON.parse(localStorage.getItem(HABIT_REPORT_KEY) || "{}"); if (p && p.days && p.habitCounts) return p; } catch (e) {}
  return { days: {}, habitCounts: {} };
}
function writeHabitReportData(d) { localStorage.setItem(HABIT_REPORT_KEY, JSON.stringify(d)); }
function recordCompletedTaskForToday(taskTitle, detailText = "") {
  const store = readHabitReportData(), now = getRealNowParts(), key = now.dateKey;
  if (!store.days[key]) store.days[key] = { tasks: [], logs: [] };
  if (!store.days[key].tasks.includes(taskTitle)) store.days[key].tasks.push(taskTitle);
  store.habitCounts[taskTitle] = (store.habitCounts[taskTitle] || 0) + 1;
  store.days[key].logs.unshift({ title: taskTitle, detail: detailText || key, time: now.timeStr });
  writeHabitReportData(store); renderHabitReport();
}
const initNow = getRealNowParts();
let hrViewYear = initNow.year, hrViewMonth = initNow.month, hrSelectedDateKey = initNow.dateKey;
function jumpToRealToday() { const n = getRealNowParts(); hrViewYear = n.year; hrViewMonth = n.month; hrSelectedDateKey = n.dateKey; renderHabitReport(); }
function stepReportYear(d) { hrViewYear += d; hrSelectedDateKey = `${hrViewYear}-${String(hrViewMonth + 1).padStart(2, "0")}-01`; renderHabitReport(); }
function stepReportMonth(d) {
  let m = hrViewMonth + d, y = hrViewYear;
  if (m < 0) { m = 11; y--; } else if (m > 11) { m = 0; y++; }
  hrViewMonth = m; hrViewYear = y; hrSelectedDateKey = `${hrViewYear}-${String(hrViewMonth + 1).padStart(2, "0")}-01`; renderHabitReport();
}
function selectReportDate(k) { hrSelectedDateKey = k; renderHabitReport(); }
function toggleManualTaskOnSelectedDate(title) {
  const store = readHabitReportData(), key = hrSelectedDateKey;
  if (!store.days[key]) store.days[key] = { tasks: [], logs: [] };
  const idx = store.days[key].tasks.indexOf(title);
  if (idx >= 0) { store.days[key].tasks.splice(idx, 1); store.habitCounts[title] = Math.max(0, (store.habitCounts[title] || 1) - 1); }
  else { store.days[key].tasks.push(title); store.habitCounts[title] = (store.habitCounts[title] || 0) + 1; }
  writeHabitReportData(store); renderHabitReport();
}
function renderHabitReport() {
  const kpiEl = document.getElementById("hrKpiRow"), matrixGrid = document.getElementById("hrYearMatrixGrid"), calGrid = document.getElementById("hrMonthCalGrid"), detailPanel = document.getElementById("hrSelectedDayPanel"), livePill = document.getElementById("hrLiveTodayPill");
  if (!kpiEl || !matrixGrid || !calGrid || !detailPanel) return;
  const now = getRealNowParts();
  if (livePill) livePill.textContent = `${tStr("Bugun")}: ${now.day}-${tStr(UZ_MONTHS[now.month])} ${now.year} (${now.timeStr})`;
  const store = readHabitReportData(), daysObj = store.days || {}, habitCounts = store.habitCounts || {};
  let yearActiveDays = 0, yearTaskCompletions = 0, monthTaskCompletions = 0;
  const py = `${hrViewYear}-`, pm = `${hrViewYear}-${String(hrViewMonth + 1).padStart(2, "0")}-`;
  Object.entries(daysObj).forEach(([dKey, info]) => {
    const cnt = info?.tasks?.length || 0;
    if (dKey.startsWith(py) && cnt > 0) { yearActiveDays++; yearTaskCompletions += cnt; }
    if (dKey.startsWith(pm) && cnt > 0) monthTaskCompletions += cnt;
  });
  kpiEl.innerHTML = `
    <div class="hr-kpi-box"><div class="hr-kpi-num">${yearTaskCompletions}</div><div class="hr-kpi-lbl">${hrViewYear} ${tStr("yilda")}</div></div>
    <div class="hr-kpi-box"><div class="hr-kpi-num">${monthTaskCompletions}</div><div class="hr-kpi-lbl">${tStr(UZ_MONTHS[hrViewMonth])} ${tStr("oyida")}</div></div>
    <div class="hr-kpi-box"><div class="hr-kpi-num">${yearActiveDays} ${tStr("kun")}</div><div class="hr-kpi-lbl">${tStr("Faol kunlar")}</div></div>
  `;
  document.getElementById("hrYearLabel").textContent = String(hrViewYear);
  document.getElementById("hrMonthLabel").textContent = tStr(UZ_MONTHS[hrViewMonth]);
  document.getElementById("hrYearMatrixTitle").textContent = `${hrViewYear} ${tStr("yil faollik matritsasi")}`;
  document.getElementById("hrYearTotalBadge").textContent = `${yearActiveDays} ${tStr("faol kun")}`;
  matrixGrid.innerHTML = "";
  const startY = new Date(hrViewYear, 0, 1), endY = new Date(hrViewYear, 11, 31), startDow = (startY.getDay() + 6) % 7;
  for (let p = 0; p < startDow; p++) { const s = document.createElement("span"); s.style.width = s.style.height = "11px"; matrixGrid.appendChild(s); }
  for (let cur = new Date(startY); cur <= endY; cur.setDate(cur.getDate() + 1)) {
    const k = `${cur.getFullYear()}-${String(cur.getMonth() + 1).padStart(2, "0")}-${String(cur.getDate()).padStart(2, "0")}`;
    const c = daysObj[k]?.tasks?.length || 0, cell = document.createElement("button");
    cell.type = "button";
    cell.className = `hr-dot-cell ${c === 1 ? "lv1" : c === 2 ? "lv2" : c >= 3 ? "lv3" : ""} ${k === hrSelectedDateKey ? "is-selected" : ""}`;
    cell.onclick = () => selectReportDate(k);
    matrixGrid.appendChild(cell);
  }
  document.getElementById("hrMonthCalTitle").textContent = `${tStr(UZ_MONTHS[hrViewMonth])} ${hrViewYear} ${tStr("taqvimi")}`;
  document.getElementById("hrMonthCountBadge").textContent = `${monthTaskCompletions} ${tStr("vazifa")}`;
  calGrid.innerHTML = "";
  const firstM = new Date(hrViewYear, hrViewMonth, 1), dim = new Date(hrViewYear, hrViewMonth + 1, 0).getDate(), lead = (firstM.getDay() + 6) % 7;
  for (let e = 0; e < lead; e++) { const em = document.createElement("div"); em.className = "hr-cal-empty"; calGrid.appendChild(em); }
  for (let d = 1; d <= dim; d++) {
    const k = `${hrViewYear}-${String(hrViewMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`, has = Boolean(daysObj[k]?.tasks?.length);
    const btn = document.createElement("button"); btn.type = "button";
    btn.className = `hr-cal-day ${has ? "has-task" : ""} ${k === now.dateKey ? "is-today" : ""} ${k === hrSelectedDateKey ? "is-selected" : ""}`;
    btn.innerHTML = `<span>${d}</span>${has ? `<span class="hr-cal-dot"></span>` : ""}`;
    btn.onclick = () => selectReportDate(k);
    calGrid.appendChild(btn);
  }
  const maxC = Math.max(1, ...REPORT_HABITS.map(e => habitCounts[e.title] || 0));
  document.getElementById("hrHabitsList").innerHTML = REPORT_HABITS.map(ex => {
    const cnt = habitCounts[ex.title] || 0, pct = Math.min(100, Math.round((cnt / maxC) * 100));
    return `<div class="hr-habit-row"><div style="display:flex;align-items:center;gap:8px;"><span style="background:${ex.stickerBg};padding:4px 7px;border-radius:8px;font-size:15px;">${ex.icon}</span><div><div style="font-size:13px;font-weight:800;">${tStr(ex.title)}</div><div style="font-size:11px;color:var(--muted);">${tStr(ex.category)}</div></div></div><div style="text-align:right;"><div style="font-size:12px;font-weight:800;color:var(--accent);">${cnt} ${tStr("marta")}</div><div class="hr-habit-meter-wrap"><div class="hr-habit-meter-fill" style="width:${cnt > 0 ? Math.max(12, pct) : 0}%;"></div></div></div></div>`;
  }).join("");
  const selTasks = (daysObj[hrSelectedDateKey] || {}).tasks || [];
  detailPanel.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;"><b>📅 ${hrSelectedDateKey}</b><span class="pill ${selTasks.length ? "ok" : "warn"}" style="margin:0;">${selTasks.length} ${tStr("vazifa")}</span></div><div class="hr-task-chips">${REPORT_HABITS.map(ex => `<button type="button" class="tool-chip ${selTasks.includes(ex.title) ? "active" : ""}" onclick="toggleManualTaskOnSelectedDate('${ex.title.replace(/'/g, "\\'")}')">${selTasks.includes(ex.title) ? "✓" : "+"} ${ex.icon} ${tStr(ex.title)}</button>`).join("")}</div>`;
}

const ADMIN_EMAIL = "arabtili.ilmi@gmail.com", FIREBASE_DB_URL = "https://arab-tili-platformasi-default-rtdb.firebaseio.com", APP_ID = "arab_tili_platformasi_v1";
const USERS_STORE = "manhaj_users_v4", SESSION_STORE = "manhaj_session_v4", THEME_STORE = "manhaj_theme_v4", FONT_STORE = "manhaj_font_v4", SCRIPT_STORE = "manhaj_script_v4", ACCENT_STORE = "manhaj_accent_v4", ERRORS_STORE = "manhaj_errors_v4";
const THEMES = [
  { id: "sepia", name: "Sariq mutola (Kitob sahifasi)", desc: "Ko‘zni charchatmaydigan issiq kitobiy fon", bg: "#F6EED8", acc: "#14533B" },
  { id: "paper", name: "Yumshoq yalpiz", desc: "Tiniq o‘qish va mashqlar uchun", bg: "#EDF3F2", acc: "#0D6E7D" },
  { id: "white", name: "Toza oq", desc: "Klassik yorug‘ rejim", bg: "#F6F7FB", acc: "#2A45A8" },
  { id: "night", name: "Tungi (Deep Teal)", desc: "Qorong‘uda o‘qish uchun qulay", bg: "#0A1A1F", acc: "#3FC3CF" },
  { id: "graphite", name: "Grafit qora", desc: "Zamonaviy to‘q kulrang", bg: "#15171C", acc: "#8DA6FF" },
  { id: "contrast", name: "Yuqori kontrast", desc: "Maksimal tiniqlik", bg: "#FFFFFF", acc: "#005A66" }
];
let navStack = [{ screen: "screenBooks", title: "KITOBLAR", sub: "Arab tili platformasi", tab: "navBooks" }], currentScript = "latin", pendingAuthEmail = "";

const toTurkish = s => !s ? s : s.replace(/O‘|O'|O`/g, "Ö").replace(/o‘|o'|o`/g, "ö").replace(/G‘|G'|G`/g, "Ğ").replace(/g‘|g'|g`/g, "ğ").replace(/Sh/g, "Ş").replace(/SH/g, "Ş").replace(/sh/g, "ş").replace(/Ch/g, "Ç").replace(/CH/g, "Ç").replace(/ch/g, "ç").replace(/Ng/g, "Ñ").replace(/NG/g, "Ñ").replace(/ng/g, "ñ").replace(/’|'/g, "");
const toCyrillic = s => {
  if (!s) return s;
  let r = s.replace(/O‘|O'|O`/g, "Ў").replace(/o‘|o'|o`/g, "ў").replace(/G‘|G'|G`/g, "Ғ").replace(/g‘|g'|g`/g, "ғ").replace(/Sh/g, "Ш").replace(/SH/g, "Ш").replace(/sh/g, "ш").replace(/Ch/g, "Ч").replace(/CH/g, "Ч").replace(/ch/g, "ч").replace(/Yo/g, "Ё").replace(/YO/g, "Ё").replace(/yo/g, "ё").replace(/Yu/g, "Ю").replace(/YU/g, "Ю").replace(/yu/g, "ю").replace(/Ya/g, "Я").replace(/YA/g, "Я").replace(/ya/g, "я").replace(/Ye/g, "Е").replace(/YE/g, "Е").replace(/ye/g, "е").replace(/’|'/g, "ъ");
  const m = { A:"А",B:"Б",D:"Д",E:"Э",F:"Ф",G:"Г",H:"Ҳ",I:"И",J:"Ж",K:"К",L:"Л",M:"М",N:"Н",O:"О",P:"П",Q:"Қ",R:"Р",S:"С",T:"Т",U:"У",V:"В",X:"Х",Y:"Й",Z:"З",a:"а",b:"б",d:"д",e:"е",f:"ф",g:"г",h:"ҳ",i:"и",j:"ж",k:"к",l:"л",m:"м",n:"н",o:"о",p:"п",q:"қ",r:"р",s:"с",t:"т",u:"у",v:"в",x:"х",y:"й",z:"з" };
  return r.replace(/[A-Za-z]/g, ch => m[ch] || ch);
};
const AR_LABELS = { booksTitle:"الْكُتُبُ", navBooks:"الْكُتُبُ", navErrors:"أَخْطَائِي", navReports:"التَّقَارِيرُ", navVideos:"الْفِيدْيُو", navSettings:"الْإِعْدَادَاتُ", navAuth:"الدُّخُولُ", errPill:"تَحْلِيلُ الْأَخْطَاءِ", errTitle:"أَخْطَائِي", errSub:"تَظْهَرُ هُنَا الْأَسْئِلَةُ الَّتِي أَخْطَأْتَ فِيهَا.", repPill:"التَّقَارِيرُ وَالْعَادَاتُ", repTitle:"التَّقَارِيرُ", repSub:"إِحْصَائِيَّاتُ التَّقَدُّمِ وَالْعَادَاتِ الْيَوْمِيَّةِ.", vidTitle:"دُرُوسُ الْفِيدْيُو", setPill:"الْإِعْدَادَاتُ", setTitle:"الْأَبْجَدِيَّةُ وَالْخُطُوطُ وَالْأَلْوَانُ", scriptLbl:"نَوْعُ الْأَبْجَدِيَّةِ:", fontLbl:"خَطَّانِ عَرَبِيَّانِ:", colorTitle:"🎨 لَوْنُ التَّمْيِيزِ", colorSub:"اخْتَرِ اللَّوْنَ الْمُنَاسِبَ", themeLbl:"الْخَلْفِيَّةُ وَالْمُطَالَعَةُ الصَّفْرَاءُ:" };
const tStr = x => currentScript === "turkish" ? toTurkish(x) : currentScript === "cyrillic" ? toCyrillic(x) : x;

function setScript(mode) {
  currentScript = mode; localStorage.setItem(SCRIPT_STORE, mode);
  document.documentElement.setAttribute("data-script", mode); document.body.classList.toggle("ar-ui", mode === "arabic");
  ["latin", "turkish", "cyrillic", "arabic"].forEach(m => document.getElementById("sc-" + m)?.classList.toggle("active", m === mode));
  document.querySelectorAll("[data-t]").forEach(el => {
    const k = el.getAttribute("data-t"); if (!el.dataset.orig) el.dataset.orig = el.textContent;
    el.textContent = mode === "arabic" && AR_LABELS[k] ? AR_LABELS[k] : tStr(el.dataset.orig);
  });
  const cl = document.getElementById("continueLabel"); if (cl) cl.textContent = tStr("DAVOM ETISH");
  renderTopWisdom(); renderBooks(); renderErrorsScreen(); renderHabitReport(); renderContinueEpisodesList(); renderDialogList(); renderVocabList(); renderThemes(); updateTopbar();
}

const readSavedErrors = () => { try { return JSON.parse(localStorage.getItem(ERRORS_STORE) || "[]"); } catch (e) { return []; } };
function clearSavedErrors() { localStorage.setItem(ERRORS_STORE, "[]"); updateErrorNavBadge(); renderErrorsScreen(); }
function updateErrorNavBadge() { const c = readSavedErrors().length, b = document.getElementById("errNavBadge"); if (b) { b.textContent = c; b.classList.toggle("show", c > 0); } }
function renderErrorsScreen() {
  const w = document.getElementById("errorsListWrap"); if (!w) return;
  const l = readSavedErrors();
  w.innerHTML = l.length ? l.map(e => `<div class="err-item-card"><div style="font-size:11.5px;font-weight:800;color:var(--accent);">📍 ${tStr(e.mashqTitle || "Podkast")}</div><div style="font-size:14.5px;font-weight:700;margin:4px 0;">${tStr(e.question || "")}</div></div>`).join("") : `<div class="card"><div class="vahda-sub">${tStr("Hozircha saqlangan xatolar yo‘q.")}</div></div>`;
}

const readLocalUsers = () => { try { return JSON.parse(localStorage.getItem(USERS_STORE) || "[]"); } catch (e) { return []; } };
const writeLocalUsers = l => localStorage.setItem(USERS_STORE, JSON.stringify(l));
const readSession = () => { try { return JSON.parse(localStorage.getItem(SESSION_STORE) || "null"); } catch (e) { return null; } };
function writeSession(o) { if (o) localStorage.setItem(SESSION_STORE, JSON.stringify(o)); else localStorage.removeItem(SESSION_STORE); updateNavAuthLabel(); updateSessionBanner(); }
async function fbRequest(p, m = "GET", b = null) { const r = await fetch(`${FIREBASE_DB_URL}/${APP_ID}/${p}.json`, { method: m, headers: { "Content-Type": "application/json" }, body: b ? JSON.stringify(b) : null }); if (!r.ok) throw new Error(r.status); return r.json(); }
const emailToKey = e => e.toLowerCase().replace(/[^a-z0-9]/g, "_");
const normalizePhone = r => { let d = String(r || "").replace(/\D/g, ""); if (d.startsWith("998") && d.length === 12) d = d.slice(3); return d; };
function switchAuthMode(m) {
  document.getElementById("tabRegBtn").classList.toggle("active", m === "register");
  document.getElementById("tabLoginBtn").classList.toggle("active", m === "login");
  document.getElementById("boxRegister").style.display = m === "register" ? "block" : "none";
  document.getElementById("boxLogin").style.display = m === "login" ? "block" : "none";
  document.getElementById("authCardTitle").textContent = tStr(m === "register" ? "Ro‘yxatdan o‘tish" : "Kirish");
}
function showRegMsg(t, h) { const el = document.getElementById("regMessage"); el.className = "msg-box " + t; el.innerHTML = h; }
function showLoginMsg(t, h) { const el = document.getElementById("loginMessage"); el.className = "msg-box " + t; el.innerHTML = h; }
async function submitEmailRequest() {
  const name = document.getElementById("regNameInput").value.trim(), email = document.getElementById("regEmailInput").value.trim().toLowerCase();
  if (!name || !email.includes("@")) { showRegMsg("err", tStr("Ism va to‘g‘ri email kiriting.")); return; }
  if (email === ADMIN_EMAIL) { writeSession({ name: "Admin", email: ADMIN_EMAIL, role: "admin" }); document.getElementById("adminPanelInline").style.display = "block"; syncAllSources(); return; }
  const k = emailToKey(email); let users = readLocalUsers(), ex = users.find(u => u.email === email);
  if (!ex) { ex = { name, email, phone: "", password: "", status: "pending", createdAt: new Date().toLocaleString() }; users.unshift(ex); } else ex.name = name;
  writeLocalUsers(users); pendingAuthEmail = email;
  try { const rem = await fbRequest(`users/${k}`); if (rem?.status === "approved") { ex.status = "approved"; writeLocalUsers(users); } else await fbRequest(`users/${k}`, "PUT", ex); } catch (e) {}
  if (ex.status === "approved") { document.getElementById("phonePassSetupArea").style.display = "block"; showRegMsg("ok", tStr("Ruxsat berilgan! Telefon va parol kiriting.")); }
  else showRegMsg("warn", `⏳ <b>${email}</b> ${tStr("uchun so‘rov yuborildi.")}`);
}
async function savePhoneAndEnter() {
  const email = pendingAuthEmail || document.getElementById("regEmailInput").value.trim().toLowerCase(), phone = normalizePhone(document.getElementById("setupPhoneInput").value), pass = document.getElementById("setupPassInput").value.trim();
  if (phone.length < 7 || pass.length < 6) { showRegMsg("err", tStr("Ma’lumotlarni to‘liq kiriting.")); return; }
  const users = readLocalUsers(), u = users.find(x => x.email === email); if (!u) return;
  u.phone = phone; u.password = pass; writeLocalUsers(users);
  try { await fbRequest(`users/${emailToKey(email)}`, "PATCH", { phone, password: pass }); } catch (e) {}
  writeSession({ name: u.name, email: u.email, phone: u.phone, role: "student" });
  setTimeout(() => openMainTab("screenVideos"), 400);
}
async function loginAccount() {
  const idRaw = document.getElementById("loginIdInput").value.trim(), pass = document.getElementById("loginPassInput").value.trim(), lower = idRaw.toLowerCase();
  if (!idRaw || !pass) { showLoginMsg("err", tStr("Login va parolni kiriting.")); return; }
  if (lower === ADMIN_EMAIL && pass === "14533B") { writeSession({ name: "Admin", email: ADMIN_EMAIL, role: "admin" }); document.getElementById("adminPanelInline").style.display = "block"; syncAllSources(); return; }
  const normP = normalizePhone(idRaw); let users = readLocalUsers();
  try { const all = await fbRequest("users"); if (all) { users = Object.values(all); writeLocalUsers(users); } } catch (e) {}
  const f = users.find(u => u.email === lower || (normP && normalizePhone(u.phone) === normP));
  if (!f) { showLoginMsg("err", tStr("Foydalanuvchi topilmadi.")); return; }
  if (f.status !== "approved") { showLoginMsg("warn", tStr("Ruxsat kutilmoqda.")); return; }
  if (f.password !== pass) { showLoginMsg("err", tStr("Parol noto‘g‘ri.")); return; }
  writeSession({ name: f.name, email: f.email, phone: f.phone, role: "student" });
  setTimeout(() => openMainTab("screenVideos"), 400);
}
function logoutAll() { writeSession(null); document.getElementById("adminPanelInline").style.display = "none"; }
function updateNavAuthLabel() { const s = readSession(), b = document.getElementById("navAuth"); if (b) b.querySelector("span:last-child").textContent = s ? (s.role === "admin" ? "Admin" : (s.name.split(" ")[0] || tStr("Profil"))) : (currentScript === "arabic" ? AR_LABELS.navAuth : tStr("Kirish")); }
function updateSessionBanner() {
  const s = readSession(), box = document.getElementById("sessionInfoBox"); if (!box) return;
  if (!s) { box.style.display = "none"; return; }
  box.style.display = "block";
  box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><span>✅ <b>${s.name}</b> (${s.email})</span><button class="btn danger" style="padding:4px 9px;font-size:11.5px;" onclick="logoutAll()">${tStr("Chiqish")}</button></div>`;
  if (s.role === "admin") document.getElementById("adminPanelInline").style.display = "block";
}
async function syncAllSources() {
  const pill = document.getElementById("cloudStatusPill");
  try { const d = await fbRequest("users"), l = d ? Object.values(d) : []; writeLocalUsers(l); if (pill) { pill.className = "pill ok"; pill.textContent = `Firebase ulangan (${l.length})`; } renderAdminRequests(l); }
  catch (e) { if (pill) { pill.className = "pill warn"; pill.textContent = tStr("Lokal rejim"); } renderAdminRequests(readLocalUsers()); }
}
function renderAdminRequests(list) {
  const w = document.getElementById("adminRequestsList"), c = document.getElementById("pendingCount"); if (!w) return;
  if (c) c.textContent = list.filter(u => u.status === "pending").length;
  w.innerHTML = list.length ? list.map(u => `<div class="user-row"><div><b>${u.name || "Foydalanuvchi"}</b> <span class="pill ${u.status === "approved" ? "ok" : "warn"}">${u.status === "approved" ? "Ruxsat berilgan" : "Kutilmoqda"}</span><div style="font-size:12px;color:var(--muted);">${u.email}</div></div><div class="btn-row">${u.status !== "approved" ? `<button class="btn" onclick="approveUser('${u.email}')">✓ Ruxsat</button>` : ""}<button class="btn danger" onclick="deleteUserReq('${u.email}')">✕</button></div></div>`).join("") : `<div class="vahda-sub">${tStr("So‘rovlar yo‘q.")}</div>`;
}
async function approveUser(email) { const users = readLocalUsers(), u = users.find(x => x.email === email); if (u) { u.status = "approved"; writeLocalUsers(users); } try { await fbRequest(`users/${emailToKey(email)}`, "PATCH", { status: "approved" }); } catch (e) {} syncAllSources(); }
async function deleteUserReq(email) { writeLocalUsers(readLocalUsers().filter(x => x.email !== email)); try { await fbRequest(`users/${emailToKey(email)}`, "DELETE"); } catch (e) {} syncAllSources(); }

function applyTheme(id, save = false) { document.documentElement.setAttribute("data-theme", id); if (save) localStorage.setItem(THEME_STORE, id); renderThemes(); }
function applyFont(id, save = false) { document.documentElement.setAttribute("data-font", id); if (save) localStorage.setItem(FONT_STORE, id); ["amiri", "naskh"].forEach(f => document.getElementById("fn-" + f)?.classList.toggle("active", f === id)); }
function setAccentColor(hex) { if (!hex) return; document.documentElement.style.setProperty("--accent", hex); document.documentElement.style.setProperty("--book-grad", `linear-gradient(135deg, ${hex} 0%, ${hex}DD 60%, #111827 100%)`); localStorage.setItem(ACCENT_STORE, hex); const p = document.getElementById("customColorPicker"); if (p) p.value = hex; }
function renderThemes() {
  const w = document.getElementById("themeOptionsList"); if (!w) return;
  const cur = document.documentElement.getAttribute("data-theme") || "sepia";
  w.innerHTML = THEMES.map(th => `<div class="theme-card ${cur === th.id ? "active" : ""}" onclick="applyTheme('${th.id}', true)"><div><b>${tStr(th.name)}</b><div style="font-size:11.5px;color:var(--muted);">${tStr(th.desc)}</div></div><div style="display:flex;gap:4px;"><span style="width:18px;height:18px;border-radius:50%;background:${th.bg};border:1px solid #888;"></span><span style="width:18px;height:18px;border-radius:50%;background:${th.acc};"></span></div></div>`).join("");
}

function setActiveNav(id) { document.querySelectorAll(".bnav-btn").forEach(b => b.classList.remove("active")); document.getElementById(id)?.classList.add("active"); }
function showScreen(id) { document.querySelectorAll(".screen").forEach(s => s.classList.remove("active")); document.getElementById(id)?.classList.add("active"); syncWisdomVisibility(); }
function updateTopbar() {
  const top = navStack[navStack.length - 1];
  document.getElementById("topTitle").textContent = currentScript === "arabic" && top.screen === "screenBooks" ? AR_LABELS.booksTitle : tStr(top.title);
  document.getElementById("topSub").textContent = tStr(top.sub);
  document.getElementById("backBtn").style.display = navStack.length > 1 ? "inline-block" : "none";
  setActiveNav(top.tab);
}
function goBack() { pausePodcastMedia(); if (navStack.length <= 1) return; navStack.pop(); const p = navStack[navStack.length - 1]; showScreen(p.screen); updateTopbar(); }
function openMainTab(screenId) {
  if (screenId !== "screenVideos") pausePodcastMedia();
  const map = {
    screenBooks: { title: "KITOBLAR", sub: "Manhaj bo‘limi (qulflangan)", tab: "navBooks" },
    screenErrors: { title: "XATOLARIM", sub: "Xatolar tahlili", tab: "navErrors" },
    screenReports: { title: "HISOBOTLAR", sub: "Sana, oy, yil & odatlar", tab: "navReports" },
    screenVideos: { title: "VIDEO DARSLAR", sub: "Podkast • Multfilm", tab: "navVideos" },
    screenSettings: { title: "SOZLAMALAR", sub: "Alifbo, shrift va rang", tab: "navSettings" },
    screenAuth: { title: "KIRISH", sub: "Profil va ruxsatlar", tab: "navAuth" }
  };
  navStack = [{ screen: screenId, ...(map[screenId] || map.screenBooks) }];
  showScreen(screenId); updateTopbar();
  if (screenId === "screenErrors") renderErrorsScreen();
  if (screenId === "screenReports") renderHabitReport();
  if (screenId === "screenAuth") { updateSessionBanner(); syncAllSources(); }
}

async function loadPodcastsFromJson() {
  try {
    const res = await fetch("./podcasts.json", { cache: "no-store" });
    if (!res.ok) throw new Error("podcasts.json yuklanmadi");
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      PODCAST_EPISODES = data;
      selectPodcastEpisode(0, false);
    }
  } catch (e) {
    console.warn("podcasts.json o‘qilmadi:", e);
  }
}

(function initApp() {
  cycleTopWisdom(false);
  applyTheme(localStorage.getItem(THEME_STORE) || "sepia", false);
  applyFont(localStorage.getItem(FONT_STORE) || "amiri", false);
  const savedAcc = localStorage.getItem(ACCENT_STORE); if (savedAcc) setAccentColor(savedAcc);
  updateErrorNavBadge(); updateNavAuthLabel(); updateSessionBanner();
  setScript(localStorage.getItem(SCRIPT_STORE) || "latin");
  renderBooks(); renderHabitReport(); syncWisdomVisibility();
  loadPodcastsFromJson();
})();

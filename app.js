(function createHomeScreenShortcutIcon() {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext("2d");

      const bgGrad = ctx.createLinearGradient(0, 0, 512, 512);
      bgGrad.addColorStop(0, "#A45B18");
      bgGrad.addColorStop(0.55, "#7E410E");
      bgGrad.addColorStop(1, "#4A2406");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 512, 512);

      ctx.save();
      ctx.strokeStyle = "rgba(255, 240, 196, 0.16)";
      ctx.lineWidth = 3;
      const step = 64;
      for (let i = -512; i < 1024; i += step) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + 512, 512);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(i + 512, 0);
        ctx.lineTo(i, 512);
        ctx.stroke();
      }
      ctx.restore();

      ctx.save();
      ctx.translate(256, 256);
      ctx.rotate(Math.PI / 4);
      ctx.strokeStyle = "rgba(255, 224, 148, 0.45)";
      ctx.lineWidth = 5;
      ctx.strokeRect(-122, -122, 244, 244);

      ctx.strokeStyle = "rgba(255, 224, 148, 0.22)";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(-142, -142, 284, 284);
      ctx.restore();

      ctx.strokeStyle = "rgba(255, 232, 175, 0.45)";
      ctx.lineWidth = 6;
      ctx.strokeRect(20, 20, 472, 472);

      ctx.fillStyle = "#FFF9E6";
      ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 6;
      ctx.font = "700 230px 'Amiri', 'Noto Naskh Arabic', serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("ع", 256, 268);

      ctx.shadowColor = "transparent";
      ctx.strokeStyle = "#F5CB6C";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(186, 405);
      ctx.lineTo(326, 405);
      ctx.stroke();

      const pngDataUrl = canvas.toDataURL("image/png");

      function upsertLink(rel, sizes) {
        let el = document.querySelector(`link[rel="${rel}"]${sizes ? `[sizes="${sizes}"]` : ""}`);
        if (!el) {
          el = document.createElement("link");
          el.rel = rel;
          if (sizes) el.sizes = sizes;
          document.head.appendChild(el);
        }
        el.href = pngDataUrl;
      }

      upsertLink("icon");
      upsertLink("apple-touch-icon", "192x192");
      upsertLink("apple-touch-icon", "512x512");

      const manifestData = {
        name: "Arab tili platformasi",
        short_name: "Arab tili",
        start_url: window.location.href,
        display: "standalone",
        background_color: "#F6EED8",
        theme_color: "#8E4B16",
        icons: [
          { src: pngDataUrl, sizes: "192x192", type: "image/png" },
          { src: pngDataUrl, sizes: "512x512", type: "image/png" }
        ]
      };

      const blob = new Blob([JSON.stringify(manifestData)], { type: "application/json" });
      const manifestUrl = URL.createObjectURL(blob);
      let manifestLink = document.querySelector('link[rel="manifest"]');
      if (!manifestLink) {
        manifestLink = document.createElement("link");
        manifestLink.rel = "manifest";
        document.head.appendChild(manifestLink);
      }
      manifestLink.href = manifestUrl;
    })();
  </script>

  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Noto+Naskh+Arabic:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Onest:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
:root[data-theme="sepia"] {
  --bg: #F6EED8; --surface: #FFFBF0; --surface-2: #EDE1C2; --border: #D7C59A;
  --text: #2A1E0E; --muted: #6E5837; --accent: #14533B; --accent-hover: #0E3E2C;
  --accent-soft: #E5EFE9; --gold: #8A4B08; --gold-soft: #FDE7B8;
  --ok-bg: #DDF4E4; --ok-text: #14532D; --err-bg: #FDE4E2; --err-text: #8A1C1C;
  --geo-bg: #8E4B16; --geo-line: rgba(255, 246, 219, 0.26);
  --book-grad: linear-gradient(135deg, #14533B 0%, #1F6E50 55%, #0D3B2A 100%);
  --shadow: 0 2px 6px rgba(42, 30, 14, .06), 0 10px 24px -14px rgba(20, 83, 59, .28);
}
:root[data-theme="paper"] {
  --bg: #EDF3F2; --surface: #FFFFFF; --surface-2: #E3EDEC; --border: #C9DAD8;
  --text: #0F232B; --muted: #566E76; --accent: #0D6E7D; --accent-hover: #0A5864;
  --accent-soft: #D3ECEE; --gold: #A8620A; --gold-soft: #FAEDCF;
  --ok-bg: #DDF4E4; --ok-text: #14532D; --err-bg: #FDE4E2; --err-text: #8A1C1C;
  --geo-bg: #0D6E7D; --geo-line: rgba(255, 255, 255, 0.24);
  --book-grad: linear-gradient(135deg, #0A5864 0%, #127E8E 55%, #07444E 100%);
  --shadow: 0 2px 6px rgba(15, 35, 43, .06), 0 10px 24px -14px rgba(13, 110, 125, .28);
}
:root[data-theme="white"] {
  --bg: #F6F7FB; --surface: #FFFFFF; --surface-2: #ECEEF6; --border: #D6DAEA;
  --text: #141A33; --muted: #5E6586; --accent: #2A45A8; --accent-hover: #1F3586;
  --accent-soft: #DEE4F8; --gold: #A8620A; --gold-soft: #FAEDCF;
  --ok-bg: #DDF4E4; --ok-text: #14532D; --err-bg: #FDE4E2; --err-text: #8A1C1C;
  --geo-bg: #2A45A8; --geo-line: rgba(255, 255, 255, 0.24);
  --book-grad: linear-gradient(135deg, #1E358A 0%, #3454C8 55%, #172768 100%);
  --shadow: 0 2px 6px rgba(20, 26, 51, .06), 0 10px 24px -14px rgba(42, 69, 168, .28);
}
:root[data-theme="night"] {
  --bg: #0A1A1F; --surface: #112830; --surface-2: #173640; --border: #26505C;
  --text: #E7F4F3; --muted: #8DB0B5; --accent: #3FC3CF; --accent-hover: #2BA8B4;
  --accent-soft: rgba(63, 195, 207, .15); --gold: #EDB44C; --gold-soft: rgba(237, 180, 76, .15);
  --ok-bg: rgba(52, 199, 110, .16); --ok-text: #8FEAB0; --err-bg: rgba(240, 90, 90, .16); --err-text: #FFB0B0;
  --geo-bg: #144958; --geo-line: rgba(231, 244, 243, 0.2);
  --book-grad: linear-gradient(135deg, #113C49 0%, #1D6477 55%, #0B2831 100%);
  --shadow: 0 10px 28px -14px rgba(0, 0, 0, .65);
}
:root[data-theme="graphite"] {
  --bg: #15171C; --surface: #1E2128; --surface-2: #272B34; --border: #393E4A;
  --text: #F0F2F6; --muted: #A2A9B8; --accent: #8DA6FF; --accent-hover: #6F8CF5;
  --accent-soft: rgba(141, 166, 255, .15); --gold: #F2C265; --gold-soft: rgba(242, 194, 101, .15);
  --ok-bg: rgba(52, 199, 110, .16); --ok-text: #8FEAB0; --err-bg: rgba(240, 90, 90, .16); --err-text: #FFB0B0;
  --geo-bg: #2C364E; --geo-line: rgba(240, 242, 246, 0.18);
  --book-grad: linear-gradient(135deg, #242C40 0%, #384666 55%, #191E2D 100%);
  --shadow: 0 10px 28px -14px rgba(0, 0, 0, .7);
}
:root[data-theme="contrast"] {
  --bg: #FFFFFF; --surface: #FFFFFF; --surface-2: #F1F2F4; --border: #111827;
  --text: #000000; --muted: #1F2937; --accent: #005A66; --accent-hover: #00444D;
  --accent-soft: #CDEFF3; --gold: #7A3F00; --gold-soft: #FFEFC9;
  --ok-bg: #D1FAE5; --ok-text: #064E3B; --err-bg: #FEE2E2; --err-text: #7F1D1D;
  --geo-bg: #005A66; --geo-line: rgba(255, 255, 255, 0.25);
  --book-grad: linear-gradient(135deg, #004A54 0%, #006D7C 100%);
  --shadow: none;
}
:root[data-font="amiri"] { --ar-font: "Amiri", "Noto Naskh Arabic", serif; }
:root[data-font="naskh"] { --ar-font: "Noto Naskh Arabic", "Amiri", serif; }
:root {
  --ui-font: "Plus Jakarta Sans", "Onest", system-ui, -apple-system, "Segoe UI", sans-serif;
  --head-font: "Bricolage Grotesque", "Plus Jakarta Sans", "Onest", system-ui, sans-serif;
}

* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
body {
  margin: 0; padding: 0 0 84px; font-family: var(--ui-font); font-size: 15px;
  background: var(--bg); color: var(--text); line-height: 1.5;
}
body.ar-ui { font-family: var(--ar-font), var(--ui-font); }
.ar-text, .ar-big, .q-text, .opt-btn, .ar-input, .arabic-word, .prompt-ar, .token-btn, .pod-ar {
  font-family: var(--ar-font), var(--ui-font);
}

.topbar {
  position: sticky; top: 0; z-index: 25; background: var(--surface);
  border-bottom: 1.5px solid var(--border); padding: 9px 14px;
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
}
.topbar-left { display: flex; align-items: center; gap: 10px; min-width: 0; }
.topbar-right { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
.topbar-stat-chip {
  background: var(--accent-soft); border: 1px solid var(--border); color: var(--accent);
  font-size: 11px; font-weight: 800; padding: 4px 9px; border-radius: 999px; white-space: nowrap;
}
.back-btn {
  display: none; background: var(--surface-2); border: 1px solid var(--border);
  color: var(--text); border-radius: 9px; padding: 6px 10px; font-size: 12.5px;
  font-weight: 700; cursor: pointer;
}
.brand-icon {
  width: 34px; height: 34px; border-radius: 10px; background: var(--accent); color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-family: var(--ar-font), serif; font-weight: 700; font-size: 19px; flex-shrink: 0;
}
.brand-title { font-family: var(--head-font); font-size: 15px; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.brand-sub { font-size: 11px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

/* Hikmatlar bloki */
.top-wisdom-banner {
  background: var(--surface);
  border: 1.5px solid var(--border);
  border-radius: 15px;
  padding: 9px 12px;
  margin-bottom: 10px;
  box-shadow: var(--shadow);
  position: relative;
  overflow: hidden;
}
.top-wisdom-banner::before {
  content: "";
  position: absolute;
  left: 0; top: 0; bottom: 0;
  width: 4px;
  background: var(--accent);
}
.wisdom-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
}
.wisdom-tag-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10.5px;
  font-weight: 800;
  color: var(--gold);
  background: var(--gold-soft);
  padding: 2px 8px;
  border-radius: 999px;
  letter-spacing: .2px;
}
.wisdom-cycle-btn {
  background: var(--surface-2);
  border: 1px solid var(--border);
  color: var(--accent);
  border-radius: 8px;
  padding: 2px 8px;
  font-size: 10.5px;
  font-weight: 800;
  cursor: pointer;
}
.wisdom-content-grid {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  transition: opacity .22s ease, transform .22s ease;
}
.wisdom-content-grid.is-fading { opacity: 0; transform: translateY(-3px); }
.wisdom-ar-line {
  font-family: var(--ar-font), serif;
  font-size: 19px;
  font-weight: 700;
  color: var(--accent);
  direction: rtl;
  line-height: 1.45;
}
.wisdom-tr-line { font-size: 12px; font-weight: 600; color: var(--muted); line-height: 1.35; }

.bottom-nav {
  position: fixed; bottom: 0; left: 0; right: 0; z-index: 30;
  background: var(--surface); border-top: 1.5px solid var(--border);
  display: grid; grid-template-columns: repeat(6, 1fr); padding: 6px 2px; gap: 2px;
  box-shadow: 0 -6px 20px rgba(0, 0, 0, .08);
}
.bnav-btn {
  position: relative; background: transparent; border: none; border-radius: 10px; padding: 6px 2px;
  color: var(--muted); font-size: 9.8px; font-weight: 700; cursor: pointer;
  display: flex; flex-direction: column; align-items: center; gap: 2px; min-width: 0;
}
.bnav-btn span:last-child { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
.bnav-btn.active { background: var(--accent-soft); color: var(--accent); }
.bnav-ico { font-size: 14px; line-height: 1.1; }
.bnav-badge {
  position: absolute; top: 3px; right: 4px;
  background: var(--err-text); color: #fff; border-radius: 999px;
  font-size: 9px; font-weight: 800; padding: 0 4px; line-height: 13px; display: none;
}
.bnav-badge.show { display: inline-block; }

.container { max-width: 960px; margin: 0 auto; padding: 10px 14px; display: block; }
.screen { display: none; }
.screen.active { display: block; }

.section-title { font-family: var(--head-font); font-size: 20px; font-weight: 800; margin: 0; }
.section-sub { font-size: 12.5px; color: var(--muted); margin: 3px 0 0; }
.pill {
  display: inline-block; font-size: 11px; font-weight: 700; padding: 2px 9px;
  border-radius: 999px; background: var(--accent-soft); color: var(--accent); margin-bottom: 4px;
}
.pill.warn { background: var(--gold-soft); color: var(--gold); }
.pill.ok { background: var(--ok-bg); color: var(--ok-text); }
.pill.err { background: var(--err-bg); color: var(--err-text); }

.geo-pattern {
  background: var(--book-grad);
  position: relative;
}
.geo-pattern::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    repeating-linear-gradient(45deg, var(--geo-line) 0, var(--geo-line) 1px, transparent 1px, transparent 20px),
    repeating-linear-gradient(-45deg, var(--geo-line) 0, var(--geo-line) 1px, transparent 1px, transparent 20px);
  pointer-events: none;
}
.geo-pattern > * { position: relative; z-index: 1; }

/* Qulflangan Manhaj kartasi */
.book-showcase-card {
  border: 2px solid var(--border);
  border-radius: 16px;
  overflow: hidden;
  background: var(--surface);
  box-shadow: var(--shadow);
  width: 100%;
  position: relative;
}
.book-showcase-card.locked-book { opacity: 0.92; filter: grayscale(0.28); }
.book-banner { padding: 16px; color: #FFFDF7; }
.book-badge-tag {
  display: inline-block; background: rgba(255, 255, 255, 0.22); color: #FFFDF7;
  font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 999px; margin-bottom: 6px;
  border: 1px solid rgba(255, 255, 255, 0.28);
}
.book-banner-title { font-family: var(--head-font); font-size: 19px; font-weight: 800; margin: 0; }
.book-banner-ar { font-size: 22px; font-weight: 700; margin-top: 4px; direction: rtl; text-align: left; opacity: 0.92; }
.book-body { padding: 13px 14px; }
.book-tags { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 8px; }
.mini-tag {
  font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 8px;
  background: var(--surface-2); border: 1px solid var(--border); color: var(--muted);
}
.book-open-btn {
  display: flex; align-items: center; justify-content: center;
  width: 100%; min-height: 46px; margin-top: 10px;
  background: var(--surface-2); color: var(--muted);
  border: 1.5px solid var(--border); border-radius: 12px;
  padding: 11px 16px; font-size: 14px; font-weight: 800; cursor: not-allowed;
}

/* =========================================================================
   VIDEOLAR BO'LIMI: FAQAT PODKAST & MULTFILM + 1 TA ASOSIY POST (LULI VA YUSUF)
   ========================================================================= */
.vd-header-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
}
.vd-main-title {
  font-family: var(--head-font);
  font-size: 21px;
  font-weight: 800;
  margin: 0;
  color: var(--text);
}
.vd-words-chip {
  background: var(--surface);
  border: 1.5px solid var(--border);
  color: var(--text);
  border-radius: 11px;
  padding: 6px 11px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-shadow: var(--shadow);
}
.vd-words-count {
  background: var(--accent-soft);
  color: var(--accent);
  padding: 1px 6px;
  border-radius: 6px;
  font-weight: 800;
}

/* Tepada faqat Podkast va Multfilm tugmalari */
.vd-cats-two {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.vd-cat-pill {
  padding: 8px 16px;
  border-radius: 11px;
  border: 1.5px solid var(--border);
  background: var(--surface);
  color: var(--text);
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-shadow: var(--shadow);
  transition: all .14s ease;
}
.vd-cat-pill.active {
  background: var(--accent);
  border-color: var(--accent);
  color: #FFFFFF;
}

/* Luli va Yusuf Podkast Pleyer va 72 qismli dialog uslublari */
.pod-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
}
@media (min-width: 860px) {
  .pod-layout {
    grid-template-columns: 1.05fr 1.15fr;
    align-items: start;
  }
}
.pod-player-panel {
  background: var(--surface);
  border: 1.5px solid var(--border);
  border-radius: 16px;
  padding: 12px;
  box-shadow: var(--shadow);
}
.pod-post-head {
  margin-bottom: 10px;
}
.pod-post-title {
  font-family: var(--head-font);
  font-size: 16px;
  font-weight: 800;
  margin: 2px 0 0;
}
.pod-post-title-ar {
  font-family: var(--ar-font), serif;
  font-size: 19px;
  font-weight: 700;
  color: var(--accent);
  direction: rtl;
  text-align: right;
}
.pod-video {
  width: 100%;
  border-radius: 12px;
  background: #000;
  aspect-ratio: 16 / 9;
  display: block;
}
.pod-deck {
  margin-top: 10px;
  background: var(--surface-2);
  border: 1.5px solid var(--border);
  border-radius: 12px;
  padding: 9px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.pod-deck-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.pod-btn-group {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
}
.pod-ctrl-btn {
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 9px;
  padding: 6px 10px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  user-select: none;
}
.pod-ctrl-btn.play-main {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
  padding: 6px 14px;
  font-weight: 800;
}
.pod-ctrl-btn.toggle-on {
  background: var(--accent-soft);
  border-color: var(--accent);
  color: var(--accent);
}
.pod-ctrl-btn.toggle-off {
  opacity: 0.55;
  color: var(--muted);
}
.pod-select {
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 9px;
  padding: 6px 9px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}
.pod-loop-banner {
  display: none;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--gold-soft);
  border: 1px solid var(--gold);
  color: var(--gold);
  font-size: 11.5px;
  font-weight: 700;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
}
.pod-loop-banner.show { display: flex; }

/* Jonli subtitr va so'zma-so'z karaoke */
.pod-live-sub {
  margin-top: 10px;
  padding: 12px 13px;
  border-radius: 13px;
  background: var(--surface-2);
  border: 1.5px solid var(--border);
  min-height: 104px;
}
.pod-live-sub.hidden-box { display: none; }
.pod-sub-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11.5px;
  color: var(--muted);
  margin-bottom: 6px;
}
.spk-pill {
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
}
.spk-pill.luli { background: rgba(219, 39, 119, 0.14); color: #BE185D; }
.spk-pill.yusuf { background: rgba(2, 132, 199, 0.15); color: #0369A1; }
:root[data-theme="night"] .spk-pill.luli,
:root[data-theme="graphite"] .spk-pill.luli { background: rgba(244, 114, 182, 0.18); color: #F472B6; }
:root[data-theme="night"] .spk-pill.yusuf,
:root[data-theme="graphite"] .spk-pill.yusuf { background: rgba(56, 189, 248, 0.18); color: #38BDF8; }

.pod-ar {
  font-family: var(--ar-font), serif;
  font-size: 22px;
  direction: rtl;
  text-align: right;
  line-height: 1.85;
  color: var(--text);
  margin: 4px 0;
  font-weight: 700;
}
.pod-ar.hidden-text, .pod-uz.hidden-text { display: none; }
.w-tok {
  display: inline-block;
  padding: 0 4px;
  margin: 0 1px;
  border-radius: 6px;
  transition: background 0.12s, color 0.12s;
  cursor: pointer;
}
.w-tok.spoken {
  background: #84CC16;
  color: #0F172A;
  font-weight: 800;
  box-shadow: 0 2px 8px rgba(132, 204, 22, 0.4);
}
.pod-uz {
  font-size: 13px;
  color: var(--muted);
  margin-top: 6px;
  padding-top: 6px;
  border-top: 1px dashed var(--border);
  font-weight: 600;
}

.pod-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
}
.pod-tab-btn {
  flex: 1;
  background: var(--surface);
  color: var(--text);
  border: 1.5px solid var(--border);
  border-radius: 10px;
  padding: 8px 12px;
  font-size: 12.5px;
  font-weight: 800;
  cursor: pointer;
}
.pod-tab-btn.primary {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
}

.pod-script-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.pod-script-list.hidden { display: none; }

.pod-cue-card {
  background: var(--surface);
  border: 1.5px solid var(--border);
  border-left: 4px solid transparent;
  border-radius: 13px;
  padding: 11px 13px;
  cursor: pointer;
  box-shadow: var(--shadow);
  transition: 0.15s;
}
.pod-cue-card.luli { border-left-color: #DB2777; }
.pod-cue-card.yusuf { border-left-color: #0284C7; }
.pod-cue-card.active {
  border-color: #84CC16;
  background: var(--accent-soft);
}
.pod-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11.5px;
  font-weight: 800;
  color: var(--gold);
  margin-bottom: 4px;
}
.pod-repeat-bar {
  margin-top: 8px;
  padding-top: 7px;
  border-top: 1px dashed var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px;
}
.pod-rep-btns { display: flex; align-items: center; gap: 5px; }
.rep-btn {
  padding: 4px 8px;
  font-size: 11px;
  font-weight: 700;
  border-radius: 7px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  color: var(--text);
  cursor: pointer;
}
.rep-btn.looping {
  background: #84CC16;
  border-color: #84CC16;
  color: #0F172A;
  font-weight: 800;
}

.pod-vocab-grid {
  display: none;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 9px;
}
.pod-vocab-grid.visible { display: grid; }
.pod-vocab-card {
  background: var(--surface);
  border: 1.5px solid var(--border);
  border-radius: 12px;
  padding: 11px;
  box-shadow: var(--shadow);
}
.pod-vocab-ar {
  font-family: var(--ar-font), serif;
  font-size: 20px;
  font-weight: 700;
  direction: rtl;
  text-align: right;
  color: var(--accent);
  margin-bottom: 4px;
  cursor: pointer;
}
.pod-vocab-uz { font-size: 12.5px; font-weight: 600; color: var(--text); }

/* Hisobotlar, Xatolarim, Sozlamalar va Auth */
.habit-report-section {
  background: var(--surface);
  border: 1.5px solid var(--border);
  border-radius: 18px;
  padding: 14px;
  box-shadow: var(--shadow);
}
.hr-header-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}
.hr-live-date-pill {
  font-size: 11.5px;
  font-weight: 800;
  padding: 5px 10px;
  border-radius: 10px;
  background: var(--accent-soft);
  color: var(--accent);
  border: 1px solid var(--border);
}
.hr-kpi-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-bottom: 12px;
}
.hr-kpi-box {
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 8px 10px;
}
.hr-kpi-num { font-family: var(--head-font); font-size: 17px; font-weight: 800; color: var(--accent); }
.hr-kpi-lbl { font-size: 11px; font-weight: 700; color: var(--muted); margin-top: 2px; }
.hr-nav-bar {
  display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
  background: var(--surface-2); border: 1px solid var(--border); border-radius: 12px; padding: 7px 10px; margin-bottom: 10px;
}
.hr-stepper { display: inline-flex; align-items: center; gap: 6px; }
.hr-step-btn {
  width: 28px; height: 28px; border-radius: 8px; border: 1px solid var(--border);
  background: var(--surface); color: var(--text); font-weight: 800; cursor: pointer; display: grid; place-items: center;
}
.hr-period-label { font-size: 13px; font-weight: 800; color: var(--text); min-width: 96px; text-align: center; }
.hr-subcard {
  background: var(--bg); border: 1px solid var(--border); border-radius: 14px; padding: 11px 12px; margin-bottom: 10px;
}
.hr-subcard-title {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  font-size: 12px; font-weight: 800; color: var(--muted); margin-bottom: 8px;
}
.hr-matrix-wrap { overflow-x: auto; padding-bottom: 4px; }
.hr-matrix-grid {
  display: grid; grid-template-rows: repeat(7, 11px); grid-auto-flow: column; grid-auto-columns: 11px; gap: 3px; width: max-content;
}
.hr-dot-cell {
  width: 11px; height: 11px; border-radius: 3px; background: var(--surface-2); border: 1px solid rgba(0, 0, 0, .06); cursor: pointer; padding: 0;
}
.hr-dot-cell.lv1 { background: rgba(20, 83, 59, .32); }
.hr-dot-cell.lv2 { background: rgba(20, 83, 59, .62); }
.hr-dot-cell.lv3 { background: var(--accent); }
.hr-dot-cell.is-selected { outline: 2px solid var(--gold); outline-offset: 1px; }
.hr-cal-weekdays {
  display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; text-align: center; font-size: 10.5px; font-weight: 800; color: var(--muted); margin-bottom: 5px;
}
.hr-cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; }
.hr-cal-empty { height: 34px; }
.hr-cal-day {
  height: 36px; border-radius: 9px; border: 1px solid var(--border); background: var(--surface); color: var(--text);
  font-size: 12px; font-weight: 800; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center;
}
.hr-cal-day.has-task { background: var(--ok-bg); border-color: var(--ok-text); color: var(--ok-text); }
.hr-cal-day.is-today { box-shadow: inset 0 0 0 2px var(--accent); }
.hr-cal-day.is-selected { outline: 2px solid var(--gold); outline-offset: 1px; }
.hr-cal-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--ok-text); margin-top: 1px; }
.hr-habit-row {
  display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 0; border-bottom: 1px dashed var(--border);
}
.hr-habit-row:last-child { border-bottom: none; }
.hr-habit-meter-wrap {
  width: 110px; height: 7px; border-radius: 999px; background: var(--surface-2); overflow: hidden; border: 1px solid var(--border); margin-top: 4px;
}
.hr-habit-meter-fill { height: 100%; background: var(--accent); border-radius: 999px; }
.hr-day-detail { background: var(--surface); border: 1.5px solid var(--border); border-radius: 14px; padding: 11px 12px; }
.hr-task-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }

.card {
  background: var(--surface); border: 1.5px solid var(--border); border-radius: 14px;
  padding: 13px 14px; margin-bottom: 10px; box-shadow: var(--shadow);
}
.vahda-sub { font-size: 12.5px; color: var(--muted); margin-top: 2px; }
.tool-chip {
  background: var(--surface-2); border: 1.5px solid var(--border); color: var(--text);
  border-radius: 9px; padding: 5px 10px; font-size: 12px; font-weight: 700; cursor: pointer;
}
.tool-chip.active { outline: 2px solid var(--accent); outline-offset: -1px; }
.err-item-card {
  background: var(--surface); border: 1.5px solid var(--border); border-left: 4px solid var(--err-text);
  border-radius: 13px; padding: 12px 13px; margin-bottom: 10px; box-shadow: var(--shadow);
}
.btn-row { display: flex; gap: 8px; flex-wrap: wrap; }
.btn {
  background: var(--accent); color: #fff; border: 1.5px solid var(--accent);
  border-radius: 10px; padding: 8px 13px; font-size: 12.5px; font-weight: 700; cursor: pointer;
}
.btn:disabled { opacity: 0.45; cursor: not-allowed; }
.btn.secondary { background: transparent; color: var(--text); border-color: var(--border); }
.btn.danger { background: var(--err-bg); color: var(--err-text); border-color: var(--err-text); }

.seg-bar { display: grid; grid-template-columns: 1fr 1fr; background: var(--surface-2); border-radius: 11px; padding: 4px; gap: 4px; margin-bottom: 14px; }
.seg-tab { border: none; background: transparent; padding: 8px; border-radius: 8px; font-size: 13px; font-weight: 700; color: var(--muted); cursor: pointer; }
.seg-tab.active { background: var(--surface); color: var(--accent); }
.f-group { margin-bottom: 11px; }
.f-label { display: block; font-size: 12.5px; font-weight: 700; margin-bottom: 4px; }
.f-input {
  width: 100%; padding: 10px 12px; border-radius: 10px;
  border: 1.5px solid var(--border); background: var(--surface-2); color: var(--text); font-size: 14px;
}
.submit-green {
  width: 100%; padding: 11px 14px; border-radius: 11px; border: none;
  background: var(--accent); color: #fff; font-size: 14px; font-weight: 700; cursor: pointer;
}
.msg-box { display: none; margin-top: 10px; padding: 10px 12px; border-radius: 10px; font-size: 12.5px; }
.msg-box.ok { display: block; background: var(--ok-bg); color: var(--ok-text); }
.msg-box.warn { display: block; background: var(--gold-soft); color: var(--gold); }
.msg-box.err { display: block; background: var(--err-bg); color: var(--err-text); }
.user-row {
  background: var(--surface); border: 1px solid var(--border); border-left: 4px solid var(--accent);
  border-radius: 12px; padding: 11px; margin-bottom: 8px;
  display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;
}
.settings-lbl { margin-top: 12px; font-size: 13px; font-weight: 800; }
.script-grid, .font-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-top: 6px; }
.choice-card {
  background: var(--surface); border: 2px solid var(--border); border-radius: 12px;
  padding: 9px 11px; color: var(--text); cursor: pointer; text-align: left;
}
.choice-card.active { border-color: var(--accent); background: var(--accent-soft); color: var(--accent); }
.choice-sub { display: block; font-size: 11px; color: var(--muted); margin-top: 2px; }
.choice-ar { display: block; font-size: 17px; font-weight: 700; color: var(--accent); direction: rtl; text-align: right; margin-top: 3px; }
.color-bar {
  margin-top: 10px; padding: 10px 12px; border-radius: 12px; background: var(--surface-2);
  border: 1.5px solid var(--border); display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
}
.color-dots { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.color-dot { width: 25px; height: 25px; border-radius: 50%; border: 2px solid var(--surface); box-shadow: 0 0 0 1.5px var(--border); cursor: pointer; }
.theme-card {
  background: var(--surface); border: 2px solid var(--border); border-radius: 12px;
  padding: 10px 12px; margin-top: 7px; display: flex; align-items: center; justify-content: space-between; cursor: pointer;
}
.theme-card.active { border-color: var(--accent); background: var(--accent-soft); }

@media (max-width: 520px) {
  .script-grid, .font-grid { grid-template-columns: 1fr; }
  .bnav-btn { font-size: 9px; padding: 5px 1px; }
  .wisdom-ar-line { font-size: 16.5px; }
  .hr-kpi-row { grid-template-columns: 1fr; }
}
  </style>
</head>
<body>

  <div class="topbar">
    <div class="topbar-left">
      <button class="back-btn" id="backBtn" onclick="goBack()">← Orqaga</button>
      <div class="brand-icon">ع</div>
      <div style="min-width:0;">
        <div class="brand-title" id="topTitle" data-t="booksTitle">KITOBLAR</div>
        <div class="brand-sub" id="topSub">Arab tili platformasi</div>
      </div>
    </div>
    <div class="topbar-right">
      <span class="topbar-stat-chip" id="topCompletionChip">🔒 Manhaj</span>
    </div>
  </div>

  <div class="container" id="mainAppContainer">
    <div class="top-wisdom-banner" id="topWisdomBanner" aria-live="polite">
      <div class="wisdom-top-row">
        <span class="wisdom-tag-chip" id="wisdomBadgeLabel">✦ KUNDALIK HIKMAT</span>
        <button class="wisdom-cycle-btn" type="button" onclick="cycleTopWisdom(true)" title="Boshqa hikmat">↻ Yangilash</button>
      </div>
      <div class="wisdom-content-grid" id="wisdomContentGrid">
        <div class="wisdom-ar-line" id="topWisdomAr">آفَةُ الْعِلْمِ النِّسْيَانُ.</div>
        <div class="wisdom-tr-line" id="topWisdomUz">“Ilmning ofati unutuvchanlikdir.”</div>
      </div>
    </div>

    <!-- KITOBLAR (MANHAJ) — NOMI KO'RINMAYDIGAN QILIB QULFLANGAN -->
    <div class="screen active" id="screenBooks">
      <div id="booksList"></div>
    </div>

    <!-- XATOLARIM -->
    <div class="screen" id="screenErrors">
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div>
            <span class="pill err" data-t="errPill">Xatolar tahlili</span>
            <h2 class="section-title" data-t="errTitle">XATOLARIM</h2>
          </div>
          <button class="btn danger" onclick="clearSavedErrors()">🗑 Xatolarni tozalash</button>
        </div>
        <p class="section-sub" data-t="errSub">Mashqlarda xato qilgan savollaringiz shu yerda saqlanadi.</p>
      </div>
      <div id="errorsListWrap"></div>
    </div>

    <!-- HISOBOTLAR -->
    <div class="screen" id="screenReports">
      <section class="habit-report-section" id="reportsSectionCard" aria-label="Faollik, sana, odatlar va vazifalar hisoboti">
        <div class="hr-header-top">
          <div>
            <span class="pill ok" style="margin-bottom:3px;" data-t="repPill">📊 HISOBOTLAR • SANA, OY, YIL &amp; ODATLAR</span>
            <h2 class="section-title" data-t="repTitle">HISOBOTLAR</h2>
            <p class="section-sub" data-t="repSub">Haqiqiy sana, oy, yil va odatlar bo‘yicha bajarilgan vazifalar avtomatik hisoblanadi.</p>
          </div>
          <span class="hr-live-date-pill" id="hrLiveTodayPill">Bugun: —</span>
        </div>

        <div class="hr-kpi-row" id="hrKpiRow"></div>

        <div class="hr-nav-bar">
          <div class="hr-stepper">
            <button type="button" class="hr-step-btn" onclick="stepReportYear(-1)" title="Oldingi yil">‹</button>
            <span class="hr-period-label" id="hrYearLabel">2026</span>
            <button type="button" class="hr-step-btn" onclick="stepReportYear(1)" title="Keyingi yil">›</button>
          </div>

          <div class="hr-stepper">
            <button type="button" class="hr-step-btn" onclick="stepReportMonth(-1)" title="Oldingi oy">‹</button>
            <span class="hr-period-label" id="hrMonthLabel">Dekabr</span>
            <button type="button" class="hr-step-btn" onclick="stepReportMonth(1)" title="Keyingi oy">›</button>
          </div>

          <button type="button" class="tool-chip" onclick="jumpToRealToday()" style="margin:0;">📍 Bugungi sana</button>
        </div>

        <div class="hr-subcard">
          <div class="hr-subcard-title">
            <span id="hrYearMatrixTitle">2026 yil faollik matritsasi</span>
            <span id="hrYearTotalBadge">0 faol kun</span>
          </div>
          <div class="hr-matrix-wrap">
            <div class="hr-matrix-grid" id="hrYearMatrixGrid"></div>
          </div>
        </div>

        <div class="hr-subcard">
          <div class="hr-subcard-title">
            <span id="hrMonthCalTitle">Dekabr 2026 taqvimi</span>
            <span id="hrMonthCountBadge">0 vazifa</span>
          </div>
          <div class="hr-cal-weekdays">
            <div>Du</div><div>Se</div><div>Ch</div><div>Pa</div><div>Ju</div><div>Sh</div><div>Ya</div>
          </div>
          <div class="hr-cal-grid" id="hrMonthCalGrid"></div>
        </div>

        <div class="hr-subcard">
          <div class="hr-subcard-title">
            <span>🔁 Odatlar (Habits) — haqiqiy bajarilish hisobi</span>
          </div>
          <div id="hrHabitsList"></div>
        </div>

        <div class="hr-day-detail" id="hrSelectedDayPanel"></div>
      </section>
    </div>

    <!-- VIDEOLAR: FAQAT PODKAST VA MULTFILM + 1 TA ASOSIY POST (LULI VA YUSUF) -->
    <div class="screen" id="screenVideos">
      <div class="vd-header-bar">
        <h2 class="vd-main-title" data-t="vidTitle">Video darslar</h2>
        <button type="button" class="vd-words-chip" onclick="toggleMySavedWordsDrawer()">
          <span>Mening so‘zlarim</span>
          <span class="vd-words-count" id="vdMyWordsCount">18</span>
        </button>
      </div>

      <div id="vdSavedWordsDrawer" style="display:none;" class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <b style="font-size:13.5px;">📖 Saqlangan so‘zlarim</b>
          <button type="button" class="tool-chip" onclick="toggleMySavedWordsDrawer()">Yopish</button>
        </div>
        <div id="vdSavedWordsList"></div>
      </div>

      <!-- Tepada faqat Podkast va Multfilm -->
      <div class="vd-cats-two">
        <button type="button" class="vd-cat-pill active" id="catPodcastBtn" onclick="selectVideoTab('podcast')">🎙️ Podkast</button>
        <button type="button" class="vd-cat-pill" id="catCartoonBtn" onclick="selectVideoTab('cartoon')">🎬 Multfilm</button>
      </div>

      <!-- PODKAST BO'LIMI: 1 TA POST — OSON ARAB TILI PODKASTI (LULI VA YUSUF MUNOZARASI) -->
      <div id="podcastPostSection" class="pod-layout">
        <div class="pod-player-panel">
          <div class="pod-post-head">
            <span class="pill ok" style="margin-bottom:3px;">🎙️ Oson Arab Tili Podkasti • So‘zma-so‘z kuzatuv</span>
            <h3 class="pod-post-title">Luli va Yusuf Munozarasi</h3>
            <div class="pod-post-title-ar">هَلِ الْفُطُورُ أَهَمُّ مِنَ الْعَشَاءِ؟</div>
          </div>

          <video id="vid" class="pod-video" controls playsinline muted preload="metadata" crossorigin="anonymous" src="https://files.catbox.moe/g2atzm.mp4"></video>
          <audio id="aud" src="podcast.mp3" preload="auto"></audio>

          <!-- Boshqaruv pulti -->
          <div class="pod-deck">
            <div class="pod-deck-row">
              <div class="pod-btn-group">
                <button type="button" class="pod-ctrl-btn" onclick="skipTime(-10)" title="10 soniya orqaga">↺ -10s</button>
                <button type="button" class="pod-ctrl-btn" onclick="prevCue()" title="Oldingi gap">⏮</button>
                <button type="button" class="pod-ctrl-btn play-main" id="btnPlayPause" onclick="togglePlay()">▶ Boshlash</button>
                <button type="button" class="pod-ctrl-btn" onclick="nextCue()" title="Keyingi gap">⏭</button>
                <button type="button" class="pod-ctrl-btn" onclick="skipTime(10)" title="10 soniya oldinga">+10s ↻</button>
              </div>

              <select class="pod-select" id="speed" title="Ijro tezligi">
                <option value="0.75">0.75x</option>
                <option value="1" selected>1.0x</option>
                <option value="1.25">1.25x</option>
              </select>
            </div>

            <div class="pod-deck-row">
              <div class="pod-btn-group">
                <button type="button" class="pod-ctrl-btn toggle-on" id="btnSub" onclick="toggleSub()">💬 Subtitr: ON</button>
                <button type="button" class="pod-ctrl-btn toggle-on" id="btnTrans" onclick="toggleTrans()">🇺🇿 Tarjima: ON</button>
                <button type="button" class="pod-ctrl-btn toggle-on" id="btnHarakat" onclick="toggleHarakat()">عَـ Harakat: ON</button>
              </div>
              <button type="button" class="pod-ctrl-btn" onclick="repeatCurrentCue()" title="Hozirgi gapni qayta eshitish">🔁 Gapni takrorlash</button>
            </div>

            <div class="pod-loop-banner" id="loopBanner">
              <span id="loopInfo">🔁 Takrorlash yoqilgan</span>
              <button type="button" class="rep-btn" onclick="stopLoop()">To‘xtatish ✕</button>
            </div>
          </div>

          <!-- Jonli subtitr va so'zma-so'z yashil kuzatuv -->
          <div class="pod-live-sub" id="liveBox">
            <div class="pod-sub-meta">
              <span id="liveSpk" class="spk-pill luli">Luli (Ayol)</span>
              <span id="liveTime">00:08</span>
            </div>
            <div class="pod-ar" id="liveAr"></div>
            <div class="pod-uz" id="liveUz">Xush kelibsiz, aziz do'stlar, «Arab tilini o'rganish podkastining yangi soniga! Men Luliman.</div>
          </div>
        </div>

        <div>
          <div class="pod-tabs">
            <button type="button" id="tabDialog" class="pod-tab-btn primary">📜 To‘liq dialog (72 qism)</button>
            <button type="button" id="tabVocab" class="pod-tab-btn">📚 Asosiy lug‘at (18 ta)</button>
          </div>

          <div class="pod-script-list" id="list"></div>
          <div class="pod-vocab-grid" id="vocabGrid"></div>
        </div>
      </div>

      <!-- MULTFILM BO'LIMI -->
      <div id="cartoonEmptySection" style="display:none;" class="card">
        <span class="pill warn">🎬 Multfilm</span>
        <h3 class="section-title" style="font-size:17px;">Multfilmlar bo‘limi</h3>
        <p class="section-sub">Hozircha bu bo‘limga post yuklanmagan. Tez orada arabcha multfilmlar qo‘shiladi.</p>
      </div>
    </div>

    <!-- SOZLAMALAR -->
    <div class="screen" id="screenSettings">
      <div class="card">
        <span class="pill" data-t="setPill">Sozlamalar</span>
        <h2 class="section-title" data-t="setTitle">Alifbo, 2 ta shrift, rang va fon</h2>

        <div class="settings-lbl" data-t="scriptLbl">Alifbo turi:</div>
        <div class="script-grid">
          <button class="choice-card" id="sc-latin" onclick="setScript('latin')">
            <b>O‘zbek lotin</b>
            <span class="choice-sub">Shahar, chig‘ir, umr, g‘azal</span>
          </button>
          <button class="choice-card" id="sc-turkish" onclick="setScript('turkish')">
            <b>Yangi alifbo</b>
            <span class="choice-sub">Şahar, çığır, ömür, ğazal</span>
          </button>
          <button class="choice-card" id="sc-cyrillic" onclick="setScript('cyrillic')">
            <b>Кирилл алифбоси</b>
            <span class="choice-sub">Шаҳар, чиғир, умр, ғазал</span>
          </button>
          <button class="choice-card" id="sc-arabic" onclick="setScript('arabic')">
            <b>العربية</b>
            <span class="choice-sub ar-text">الْكُتُبُ • الْفِيدْيُو</span>
          </button>
        </div>

        <div class="settings-lbl" data-t="fontLbl">2 ta arabcha shrift (lotin/kirillda Plus Jakarta Sans):</div>
        <div class="font-grid">
          <button class="choice-card" id="fn-amiri" onclick="applyFont('amiri', true)">
            <b>1. Amiri</b>
            <span class="choice-sub">Kitobiy shrift • Plus Jakarta Sans</span>
            <span class="choice-ar" style="font-family:'Amiri',serif;">السَّلَامُ عَلَيْكُمْ</span>
          </button>
          <button class="choice-card" id="fn-naskh" onclick="applyFont('naskh', true)">
            <b>2. Noto Naskh</b>
            <span class="choice-sub">Ravon shrift • Plus Jakarta Sans</span>
            <span class="choice-ar" style="font-family:'Noto Naskh Arabic',serif;">السَّلَامُ عَلَيْكُمْ</span>
          </button>
        </div>

        <div class="color-bar">
          <div>
            <b style="font-size:13px;" data-t="colorTitle">🎨 Rang funksiyasi</b>
            <div style="font-size:11.5px;color:var(--muted);" data-t="colorSub">Urg‘u rangini tanlang</div>
          </div>
          <div class="color-dots">
            <button class="color-dot" style="background:#14533B;" onclick="setAccentColor('#14533B')"></button>
            <button class="color-dot" style="background:#9A5B13;" onclick="setAccentColor('#9A5B13')"></button>
            <button class="color-dot" style="background:#0D6E7D;" onclick="setAccentColor('#0D6E7D')"></button>
            <button class="color-dot" style="background:#2A45A8;" onclick="setAccentColor('#2A45A8')"></button>
            <button class="color-dot" style="background:#9B2C4F;" onclick="setAccentColor('#9B2C4F')"></button>
            <input type="color" id="customColorPicker" value="#14533B" oninput="setAccentColor(this.value)" style="width:36px;height:30px;border:none;background:transparent;cursor:pointer;" />
          </div>
        </div>

        <div class="settings-lbl" data-t="themeLbl">Fon va Sariq mutola:</div>
        <div id="themeOptionsList"></div>
      </div>
    </div>

    <!-- KIRISH -->
    <div class="screen" id="screenAuth">
      <div class="card" style="max-width:460px;margin:0 auto;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <h2 class="section-title" id="authCardTitle">Ro‘yxatdan o‘tish</h2>
        </div>

        <div id="sessionInfoBox" style="display:none;margin-bottom:12px;" class="msg-box ok"></div>

        <div class="seg-bar">
          <button class="seg-tab active" id="tabRegBtn" onclick="switchAuthMode('register')">Ro‘yxatdan o‘tish</button>
          <button class="seg-tab" id="tabLoginBtn" onclick="switchAuthMode('login')">Kirish</button>
        </div>

        <div id="boxRegister">
          <div class="f-group">
            <label class="f-label">Ismingiz</label>
            <input type="text" id="regNameInput" class="f-input" placeholder="Ismingiz" autocomplete="off" />
          </div>
          <div class="f-group">
            <label class="f-label">Email manzilingiz</label>
            <input type="email" id="regEmailInput" class="f-input" placeholder="name@gmail.com" autocomplete="off" />
          </div>
          <button class="submit-green" id="btnSubmitReq" onclick="submitEmailRequest()">Ro‘yxatdan o‘tish</button>

          <div id="phonePassSetupArea" style="display:none;margin-top:14px;padding-top:12px;border-top:1px dashed var(--border);">
            <div class="f-group">
              <label class="f-label">Telefon raqam</label>
              <input type="tel" id="setupPhoneInput" class="f-input" placeholder="991234567" autocomplete="off" />
            </div>
            <div class="f-group">
              <label class="f-label">Parol (kamida 6 belgi)</label>
              <input type="password" id="setupPassInput" class="f-input" placeholder="••••••••" autocomplete="new-password" />
            </div>
            <button class="submit-green" id="btnSavePhone" onclick="savePhoneAndEnter()">Saqlab kirish</button>
          </div>
          <div class="msg-box" id="regMessage"></div>
        </div>

        <div id="boxLogin" style="display:none;">
          <div class="f-group">
            <label class="f-label">Email yoki telefon raqam</label>
            <input type="text" id="loginIdInput" class="f-input" placeholder="Email yoki 991234567" autocomplete="off" />
          </div>
          <div class="f-group">
            <label class="f-label">Parol</label>
            <input type="password" id="loginPassInput" class="f-input" placeholder="••••••••" autocomplete="current-password" />
          </div>
          <button class="submit-green" id="btnLoginSubmit" onclick="loginAccount()">Kirish</button>
          <div class="msg-box" id="loginMessage"></div>
        </div>

        <div id="adminPanelInline" style="display:none;margin-top:16px;padding-top:14px;border-top:1.5px solid var(--border);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div>
              <span class="pill warn" id="cloudStatusPill">Firebase tekshirilmoqda...</span>
              <h3 class="section-title" style="font-size:17px;">Ruxsatlar (<span id="pendingCount">0</span>)</h3>
            </div>
            <div class="btn-row">
              <button class="btn secondary" onclick="syncAllSources(true)">🔄</button>
              <button class="btn danger" onclick="logoutAll()">Chiqish</button>
            </div>
          </div>
          <div id="adminRequestsList" style="margin-top:10px;"></div>
        </div>
      </div>
    </div>
  </div>

  <nav class="bottom-nav" id="bottomNav">
    <button class="bnav-btn active" id="navBooks" onclick="openMainTab('screenBooks')">
      <span class="bnav-ico">📚</span>
      <span data-t="navBooks">Kitoblar</span>
    </button>
    <button class="bnav-btn" id="navErrors" onclick="openMainTab('screenErrors')">
      <span class="bnav-badge" id="errNavBadge">0</span>
      <span class="bnav-ico">❌</span>
      <span data-t="navErrors">Xatolarim</span>
    </button>
    <button class="bnav-btn" id="navReports" onclick="openMainTab('screenReports')">
      <span class="bnav-ico">📊</span>
      <span data-t="navReports">Hisobotlar</span>
    </button>
    <button class="bnav-btn" id="navVideos" onclick="openMainTab('screenVideos')">
      <span class="bnav-ico">🎬</span>
      <span data-t="navVideos">Videolar</span>
    </button>
    <button class="bnav-btn" id="navSettings" onclick="openMainTab('screenSettings')">
      <span class="bnav-ico">⚙️</span>
      <span data-t="navSettings">Sozlamalar</span>
    </button>
    <button class="bnav-btn" id="navAuth" onclick="openMainTab('screenAuth')">
      <span class="bnav-ico">👤</span>
      <span data-t="navAuth">Kirish</span>
    </button>
  </nav>

  <script>
    /* =========================================================================
       KUNDALIK HIKMATLAR
       ========================================================================= */
    const BOOK_WISDOMS = [
      { ar: "آفَةُ الْعِلْمِ النِّسْيَانُ.", tr: "“Ilmning ofati unutuvchanlikdir.”" },
      { ar: "الْعِلْمُ صَيْدٌ وَضَبْطُهُ قَيْدٌ.", tr: "“Ilm bir ovdir, uni tutib saqlash esa yozib qo‘yish bilandir.”" },
      { ar: "الْبَعِيدُ عَنِ الْعَيْنِ بَعِيدٌ عَنِ الْقَلْبِ.", tr: "“Ko‘zdan uzoq bo‘lgan — qalbdan ham uzoq bo‘ladi.”" },
      { ar: "الْعَاقِلُ مَنْ عَقَلَ لِسَانَهُ.", tr: "“Aqlli odam — tilini tiya olgan kishidir.”" },
      { ar: "أَدَبُ الْمَرْءِ خَيْرٌ مِنْ ذَهَبِهِ.", tr: "“Kishining odobi oltinidan yaxshiroqdir.”" },
      { ar: "العِلْمُ فِي الصِّغَرِ كَالنَّقْشِ عَلَى الْحَجَرِ.", tr: "“Yoshlikda o‘rganilgan ilm toshga o‘yilgan naqsh kabidir.”" },
      { ar: "السُّكُوتُ عَلَامَةُ الرِّضَاءِ.", tr: "“Sukut — rozilik alomatidir.”" },
      { ar: "بَرَكَةُ الْعُمْرِ فِي حُسْنِ الْعَمَلِ.", tr: "“Umrning barakasi go‘zal amaldadir.”" }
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

    /* =========================================================================
       1. MANHAJ (KITOBLAR) BO'LIMI — QULFLANGAN VA NOMI YASHIRILGAN
       ========================================================================= */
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
            <p class="section-sub" style="margin-bottom:4px;">
              ${tStr("Manhaj bo‘limi hozircha qulflangan. Pastdagi «Videolar» bo‘limidagi podkast darsidan foydalanishingiz mumkin.")}
            </p>
            <button type="button" class="book-open-btn" disabled>
              🔒 ${tStr("Manhaj bo‘limi qulflangan")}
            </button>
          </div>
        </div>
      `;
    }

    /* =========================================================================
       2. VIDEOLAR BO'LIMI — PODKAST VA MULTFILM + LULI VA YUSUF MUNOZARASI (72 QISM)
       ========================================================================= */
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
        if (podSec) podSec.style.display = "grid";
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

    let episodes = [];
    let cues = [];
    let vocabulary = [];
    let currentEpisodeId = "luli-yusuf-breakfast-dinner";
    let fallbackDuration = fallbackDuration;

    function updateSavedWordsBadge() {
      const cntEl = document.getElementById("vdMyWordsCount");
      if (cntEl) cntEl.textContent = String(vocabulary.length);
    }

    function applyEpisodeData(ep) {
      if (!ep) return;
      currentEpisodeId = ep.id || currentEpisodeId;
      cues = Array.isArray(ep.cues) ? ep.cues : [];
      vocabulary = Array.isArray(ep.vocabulary) ? ep.vocabulary : [];
      fallbackDuration = ep.fallbackDuration || fallbackDuration;

      const badgeEl = document.getElementById("podEpisodeBadge");
      const titleEl = document.getElementById("podEpisodeTitle");
      const titleArEl = document.getElementById("podEpisodeTitleAr");
      if (badgeEl && ep.badge) badgeEl.textContent = tStr(ep.badge);
      if (titleEl && ep.title) titleEl.textContent = tStr(ep.title);
      if (titleArEl && ep.titleAr) titleArEl.textContent = ep.titleAr;

      if (vid && ep.videoUrl && vid.getAttribute("src") !== ep.videoUrl) {
        vid.setAttribute("src", ep.videoUrl);
      }
      if (aud && ep.audioUrl && aud.getAttribute("src") !== ep.audioUrl) {
        aud.setAttribute("src", ep.audioUrl);
      }

      activeIdx = 0;
      lastWordIdx = -1;
      stopLoop();
      updateSavedWordsBadge();

      if (cues.length > 0) {
        const spk = document.getElementById("liveSpk");
        if (spk) {
          spk.textContent = tStr(cues[0].n);
          spk.className = `spk-pill ${cues[0].s}`;
        }
        const lt = document.getElementById("liveTime");
        if (lt) lt.textContent = fmt(cues[0].t);
        if (liveUz) liveUz.textContent = tStr(cues[0].uz);
        renderLiveWords(0);
      }
      renderDialogList();
      renderVocabList();
    }

    async function loadPodcastsData() {
      try {
        const res = await fetch("./podcasts.json", { cache: "no-store" });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        episodes = Array.isArray(data.episodes) ? data.episodes : [];
        const target = episodes.find(e => e.id === data.defaultEpisodeId) || episodes[0];
        if (target) applyEpisodeData(target);
      } catch (err) {
        console.warn("podcasts.json yuklanmadi:", err);
      }
    }

    const vid = document.getElementById('vid');
    const aud = document.getElementById('aud');
    const list = document.getElementById('list');
    const vocabGrid = document.getElementById('vocabGrid');
    const liveBox = document.getElementById('liveBox');
    const liveAr = document.getElementById('liveAr');
    const liveUz = document.getElementById('liveUz');
    const loopBanner = document.getElementById('loopBanner');
    const loopInfo = document.getElementById('loopInfo');
    const btnPlayPause = document.getElementById('btnPlayPause');

    let activeIdx = 0;
    let lastWordIdx = -1;
    let loopIdx = -1;
    let remainingLoops = 0;

    let showSub = true;
    let showTrans = true;
    let showHarakat = true;

    const stripHarakat = str => str.replace(/[\u064B-\u065F\u0670]/g, '');
    const formatAr = str => showHarakat ? str : stripHarakat(str);
    const fmt = s => `${Math.floor(s / 60).toString().padStart(2, '0')}:${Math.floor(s % 60).toString().padStart(2, '0')}`;

    function getCueEnd(i) {
      return i < cues.length - 1 ? cues[i + 1].t : (vid.duration || fallbackDuration);
    }

    function pausePodcastMedia() {
      if (vid && !vid.paused) vid.pause();
      if (aud && !aud.paused) aud.pause();
    }

    function renderLiveWords(idx) {
      if (!liveAr) return;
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
      }).join(' ');
    }

    window.seekToWord = time => {
      vid.currentTime = time;
      aud.currentTime = time;
      vid.play().catch(() => {});
    };

    function renderDialogList() {
      if (!list) return;
      list.innerHTML = cues.map((c, i) => `
        <div class="pod-cue-card ${c.s} ${i === activeIdx ? 'active' : ''}" id="c-${i}" onclick="go(${i})">
          <div class="pod-card-top">
            <span class="spk-pill ${c.s}">${tStr(c.n)}</span>
            <span>${fmt(c.t)}</span>
          </div>
          <div class="pod-ar ${showSub ? '' : 'hidden-text'}">${formatAr(c.ar)}</div>
          <div class="pod-uz ${showTrans ? '' : 'hidden-text'}">${tStr(c.uz)}</div>
          <div class="pod-repeat-bar" onclick="event.stopPropagation()">
            <span style="font-size:11px;color:var(--muted);">🎧 ${tStr("Gapni takror eshitish")}:</span>
            <div class="pod-rep-btns">
              <button type="button" class="rep-btn" onclick="playOnce(${i})">▶ 1×</button>
              <button type="button" class="rep-btn ${loopIdx === i && remainingLoops === 3 ? 'looping' : ''}" id="rep3-${i}" onclick="startLoop(${i}, 3)">🔁 3×</button>
              <button type="button" class="rep-btn ${loopIdx === i && remainingLoops === 0 ? 'looping' : ''}" id="repInf-${i}" onclick="startLoop(${i}, 0)">🔁 ∞</button>
            </div>
          </div>
        </div>
      `).join('');
    }

    function renderVocabList() {
      if (!vocabGrid) return;
      vocabGrid.innerHTML = vocabulary.map(v => `
        <div class="pod-vocab-card" onclick="speakWord('${v.ar.replace(/'/g, "\\'")}')">
          <div class="pod-vocab-ar">🔊 ${formatAr(v.ar)}</div>
          <div class="pod-vocab-uz ${showTrans ? '' : 'hidden-text'}">${tStr(v.uz)}</div>
        </div>
      `).join('');
    }

    window.toggleSub = () => {
      showSub = !showSub;
      const btn = document.getElementById('btnSub');
      btn.textContent = showSub ? '💬 Subtitr: ON' : '💬 Subtitr: OFF';
      btn.className = `pod-ctrl-btn ${showSub ? 'toggle-on' : 'toggle-off'}`;
      liveAr.classList.toggle('hidden-text', !showSub);
      liveBox.classList.toggle('hidden-box', !showSub && !showTrans);
      renderDialogList();
    };

    window.toggleTrans = () => {
      showTrans = !showTrans;
      const btn = document.getElementById('btnTrans');
      btn.textContent = showTrans ? '🇺🇿 Tarjima: ON' : '🇺🇿 Tarjima: OFF';
      btn.className = `pod-ctrl-btn ${showTrans ? 'toggle-on' : 'toggle-off'}`;
      liveUz.classList.toggle('hidden-text', !showTrans);
      liveBox.classList.toggle('hidden-box', !showSub && !showTrans);
      renderDialogList();
      renderVocabList();
    };

    window.toggleHarakat = () => {
      showHarakat = !showHarakat;
      const btn = document.getElementById('btnHarakat');
      btn.textContent = showHarakat ? 'عَـ Harakat: ON' : 'عـ Harakat: OFF';
      btn.className = `pod-ctrl-btn ${showHarakat ? 'toggle-on' : 'toggle-off'}`;
      lastWordIdx = -1;
      renderLiveWords(activeIdx);
      renderDialogList();
      renderVocabList();
    };

    window.togglePlay = () => {
      if (vid.paused) {
        recordCompletedTaskForToday("Podkast tinglash", "Luli va Yusuf Munozarasi");
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    };

    window.skipTime = sec => {
      const nt = Math.max(0, Math.min(vid.duration || fallbackDuration, vid.currentTime + sec));
      vid.currentTime = nt;
      aud.currentTime = nt;
    };

    window.prevCue = () => go(Math.max(0, activeIdx - 1));
    window.nextCue = () => go(Math.min(cues.length - 1, activeIdx + 1));
    window.repeatCurrentCue = () => playOnce(Math.max(0, activeIdx));

    window.speakWord = text => {
      if ('speechSynthesis' in window) {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'ar-SA';
        speechSynthesis.speak(u);
      }
    };

    function updateLoopUI() {
      document.querySelectorAll('.rep-btn').forEach(b => b.classList.remove('looping'));
      if (loopIdx === -1) {
        loopBanner.classList.remove('show');
      } else {
        loopBanner.classList.add('show');
        if (remainingLoops === 0) {
          const btn = document.getElementById(`repInf-${loopIdx}`);
          if (btn) btn.classList.add('looping');
          loopInfo.textContent = `🔁 ${loopIdx + 1}-gap cheksiz takrorlanmoqda (${fmt(cues[loopIdx].t)})`;
        } else {
          const btn = document.getElementById(`rep3-${loopIdx}`);
          if (btn) btn.classList.add('looping');
          loopInfo.textContent = `🔁 ${loopIdx + 1}-gap takrorlanmoqda (yana ${remainingLoops} marta)`;
        }
      }
    }

    window.stopLoop = () => {
      loopIdx = -1;
      remainingLoops = 0;
      updateLoopUI();
    };

    window.go = i => {
      stopLoop();
      vid.currentTime = cues[i].t;
      aud.currentTime = cues[i].t;
      vid.play().catch(() => {});
    };

    window.playOnce = i => {
      loopIdx = i;
      remainingLoops = 1;
      updateLoopUI();
      vid.currentTime = cues[i].t;
      aud.currentTime = cues[i].t;
      vid.play().catch(() => {});
    };

    window.startLoop = (i, count) => {
      if (loopIdx === i && remainingLoops === count) {
        stopLoop();
        return;
      }
      loopIdx = i;
      remainingLoops = count;
      updateLoopUI();
      vid.currentTime = cues[i].t;
      aud.currentTime = cues[i].t;
      vid.play().catch(() => {});
    };

    vid.addEventListener('play', () => {
      btnPlayPause.textContent = '⏸ Pauza';
      aud.currentTime = vid.currentTime;
      aud.play().catch(() => {});
    });

    vid.addEventListener('pause', () => {
      btnPlayPause.textContent = '▶ Davom etish';
      aud.pause();
    });

    vid.addEventListener('seeked', () => { aud.currentTime = vid.currentTime; });

    document.getElementById('speed').addEventListener('change', e => {
      const r = parseFloat(e.target.value);
      vid.playbackRate = r;
      aud.playbackRate = r;
    });

    vid.addEventListener('timeupdate', () => {
      const t = vid.currentTime;
      if (Math.abs(aud.currentTime - t) > 0.35 && !vid.paused) aud.currentTime = t;

      if (loopIdx !== -1 && !vid.paused) {
        const startT = cues[loopIdx].t;
        const endT = getCueEnd(loopIdx);
        if (t >= endT - 0.12) {
          if (remainingLoops === 0) {
            vid.currentTime = startT;
            aud.currentTime = startT;
            return;
          } else if (remainingLoops > 1) {
            remainingLoops--;
            updateLoopUI();
            vid.currentTime = startT;
            aud.currentTime = startT;
            return;
          } else {
            vid.pause();
            vid.currentTime = startT;
            aud.currentTime = startT;
            stopLoop();
            return;
          }
        }
      }

      let idx = 0;
      for (let i = cues.length - 1; i >= 0; i--) {
        if (t >= cues[i].t) { idx = i; break; }
      }

      if (idx !== activeIdx) {
        activeIdx = idx;
        lastWordIdx = -1;
        document.querySelectorAll('.pod-cue-card').forEach(el => el.classList.remove('active'));
        const el = document.getElementById(`c-${idx}`);
        if (el) {
          el.classList.add('active');
          el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        const spk = document.getElementById('liveSpk');
        spk.textContent = tStr(cues[idx].n);
        spk.className = `spk-pill ${cues[idx].s}`;
        document.getElementById('liveTime').textContent = fmt(cues[idx].t);
        liveUz.textContent = tStr(cues[idx].uz);
        renderLiveWords(idx);
      }

      const c = cues[activeIdx];
      const startT = c.t;
      const endT = getCueEnd(activeIdx);
      const dur = Math.max(0.5, endT - startT);
      const words = stripHarakat(c.ar).split(/\s+/);
      const weights = words.map(w => Math.max(2, w.length));
      const totalW = weights.reduce((a, b) => a + b, 0);

      const progress = Math.max(0, Math.min(1, (t - startT) / dur));
      const targetWeight = progress * totalW;

      let acc = 0;
      let wIdx = 0;
      for (let i = 0; i < weights.length; i++) {
        acc += weights[i];
        if (targetWeight <= acc) { wIdx = i; break; }
      }

      if (wIdx !== lastWordIdx) {
        lastWordIdx = wIdx;
        document.querySelectorAll('.w-tok').forEach(el => el.classList.remove('spoken'));
        const activeWordEl = document.getElementById(`wt-${wIdx}`);
        if (activeWordEl) activeWordEl.classList.add('spoken');
      }
    });

    const tabDialog = document.getElementById('tabDialog');
    const tabVocab = document.getElementById('tabVocab');

    tabDialog.onclick = () => {
      tabDialog.classList.add('primary');
      tabVocab.classList.remove('primary');
      list.classList.remove('hidden');
      vocabGrid.classList.remove('visible');
    };

    tabVocab.onclick = () => {
      tabVocab.classList.add('primary');
      tabDialog.classList.remove('primary');
      list.classList.add('hidden');
      vocabGrid.classList.add('visible');
    };

    /* =========================================================================
       3. HISOBOTLAR, XATOLARIM, SOZLAMALAR VA AUTH
       ========================================================================= */
    const HABIT_REPORT_KEY = "manhaj_habit_task_report_v2";
    const UZ_MONTHS = ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"];
    const REPORT_HABITS = [
      { title: "Podkast tinglash", category: "Audio va tinglash", icon: "🎙️", stickerBg: "#E0F2FE" },
      { title: "Multfilm ko‘rish", category: "Ko‘rish va tushunish", icon: "🎬", stickerBg: "#E8F5E9" },
      { title: "Asosiy lug‘at yodlash", category: "18 ta so‘z", icon: "📖", stickerBg: "#FFF3E0" },
      { title: "Kundalik hikmat mutolaasi", category: "Hikmatlar", icon: "✦", stickerBg: "#F3E5F5" }
    ];

    function getRealNowParts() {
      const d = new Date();
      const year = d.getFullYear();
      const month = d.getMonth();
      const day = d.getDate();
      const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const timeStr = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      return { year, month, day, dateKey, timeStr };
    }

    function readHabitReportData() {
      try {
        const parsed = JSON.parse(localStorage.getItem(HABIT_REPORT_KEY) || "{}");
        if (parsed && typeof parsed === "object" && parsed.days && parsed.habitCounts) return parsed;
      } catch (e) {}
      return { days: {}, habitCounts: {} };
    }

    function writeHabitReportData(data) {
      localStorage.setItem(HABIT_REPORT_KEY, JSON.stringify(data));
    }

    function recordCompletedTaskForToday(taskTitle, detailText = "") {
      if (!taskTitle) return;
      const store = readHabitReportData();
      const now = getRealNowParts();
      const dateKey = now.dateKey;
      if (!store.days[dateKey]) store.days[dateKey] = { tasks: [], logs: [] };
      if (!store.days[dateKey].tasks.includes(taskTitle)) store.days[dateKey].tasks.push(taskTitle);
      store.habitCounts[taskTitle] = (store.habitCounts[taskTitle] || 0) + 1;
      store.days[dateKey].logs.unshift({
        title: taskTitle,
        detail: detailText || `${now.day}-${tStr(UZ_MONTHS[now.month])} ${now.year}`,
        time: now.timeStr
      });
      writeHabitReportData(store);
      renderHabitReport();
    }

    const initNow = getRealNowParts();
    let hrViewYear = initNow.year;
    let hrViewMonth = initNow.month;
    let hrSelectedDateKey = initNow.dateKey;

    function jumpToRealToday() {
      const now = getRealNowParts();
      hrViewYear = now.year;
      hrViewMonth = now.month;
      hrSelectedDateKey = now.dateKey;
      renderHabitReport();
    }
    function stepReportYear(delta) {
      hrViewYear += delta;
      hrSelectedDateKey = `${hrViewYear}-${String(hrViewMonth + 1).padStart(2, "0")}-01`;
      renderHabitReport();
    }
    function stepReportMonth(delta) {
      let nextM = hrViewMonth + delta;
      let nextY = hrViewYear;
      if (nextM < 0) { nextM = 11; nextY -= 1; }
      else if (nextM > 11) { nextM = 0; nextY += 1; }
      hrViewMonth = nextM;
      hrViewYear = nextY;
      hrSelectedDateKey = `${hrViewYear}-${String(hrViewMonth + 1).padStart(2, "0")}-01`;
      renderHabitReport();
    }
    function selectReportDate(dateKey) {
      hrSelectedDateKey = dateKey;
      renderHabitReport();
    }
    function toggleManualTaskOnSelectedDate(taskTitle) {
      const store = readHabitReportData();
      const key = hrSelectedDateKey;
      if (!store.days[key]) store.days[key] = { tasks: [], logs: [] };
      const idx = store.days[key].tasks.indexOf(taskTitle);
      if (idx >= 0) {
        store.days[key].tasks.splice(idx, 1);
        store.days[key].logs = store.days[key].logs.filter(l => l.title !== taskTitle);
        store.habitCounts[taskTitle] = Math.max(0, (store.habitCounts[taskTitle] || 1) - 1);
      } else {
        store.days[key].tasks.push(taskTitle);
        store.habitCounts[taskTitle] = (store.habitCounts[taskTitle] || 0) + 1;
        store.days[key].logs.unshift({ title: taskTitle, detail: `${key} sanasida belgilandi`, time: getRealNowParts().timeStr });
      }
      writeHabitReportData(store);
      renderHabitReport();
    }

    function renderHabitReport() {
      const kpiEl = document.getElementById("hrKpiRow");
      const matrixGrid = document.getElementById("hrYearMatrixGrid");
      const calGrid = document.getElementById("hrMonthCalGrid");
      const detailPanel = document.getElementById("hrSelectedDayPanel");
      const livePill = document.getElementById("hrLiveTodayPill");
      if (!kpiEl || !matrixGrid || !calGrid || !detailPanel) return;

      const now = getRealNowParts();
      if (livePill) livePill.textContent = `${tStr("Bugun")}: ${now.day}-${tStr(UZ_MONTHS[now.month])} ${now.year} (${now.timeStr})`;

      const store = readHabitReportData();
      const daysObj = store.days || {};
      const habitCounts = store.habitCounts || {};

      let yearActiveDays = 0, yearTaskCompletions = 0, monthTaskCompletions = 0;
      const prefixYear = `${hrViewYear}-`;
      const prefixMonth = `${hrViewYear}-${String(hrViewMonth + 1).padStart(2, "0")}-`;

      Object.entries(daysObj).forEach(([dKey, info]) => {
        const cnt = (info?.tasks?.length || 0);
        if (dKey.startsWith(prefixYear) && cnt > 0) { yearActiveDays++; yearTaskCompletions += cnt; }
        if (dKey.startsWith(prefixMonth) && cnt > 0) { monthTaskCompletions += cnt; }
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
      const startOfYear = new Date(hrViewYear, 0, 1);
      const endOfYear = new Date(hrViewYear, 11, 31);
      const startDow = (startOfYear.getDay() + 6) % 7;
      for (let pad = 0; pad < startDow; pad++) {
        const sp = document.createElement("span");
        sp.style.width = "11px"; sp.style.height = "11px";
        matrixGrid.appendChild(sp);
      }
      const cur = new Date(startOfYear.getTime());
      while (cur <= endOfYear) {
        const k = `${cur.getFullYear()}-${String(cur.getMonth() + 1).padStart(2, "0")}-${String(cur.getDate()).padStart(2, "0")}`;
        const count = daysObj[k]?.tasks?.length || 0;
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = `hr-dot-cell ${count === 1 ? "lv1" : count === 2 ? "lv2" : count >= 3 ? "lv3" : ""} ${k === hrSelectedDateKey ? "is-selected" : ""}`;
        cell.onclick = () => selectReportDate(k);
        matrixGrid.appendChild(cell);
        cur.setDate(cur.getDate() + 1);
      }

      document.getElementById("hrMonthCalTitle").textContent = `${tStr(UZ_MONTHS[hrViewMonth])} ${hrViewYear} ${tStr("taqvimi")}`;
      document.getElementById("hrMonthCountBadge").textContent = `${monthTaskCompletions} ${tStr("vazifa")}`;
      calGrid.innerHTML = "";
      const firstDayOfMonth = new Date(hrViewYear, hrViewMonth, 1);
      const daysInMonth = new Date(hrViewYear, hrViewMonth + 1, 0).getDate();
      const leadingEmpty = (firstDayOfMonth.getDay() + 6) % 7;
      for (let e = 0; e < leadingEmpty; e++) {
        const em = document.createElement("div"); em.className = "hr-cal-empty"; calGrid.appendChild(em);
      }
      for (let d = 1; d <= daysInMonth; d++) {
        const dKey = `${hrViewYear}-${String(hrViewMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
        const hasTask = Boolean(daysObj[dKey]?.tasks?.length);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `hr-cal-day ${hasTask ? "has-task" : ""} ${dKey === now.dateKey ? "is-today" : ""} ${dKey === hrSelectedDateKey ? "is-selected" : ""}`;
        btn.innerHTML = `<span>${d}</span>${hasTask ? `<span class="hr-cal-dot"></span>` : ""}`;
        btn.onclick = () => selectReportDate(dKey);
        calGrid.appendChild(btn);
      }

      const habitsListEl = document.getElementById("hrHabitsList");
      if (habitsListEl) {
        const maxCount = Math.max(1, ...REPORT_HABITS.map(e => habitCounts[e.title] || 0));
        habitsListEl.innerHTML = REPORT_HABITS.map(ex => {
          const cnt = habitCounts[ex.title] || 0;
          const pct = Math.min(100, Math.round((cnt / maxCount) * 100));
          return `
            <div class="hr-habit-row">
              <div style="display:flex;align-items:center;gap:8px;">
                <span style="background:${ex.stickerBg};padding:4px 7px;border-radius:8px;font-size:15px;">${ex.icon}</span>
                <div>
                  <div style="font-size:13px;font-weight:800;">${tStr(ex.title)}</div>
                  <div style="font-size:11px;color:var(--muted);">${tStr(ex.category)}</div>
                </div>
              </div>
              <div style="text-align:right;">
                <div style="font-size:12px;font-weight:800;color:var(--accent);">${cnt} ${tStr("marta")}</div>
                <div class="hr-habit-meter-wrap"><div class="hr-habit-meter-fill" style="width:${cnt > 0 ? Math.max(12, pct) : 0}%;"></div></div>
              </div>
            </div>
          `;
        }).join("");
      }

      const selRec = daysObj[hrSelectedDateKey] || { tasks: [], logs: [] };
      const selTasks = selRec.tasks || [];
      detailPanel.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <b>📅 ${hrSelectedDateKey}</b>
          <span class="pill ${selTasks.length ? "ok" : "warn"}" style="margin:0;">${selTasks.length} ${tStr("vazifa")}</span>
        </div>
        <div class="hr-task-chips">
          ${REPORT_HABITS.map(ex => {
            const active = selTasks.includes(ex.title);
            return `<button type="button" class="tool-chip ${active ? "active" : ""}" onclick="toggleManualTaskOnSelectedDate('${ex.title.replace(/'/g, "\\'")}')">${active ? "✓" : "+"} ${ex.icon} ${tStr(ex.title)}</button>`;
          }).join("")}
        </div>
      `;
    }

    const ADMIN_EMAIL = "arabtili.ilmi@gmail.com";
    const FIREBASE_DB_URL = "https://arab-tili-platformasi-default-rtdb.firebaseio.com";
    const APP_ID = "arab_tili_platformasi_v1";
    const USERS_STORE = "manhaj_users_v4";
    const SESSION_STORE = "manhaj_session_v4";
    const THEME_STORE = "manhaj_theme_v4";
    const FONT_STORE = "manhaj_font_v4";
    const SCRIPT_STORE = "manhaj_script_v4";
    const ACCENT_STORE = "manhaj_accent_v4";
    const ERRORS_STORE = "manhaj_errors_v4";

    const THEMES = [
      { id: "sepia", name: "Sariq mutola (Kitob sahifasi)", desc: "Ko‘zni charchatmaydigan issiq kitobiy fon", bg: "#F6EED8", acc: "#14533B" },
      { id: "paper", name: "Yumshoq yalpiz", desc: "Tiniq o‘qish va mashqlar uchun", bg: "#EDF3F2", acc: "#0D6E7D" },
      { id: "white", name: "Toza oq", desc: "Klassik yorug‘ rejim", bg: "#F6F7FB", acc: "#2A45A8" },
      { id: "night", name: "Tungi (Deep Teal)", desc: "Qorong‘uda o‘qish uchun qulay", bg: "#0A1A1F", acc: "#3FC3CF" },
      { id: "graphite", name: "Grafit qora", desc: "Zamonaviy to‘q kulrang", bg: "#15171C", acc: "#8DA6FF" },
      { id: "contrast", name: "Yuqori kontrast", desc: "Maksimal tiniqlik", bg: "#FFFFFF", acc: "#005A66" }
    ];

    let navStack = [{ screen: "screenBooks", title: "KITOBLAR", sub: "Arab tili platformasi", tab: "navBooks" }];
    let currentScript = "latin";
    let pendingAuthEmail = "";

    function toTurkish(str) {
      if (!str || typeof str !== "string") return str;
      return str
        .replace(/O‘|O'|O`/g, "Ö").replace(/o‘|o'|o`/g, "ö")
        .replace(/G‘|G'|G`/g, "Ğ").replace(/g‘|g'|g`/g, "ğ")
        .replace(/Sh/g, "Ş").replace(/SH/g, "Ş").replace(/sh/g, "ş")
        .replace(/Ch/g, "Ç").replace(/CH/g, "Ç").replace(/ch/g, "ç")
        .replace(/Ng/g, "Ñ").replace(/NG/g, "Ñ").replace(/ng/g, "ñ")
        .replace(/’|'/g, "");
    }

    function toCyrillic(str) {
      if (!str || typeof str !== "string") return str;
      let s = str
        .replace(/O‘|O'|O`/g, "Ў").replace(/o‘|o'|o`/g, "ў")
        .replace(/G‘|G'|G`/g, "Ғ").replace(/g‘|g'|g`/g, "ғ")
        .replace(/Sh/g, "Ш").replace(/SH/g, "Ш").replace(/sh/g, "ш")
        .replace(/Ch/g, "Ч").replace(/CH/g, "Ч").replace(/ch/g, "ч")
        .replace(/Yo/g, "Ё").replace(/YO/g, "Ё").replace(/yo/g, "ё")
        .replace(/Yu/g, "Ю").replace(/YU/g, "Ю").replace(/yu/g, "ю")
        .replace(/Ya/g, "Я").replace(/YA/g, "Я").replace(/ya/g, "я")
        .replace(/Ye/g, "Е").replace(/YE/g, "Е").replace(/ye/g, "е")
        .replace(/’|'/g, "ъ");
      const map = {
        A:"А",B:"Б",D:"Д",E:"Э",F:"Ф",G:"Г",H:"Ҳ",I:"И",J:"Ж",K:"К",L:"Л",M:"М",
        N:"Н",O:"О",P:"П",Q:"Қ",R:"Р",S:"С",T:"Т",U:"У",V:"В",X:"Х",Y:"Й",Z:"З",
        a:"а",b:"б",d:"д",e:"е",f:"ф",g:"г",h:"ҳ",i:"и",j:"ж",k:"к",l:"л",m:"м",
        n:"н",o:"о",p:"п",q:"қ",r:"р",s:"с",t:"т",u:"у",v:"в",x:"х",y:"й",z:"з"
      };
      return s.replace(/[A-Za-z]/g, ch => map[ch] || ch);
    }

    const AR_LABELS = {
      booksTitle: "الْكُتُبُ",
      navBooks: "الْكُتُبُ",
      navErrors: "أَخْطَائِي",
      navReports: "التَّقَارِيرُ",
      navVideos: "الْفِيدْيُو",
      navSettings: "الْإِعْدَادَاتُ",
      navAuth: "الدُّخُولُ",
      errPill: "تَحْلِيلُ الْأَخْطَاءِ",
      errTitle: "أَخْطَائِي",
      errSub: "تَظْهَرُ هُنَا الْأَسْئِلَةُ الَّتِي أَخْطَأْتَ فِيهَا.",
      repPill: "التَّقَارِيرُ وَالْعَادَاتُ",
      repTitle: "التَّقَارِيرُ",
      repSub: "إِحْصَائِيَّاتُ التَّقَدُّمِ وَالْعَادَاتِ الْيَوْمِيَّةِ.",
      vidTitle: "دُرُوسُ الْفِيدْيُو",
      setPill: "الْإِعْدَادَاتُ",
      setTitle: "الْأَبْجَدِيَّةُ وَالْخُطُوطُ وَالْأَلْوَانُ",
      scriptLbl: "نَوْعُ الْأَبْجَدِيَّةِ:",
      fontLbl: "خَطَّانِ عَرَبِيَّانِ:",
      colorTitle: "🎨 لَوْنُ التَّمْيِيزِ",
      colorSub: "اخْتَرِ اللَّوْنَ الْمُنَاسِبَ",
      themeLbl: "الْخَلْفِيَّةُ وَالْمُطَالَعَةُ الصَّفْرَاءُ:"
    };

    function tStr(text) {
      if (currentScript === "turkish") return toTurkish(text);
      if (currentScript === "cyrillic") return toCyrillic(text);
      return text;
    }

    function setScript(mode) {
      currentScript = mode;
      localStorage.setItem(SCRIPT_STORE, mode);
      document.documentElement.setAttribute("data-script", mode);
      document.body.classList.toggle("ar-ui", mode === "arabic");
      ["latin", "turkish", "cyrillic", "arabic"].forEach(m => {
        const el = document.getElementById("sc-" + m);
        if (el) el.classList.toggle("active", m === mode);
      });
      document.querySelectorAll("[data-t]").forEach(el => {
        const key = el.getAttribute("data-t");
        if (!el.dataset.orig) el.dataset.orig = el.textContent;
        if (mode === "arabic" && AR_LABELS[key]) el.textContent = AR_LABELS[key];
        else el.textContent = tStr(el.dataset.orig);
      });
      renderTopWisdom();
      renderBooks();
      renderErrorsScreen();
      renderHabitReport();
      renderDialogList();
      renderVocabList();
      renderThemes();
      updateTopbar();
    }

    function readSavedErrors() {
      try { return JSON.parse(localStorage.getItem(ERRORS_STORE) || "[]"); } catch (e) { return []; }
    }
    function clearSavedErrors() {
      localStorage.setItem(ERRORS_STORE, "[]");
      updateErrorNavBadge();
      renderErrorsScreen();
    }
    function updateErrorNavBadge() {
      const count = readSavedErrors().length;
      const badge = document.getElementById("errNavBadge");
      if (!badge) return;
      badge.textContent = count;
      badge.classList.toggle("show", count > 0);
    }
    function renderErrorsScreen() {
      const wrap = document.getElementById("errorsListWrap");
      if (!wrap) return;
      const list = readSavedErrors();
      if (!list.length) {
        wrap.innerHTML = `<div class="card"><div class="vahda-sub">${tStr("Hozircha saqlangan xatolar yo‘q.")}</div></div>`;
        return;
      }
      wrap.innerHTML = list.map(err => `
        <div class="err-item-card">
          <div style="font-size:11.5px;font-weight:800;color:var(--accent);">📍 ${tStr(err.mashqTitle || "Podkast")}</div>
          <div style="font-size:14.5px;font-weight:700;margin:4px 0;">${tStr(err.question || "")}</div>
        </div>
      `).join("");
    }

    function readLocalUsers() {
      try { return JSON.parse(localStorage.getItem(USERS_STORE) || "[]"); } catch (e) { return []; }
    }
    function writeLocalUsers(list) { localStorage.setItem(USERS_STORE, JSON.stringify(list)); }
    function readSession() {
      try { return JSON.parse(localStorage.getItem(SESSION_STORE) || "null"); } catch (e) { return null; }
    }
    function writeSession(obj) {
      if (obj) localStorage.setItem(SESSION_STORE, JSON.stringify(obj));
      else localStorage.removeItem(SESSION_STORE);
      updateNavAuthLabel();
      updateSessionBanner();
    }
    async function fbRequest(path, method = "GET", body = null) {
      const url = `${FIREBASE_DB_URL}/${APP_ID}/${path}.json`;
      const opts = { method, headers: { "Content-Type": "application/json" } };
      if (body !== null) opts.body = JSON.stringify(body);
      const res = await fetch(url, opts);
      if (!res.ok) throw new Error("HTTP " + res.status);
      return await res.json();
    }
    function emailToKey(email) { return email.toLowerCase().replace(/[^a-z0-9]/g, "_"); }
    function normalizePhone(raw) {
      let d = String(raw || "").replace(/\D/g, "");
      if (d.startsWith("998") && d.length === 12) d = d.slice(3);
      return d;
    }

    function switchAuthMode(mode) {
      document.getElementById("tabRegBtn").classList.toggle("active", mode === "register");
      document.getElementById("tabLoginBtn").classList.toggle("active", mode === "login");
      document.getElementById("boxRegister").style.display = mode === "register" ? "block" : "none";
      document.getElementById("boxLogin").style.display = mode === "login" ? "block" : "none";
      document.getElementById("authCardTitle").textContent = tStr(mode === "register" ? "Ro‘yxatdan o‘tish" : "Kirish");
    }
    function showRegMsg(type, html) {
      const el = document.getElementById("regMessage");
      el.className = "msg-box " + type; el.innerHTML = html;
    }
    function showLoginMsg(type, html) {
      const el = document.getElementById("loginMessage");
      el.className = "msg-box " + type; el.innerHTML = html;
    }

    async function submitEmailRequest() {
      const name = document.getElementById("regNameInput").value.trim();
      const email = document.getElementById("regEmailInput").value.trim().toLowerCase();
      if (!name || !email.includes("@")) { showRegMsg("err", tStr("Ism va to‘g‘ri email manzilini kiriting.")); return; }
      if (email === ADMIN_EMAIL) {
        writeSession({ name: "Admin", email: ADMIN_EMAIL, role: "admin" });
        document.getElementById("adminPanelInline").style.display = "block";
        showRegMsg("ok", tStr("Admin paneli ochildi!"));
        syncAllSources(true);
        return;
      }
      const btn = document.getElementById("btnSubmitReq");
      btn.disabled = true; btn.textContent = tStr("Yuborilmoqda...");
      const now = new Date().toLocaleString();
      const key = emailToKey(email);
      let users = readLocalUsers();
      let existing = users.find(u => u.email === email);
      if (!existing) {
        existing = { name, email, phone: "", password: "", status: "pending", createdAt: now };
        users.unshift(existing);
      } else { existing.name = name; }
      writeLocalUsers(users);
      pendingAuthEmail = email;
      try {
        const remote = await fbRequest(`users/${key}`, "GET");
        if (remote && remote.status === "approved") {
          existing.status = "approved";
          existing.phone = remote.phone || existing.phone;
          existing.password = remote.password || existing.password;
          writeLocalUsers(users);
        } else {
          await fbRequest(`users/${key}`, "PUT", existing);
        }
      } catch (e) {}
      btn.disabled = false; btn.textContent = tStr("Ro‘yxatdan o‘tish");
      if (existing.status === "approved") {
        document.getElementById("phonePassSetupArea").style.display = "block";
        showRegMsg("ok", tStr("Ruxsat berilgan! Endi telefon raqam va parol o‘rnating."));
      } else {
        document.getElementById("phonePassSetupArea").style.display = "none";
        showRegMsg("warn", `⏳ <b>${email}</b> ${tStr("uchun so‘rov yuborildi. Admin ruxsat berguncha kuting.")}`);
      }
    }

    async function savePhoneAndEnter() {
      const email = pendingAuthEmail || document.getElementById("regEmailInput").value.trim().toLowerCase();
      const phone = normalizePhone(document.getElementById("setupPhoneInput").value);
      const pass = document.getElementById("setupPassInput").value.trim();
      if (phone.length < 7) { showRegMsg("err", tStr("Telefon raqamini to‘liq kiriting.")); return; }
      if (pass.length < 6) { showRegMsg("err", tStr("Parol kamida 6 ta belgidan iborat bo‘lsin.")); return; }
      let users = readLocalUsers();
      let u = users.find(x => x.email === email);
      if (!u) { showRegMsg("err", tStr("Avval email orqali ro‘yxatdan o‘ting.")); return; }
      u.phone = phone; u.password = pass;
      writeLocalUsers(users);
      try { await fbRequest(`users/${emailToKey(email)}`, "PATCH", { phone, password: pass }); } catch (e) {}
      writeSession({ name: u.name, email: u.email, phone: u.phone, role: "student" });
      showRegMsg("ok", tStr("Muvaffaqiyatli saqlandi!"));
      setTimeout(() => openMainTab("screenVideos"), 500);
    }

    async function loginAccount() {
      const idRaw = document.getElementById("loginIdInput").value.trim();
      const pass = document.getElementById("loginPassInput").value.trim();
      const lower = idRaw.toLowerCase();
      if (!idRaw || !pass) { showLoginMsg("err", tStr("Login va parolni kiriting.")); return; }
      if (lower === ADMIN_EMAIL && pass === "14533B") {
        writeSession({ name: "Admin", email: ADMIN_EMAIL, role: "admin" });
        document.getElementById("adminPanelInline").style.display = "block";
        showLoginMsg("ok", tStr("Admin sifatida kirdingiz!"));
        syncAllSources(true);
        return;
      }
      const normPhone = normalizePhone(idRaw);
      let users = readLocalUsers();
      try {
        const all = await fbRequest("users", "GET");
        if (all) { users = Object.values(all); writeLocalUsers(users); }
      } catch (e) {}
      const found = users.find(u => u.email === lower || (normPhone && normalizePhone(u.phone) === normPhone));
      if (!found) { showLoginMsg("err", tStr("Bunday foydalanuvchi topilmadi.")); return; }
      if (found.status !== "approved") { showLoginMsg("warn", tStr("Hisobingizga hali admin ruxsat bermagan.")); return; }
      if (found.password !== pass) { showLoginMsg("err", tStr("Parol noto‘g‘ri.")); return; }
      writeSession({ name: found.name, email: found.email, phone: found.phone, role: "student" });
      showLoginMsg("ok", `${tStr("Xush kelibsiz")}, <b>${found.name}</b>!`);
      setTimeout(() => openMainTab("screenVideos"), 500);
    }

    function logoutAll() {
      writeSession(null);
      document.getElementById("adminPanelInline").style.display = "none";
    }

    function updateNavAuthLabel() {
      const sess = readSession();
      const btn = document.getElementById("navAuth");
      if (!btn) return;
      const lbl = btn.querySelector("span:last-child");
      if (sess) lbl.textContent = sess.role === "admin" ? "Admin" : (sess.name.split(" ")[0] || tStr("Profil"));
      else lbl.textContent = currentScript === "arabic" ? AR_LABELS.navAuth : tStr("Kirish");
    }

    function updateSessionBanner() {
      const sess = readSession();
      const box = document.getElementById("sessionInfoBox");
      if (!box) return;
      if (!sess) { box.style.display = "none"; return; }
      box.style.display = "block";
      box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <span>✅ <b>${sess.name}</b> (${sess.email})</span>
        <button class="btn danger" style="padding:4px 9px;font-size:11.5px;" onclick="logoutAll()">${tStr("Chiqish")}</button>
      </div>`;
      if (sess.role === "admin") document.getElementById("adminPanelInline").style.display = "block";
    }

    async function syncAllSources() {
      const pill = document.getElementById("cloudStatusPill");
      try {
        const data = await fbRequest("users", "GET");
        const list = data ? Object.values(data) : [];
        writeLocalUsers(list);
        if (pill) { pill.className = "pill ok"; pill.textContent = `Firebase ulangan (${list.length})`; }
        renderAdminRequests(list);
      } catch (e) {
        if (pill) { pill.className = "pill warn"; pill.textContent = tStr("Lokal xotira rejimi"); }
        renderAdminRequests(readLocalUsers());
      }
    }

    function renderAdminRequests(list) {
      const wrap = document.getElementById("adminRequestsList");
      const cntEl = document.getElementById("pendingCount");
      if (!wrap) return;
      const pending = list.filter(u => u.status === "pending");
      if (cntEl) cntEl.textContent = pending.length;
      if (!list.length) { wrap.innerHTML = `<div class="vahda-sub">${tStr("Hozircha so‘rovlar yo‘q.")}</div>`; return; }
      wrap.innerHTML = list.map(u => `
        <div class="user-row">
          <div>
            <b>${u.name || "Foydalanuvchi"}</b> <span class="pill ${u.status === "approved" ? "ok" : "warn"}">${u.status === "approved" ? "Ruxsat berilgan" : "Kutilmoqda"}</span>
            <div style="font-size:12px;color:var(--muted);">${u.email}</div>
          </div>
          <div class="btn-row">
            ${u.status !== "approved" ? `<button class="btn" onclick="approveUser('${u.email}')">✓ Ruxsat berish</button>` : ""}
            <button class="btn danger" onclick="deleteUserReq('${u.email}')">✕</button>
          </div>
        </div>
      `).join("");
    }

    async function approveUser(email) {
      let users = readLocalUsers();
      const u = users.find(x => x.email === email);
      if (u) { u.status = "approved"; writeLocalUsers(users); }
      try { await fbRequest(`users/${emailToKey(email)}`, "PATCH", { status: "approved" }); } catch (e) {}
      syncAllSources();
    }
    async function deleteUserReq(email) {
      writeLocalUsers(readLocalUsers().filter(x => x.email !== email));
      try { await fbRequest(`users/${emailToKey(email)}`, "DELETE"); } catch (e) {}
      syncAllSources();
    }

    function applyTheme(id, save = false) {
      document.documentElement.setAttribute("data-theme", id);
      if (save) localStorage.setItem(THEME_STORE, id);
      renderThemes();
    }
    function applyFont(id, save = false) {
      document.documentElement.setAttribute("data-font", id);
      if (save) localStorage.setItem(FONT_STORE, id);
      ["amiri", "naskh"].forEach(f => {
        const el = document.getElementById("fn-" + f);
        if (el) el.classList.toggle("active", f === id);
      });
    }
    function setAccentColor(hex) {
      if (!hex) return;
      document.documentElement.style.setProperty("--accent", hex);
      document.documentElement.style.setProperty("--book-grad", `linear-gradient(135deg, ${hex} 0%, ${hex}DD 60%, #111827 100%)`);
      localStorage.setItem(ACCENT_STORE, hex);
      const picker = document.getElementById("customColorPicker");
      if (picker) picker.value = hex;
    }
    function renderThemes() {
      const wrap = document.getElementById("themeOptionsList");
      if (!wrap) return;
      const cur = document.documentElement.getAttribute("data-theme") || "sepia";
      wrap.innerHTML = THEMES.map(th => `
        <div class="theme-card ${cur === th.id ? "active" : ""}" onclick="applyTheme('${th.id}', true)">
          <div>
            <b>${tStr(th.name)}</b>
            <div style="font-size:11.5px;color:var(--muted);">${tStr(th.desc)}</div>
          </div>
          <div style="display:flex;gap:4px;">
            <span style="width:18px;height:18px;border-radius:50%;background:${th.bg};border:1px solid #888;"></span>
            <span style="width:18px;height:18px;border-radius:50%;background:${th.acc};"></span>
          </div>
        </div>
      `).join("");
    }

    function setActiveNav(navId) {
      document.querySelectorAll(".bnav-btn").forEach(b => b.classList.remove("active"));
      const el = document.getElementById(navId);
      if (el) el.classList.add("active");
    }

    function showScreen(screenId) {
      document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
      const sc = document.getElementById(screenId);
      if (sc) sc.classList.add("active");
      syncWisdomVisibility();
    }

    function updateTopbar() {
      const top = navStack[navStack.length - 1];
      document.getElementById("topTitle").textContent = currentScript === "arabic" && top.screen === "screenBooks"
        ? AR_LABELS.booksTitle : tStr(top.title);
      document.getElementById("topSub").textContent = tStr(top.sub);
      document.getElementById("backBtn").style.display = navStack.length > 1 ? "inline-block" : "none";
      setActiveNav(top.tab);
    }

    function goBack() {
      pausePodcastMedia();
      if (navStack.length <= 1) return;
      navStack.pop();
      const prev = navStack[navStack.length - 1];
      showScreen(prev.screen);
      updateTopbar();
    }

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
      const meta = map[screenId] || map.screenBooks;
      navStack = [{ screen: screenId, ...meta }];
      showScreen(screenId);
      updateTopbar();
      if (screenId === "screenErrors") renderErrorsScreen();
      if (screenId === "screenReports") renderHabitReport();
      if (screenId === "screenAuth") { updateSessionBanner(); syncAllSources(); }
    }

    (function initApp() {
      cycleTopWisdom(false);
      const savedTheme = localStorage.getItem(THEME_STORE) || "sepia";
      const savedFont = localStorage.getItem(FONT_STORE) || "amiri";
      const savedAccent = localStorage.getItem(ACCENT_STORE);
      const savedScript = localStorage.getItem(SCRIPT_STORE) || "latin";

      applyTheme(savedTheme, false);
      applyFont(savedFont, false);
      if (savedAccent) setAccentColor(savedAccent);

      loadPodcastsData();

      updateErrorNavBadge();
      updateNavAuthLabel();
      updateSessionBanner();
      setScript(savedScript);
      renderBooks();
      renderHabitReport();
      syncWisdomVisibility();
    })();


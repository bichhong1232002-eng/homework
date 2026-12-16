/* VoiceKit: chooses natural-sounding English voices, lets the learner pick voices + speed, remembers the choice. */
(function () {
  const KEY = "voice_prefs";
  const ok = "speechSynthesis" in window;
  /* 2026-12-16: the "🗣 Voice" button was removed (Ms. Hong's request), so learners always get the teacher's defaults; old saved choices are ignored. */
  const get = () => ({ v1: "", v2: "", rate: 0.9 });
  const set = p => { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} };
  let voices = [];
  const listeners = [];

  function rank(v) {
    const n = v.name; let s = 0;
    if (/natural|neural/i.test(n)) s += 120;
    if (/online/i.test(n)) s += 40;
    if (/premium|enhanced/i.test(n)) s += 100;
    if (/google/i.test(n)) s += 70;
    if (/\b(aria|jenny|guy|ava|andrew|emma|brian|michelle|samantha|allison|daniel|serena|libby|sonia|ryan)\b/i.test(n)) s += 25;
    if (/en[-_]US/i.test(v.lang)) s += 6; else if (/en[-_]GB/i.test(v.lang)) s += 5;
    if (/espeak|compact|eloquence|zarvox|whisper|bad news|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|wobble|albert|fred|junior|ralph|kathy/i.test(n)) s -= 200;
    return s;
  }
  function load() {
    if (!ok) return;
    voices = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang)).sort((a, b) => rank(b) - rank(a));
    listeners.forEach(f => f());
  }
  if (ok) { load(); speechSynthesis.onvoiceschanged = load; setTimeout(load, 500); setTimeout(load, 2000); }

  /* Teacher defaults (all lessons). Override in config.js with SITE_CONFIG.VOICES = {main:[...], second:[...]} */
  const CFGV = (window.SITE_CONFIG && window.SITE_CONFIG.VOICES) || {};
  const MAIN = (CFGV.main || ["Mark"]).concat(["Guy", "Andrew", "Brian", "Christopher", "Eric", "Roger", "Steffan", "David", "Alex", "Aaron", "Google UK English Male", "Daniel", "Arthur", "Tom", "Rishi", "Ryan"]);
  const SECOND = (CFGV.second || ["Zira"]).concat(["Jenny", "Aria", "Ava", "Emma", "Michelle", "Samantha", "Allison", "Susan", "Zoe", "Google US English", "Google UK English Female", "Sonia", "Libby", "Serena", "Karen", "Moira"]);
  const DEF_LABEL = [(CFGV.main || ["Mark"])[0], (CFGV.second || ["Zira"])[0]];
  function byName(n) { return n ? voices.find(v => v.name === n) : null; }
  /* Natural (neural / premium) voices first, then the rest of the list (e.g. Mark, Zira) as a fallback. */
  function byList(list, avoid) {
    for (const min of [100, -100]) {
      for (const key of list) {
        const re = new RegExp("(^|[^a-z])" + key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-z]|$)", "i");
        const v = voices.find(x => re.test(x.name) && x !== avoid && rank(x) > min);
        if (v) return v;
      }
    }
    return null;
  }
  function pick(n) {
    const p = get();
    const v1 = byName(p.v1) || byList(MAIN) || voices[0] || null;
    if (!n) return v1;
    return byName(p.v2) || byList(SECOND, v1) || voices.find(v => v !== v1 && rank(v) > -100) || v1;
  }

  /* ---------- pre-recorded natural voice clips (lessons/<id>/tts/, listed in window.TTS_CLIPS by tools/make_tts.py) ---------- */
  const ckey = (v, t) => v + "|" + String(t).trim().replace(/\s+/g, " ").toLowerCase();
  function clipFor(text, idx) {
    const C = window.TTS_CLIPS; if (!C) return null;
    const p = get(); if (idx ? p.v2 : p.v1) return null;          /* learner chose a browser voice → use it */
    return C[ckey(idx, text)] || C[ckey(idx ? 0 : 1, text)] || null;
  }
  let cq = [], cur = null;
  function stopClips() { cq = []; if (cur) { const a = cur; cur = null; const end = a._end; a._done = true; a.pause(); if (end) end(); } }
  function nextClip() {
    if (cur || !cq.length) return;
    const j = cq.shift(); const a = new Audio((window.ASSET_RESOLVE || (x => x))(j.src));
    cur = a; a.playbackRate = Math.max(0.5, Math.min(2, j.rate));
    const done = () => { if (a._done) return; a._done = true; if (cur === a) cur = null; if (j.opt.onend) j.opt.onend(); nextClip(); };
    a._end = () => { if (j.opt.onend) j.opt.onend(); };
    a.onended = done;
    a.onerror = () => { if (a._done) return; a._done = true; if (cur === a) cur = null; sayTTS(j.text, Object.assign({}, j.opt, { queue: true })); nextClip(); };
    if (j.opt.onstart) j.opt.onstart();
    a.play().catch(e => { if (e && e.name === "AbortError") return; a.onerror(); });
  }
  function stop() { stopClips(); if (ok) speechSynthesis.cancel(); }

  function say(text, opt) {
    opt = opt || {};
    const idx = opt.voice || 0; const src = clipFor(text, idx);
    if (src) {
      if (!opt.queue) stop();
      cq.push({ src, text, opt, rate: get().rate / 0.9 * (opt.slow ? 0.92 : 1) }); nextClip(); return;
    }
    if (!opt.queue) stopClips();
    sayTTS(text, opt);
  }
  function sayTTS(text, opt) {
    opt = opt || {};
    if (!ok) { (window.App && App.toast ? App.toast : alert)("Trình duyệt này không hỗ trợ đọc tiếng Anh. Hãy thử Chrome, Edge hoặc Safari."); return; }
    if (!opt.queue) speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const p = get(); const idx = opt.voice || 0;
    const v = pick(idx);
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-US";
    u.rate = p.rate * (opt.slow ? 0.92 : 1);
    if (idx && v && v === pick(0)) u.pitch = 1.25;
    if (opt.onend) u.onend = opt.onend; if (opt.onstart) u.onstart = opt.onstart;
    speechSynthesis.speak(u);
  }

  /* ---------- settings panel ---------- */
  function h(tag, attrs, kids) { const e = document.createElement(tag); for (const k in attrs || {}) { if (k.startsWith("on")) e.addEventListener(k.slice(2), attrs[k]); else e.setAttribute(k, attrs[k]); } (kids || []).forEach(c => e.append(c)); return e; }
  function tipText() {
    const ua = navigator.userAgent;
    if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && "ontouchend" in document)) return "iPhone/iPad: vào Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Anh, tải giọng có chữ \"Nâng cao\" hoặc \"Cao cấp\" (ví dụ Ava, Zoe), rồi mở lại trang.";
    if (/Android/i.test(ua)) return "Android: dùng Chrome. Nếu giọng chưa hay, vào Cài đặt → Hỗ trợ tiếp cận → Đầu ra chuyển văn bản sang lời nói → chọn \"Google\" và tải giọng tiếng Anh chất lượng cao.";
    if (/Edg\//.test(ua)) return "Microsoft Edge có sẵn giọng rất tự nhiên: chọn giọng có chữ \"Online (Natural)\", ví dụ Aria, Jenny, Ava (cần có mạng).";
    if (/Mac/.test(ua)) return "Mac: giọng hay nhất thường có chữ \"Premium\" hoặc \"Enhanced\". Có thể tải thêm trong Cài đặt hệ thống → Trợ năng → Nội dung được đọc. Trên máy tính, trình duyệt Microsoft Edge có các giọng \"Natural\" rất tự nhiên.";
    return "Mẹo: trình duyệt Microsoft Edge có các giọng \"Online (Natural)\" rất tự nhiên (Aria, Jenny, Ava). Chrome có giọng \"Google US English\".";
  }
  function mount() {
    if (document.getElementById("vk-btn")) return;
    const st = h("style"); st.textContent = "#vk-btn{position:fixed;right:14px;bottom:14px;z-index:60;border-radius:999px;background:#5b3fc4;color:#fff;border:none;padding:12px 16px;font:600 15px system-ui,sans-serif;box-shadow:0 4px 14px rgba(60,40,140,.3);min-height:48px;cursor:pointer}#vk-panel{position:fixed;right:14px;bottom:72px;z-index:61;width:min(360px,calc(100vw - 28px));background:#fff;border-radius:18px;border:2px solid #e3dcff;box-shadow:0 10px 30px rgba(60,40,140,.2);padding:14px 16px;font:16px system-ui,sans-serif;color:#2f2d3a;display:none}#vk-panel h3{margin:0 0 8px;font-size:17px;color:#4b3aa8}#vk-panel label{display:block;font-size:14px;font-weight:600;margin:10px 0 4px;color:#5f5b6e}#vk-panel select{width:100%;font:inherit;padding:9px;border-radius:10px;border:2px solid #d8cfe8;background:#fff}#vk-panel input[type=range]{width:100%;accent-color:#5b3fc4}#vk-panel .vk-row{display:flex;gap:8px;margin-top:12px}#vk-panel .vk-row button{flex:1;font:inherit;border-radius:12px;border:2px solid #d8cfe8;background:#f6f3fc;padding:9px;min-height:44px;cursor:pointer}#vk-panel .vk-tip{font-size:13.5px;color:#5f5b6e;background:#fff3b8;border-radius:10px;padding:8px 10px;margin-top:10px}#vk-panel .vk-none{color:#9c1c2b;font-size:14px}";
    document.head.append(st);
    const btn = h("button", { id: "vk-btn", type: "button", "aria-expanded": "false", "aria-controls": "vk-panel" }, ["🗣 Voice"]);
    const panel = h("div", { id: "vk-panel", role: "dialog", "aria-label": "Chọn giọng đọc" });
    const s1 = h("select", { "aria-label": "Giọng chính" }), s2 = h("select", { "aria-label": "Giọng thứ hai" });
    const rate = h("input", { type: "range", min: "0.6", max: "1.2", step: "0.05", "aria-label": "Tốc độ đọc" });
    const rl = h("span");
    const none = h("div", { class: "vk-none" });
    function fill() {
      const p = get();
      [s1, s2].forEach((s, i) => {
        s.innerHTML = "";
        s.append(h("option", { value: "" }, [window.TTS_CLIPS ? "Mặc định: giọng ghi âm tự nhiên (" + ["Andrew", "Ava"][i] + ") ⭐" : "Mặc định của giáo viên (" + DEF_LABEL[i] + (pick(i) && !new RegExp(DEF_LABEL[i], "i").test(pick(i).name) ? " · máy này không có, dùng " + pick(i).name.replace(/^Microsoft /, "").split(" - ")[0] : "") + ")"]));
        voices.forEach(v => { const o = h("option", { value: v.name }, [v.name.replace(/^Microsoft /, "") + " · " + v.lang + (rank(v) >= 100 ? " ⭐" : "")]); s.append(o); });
        s.value = (i ? p.v2 : p.v1) || "";
      });
      rate.value = p.rate; rl.textContent = " (" + Math.round(p.rate * 100) + "%)";
      none.textContent = !ok ? "Trình duyệt này không hỗ trợ đọc." : voices.length ? "" : "Máy chưa có giọng tiếng Anh nào, hoặc giọng đang tải. Hãy thử lại sau vài giây.";
    }
    s1.addEventListener("change", () => { const p = get(); p.v1 = s1.value; set(p); say("Hi! How much is this jacket?"); });
    s2.addEventListener("change", () => { const p = get(); p.v2 = s2.value; set(p); say("It's only three hundred thousand dong.", { voice: 1 }); });
    rate.addEventListener("input", () => { const p = get(); p.rate = parseFloat(rate.value); set(p); rl.textContent = " (" + Math.round(p.rate * 100) + "%)"; });
    const test = h("button", { type: "button", onclick: () => { say("Hi! Can I help you?"); say("Yes, please. I'm looking for a warm jacket.", { queue: true, voice: 1 }); } }, ["▶ Test"]);
    const close = h("button", { type: "button", onclick: () => toggle(false) }, ["Close"]);
    panel.append(h("h3", {}, ["🗣 Chọn giọng đọc"]), none, h("label", {}, ["Giọng chính"]), s1, h("label", {}, ["Giọng thứ hai (người thứ hai trong hội thoại)"]), s2,
      h("label", {}, ["Tốc độ", rl]), rate, h("div", { class: "vk-row" }, [test, close]), h("div", { class: "vk-tip" }, ["⭐ = giọng tự nhiên. " + tipText()]));
    function toggle(open) { panel.style.display = open ? "block" : "none"; btn.setAttribute("aria-expanded", open ? "true" : "false"); if (open) fill(); }
    btn.addEventListener("click", () => toggle(panel.style.display !== "block"));
    listeners.push(() => { if (panel.style.display === "block") fill(); });
    document.body.append(btn, panel);
  }
  /* Voice picker button disabled (her request 2026-12-16). To bring it back, restore: if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount(); */

  window.VoiceKit = { say, stop, voices: () => voices, rank };
})();

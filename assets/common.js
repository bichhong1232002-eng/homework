/* Shared helpers: DOM, speech, student identity, backend (Google Apps Script), lesson loading. */
(function () {
  const CFG = window.SITE_CONFIG || {};

  function el(tag, attrs, ...kids) {
    const e = document.createElement(tag); attrs = attrs || {};
    for (const k in attrs) {
      const v = attrs[k]; if (v == null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? "" : v);
    }
    kids.flat().forEach(c => { if (c != null && c !== false) e.append(c instanceof Node ? c : document.createTextNode(c)); });
    return e;
  }
  function toast(m, ms) {
    let t = document.getElementById("toast");
    if (!t) { t = el("div", { id: "toast", class: "toast", role: "status" }); document.body.append(t); }
    t.textContent = m; t.style.display = "block"; clearTimeout(t._h); t._h = setTimeout(() => (t.style.display = "none"), ms || 2600);
  }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---- speech (VoiceKit in assets/voice.js) ---- */
  const say = (text, opt) => window.VoiceKit ? VoiceKit.say(text, opt) : null;
  const spk = (text, label) => el("button", { class: "spk", type: "button", "aria-label": "Nghe: " + (label || text), title: "Nghe phát âm", onclick: e => { e.stopPropagation(); say(text); } }, "🔊");

  /* ---- student ---- */
  const student = {
    get() { return store.get("student", { name: "", cls: "" }); },
    set(s) { store.set("student", s); }
  };
  function studentBox(onChange) {
    const s = student.get();
    const n = el("input", { type: "text", placeholder: "✏️ Full name", "aria-label": "Full name", value: s.name || "" });
    const c = el("input", { type: "text", placeholder: "Class (e.g. Giao Tiếp A1 - 14)", "aria-label": "Class", value: s.cls || "" });
    const up = () => { student.set({ name: n.value.trim(), cls: c.value.trim() }); onChange && onChange(); };
    n.addEventListener("input", up); c.addEventListener("input", up);
    return el("div", { class: "studentbox" }, n, c);
  }

  /* ---- backend ---- */
  const hasBackend = () => !!(CFG.APPS_SCRIPT_URL && /^https:\/\//.test(CFG.APPS_SCRIPT_URL));
  async function apiGet(action) {
    const r = await fetch(CFG.APPS_SCRIPT_URL + "?action=" + encodeURIComponent(action), { method: "GET" });
    return r.json();
  }
  async function apiPost(body) {
    const r = await fetch(CFG.APPS_SCRIPT_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) });
    return r.json();
  }
  /* Visibility map {id:{lecture:bool, homework:bool}} */
  async function getVisibility() {
    const local = {}; (window.LESSONS || []).forEach(l => (local[l.id] = { lecture: !!l.shareLecture, homework: !!l.shareHomework }));
    if (!hasBackend()) return { map: local, source: "local" };
    const cached = store.get("vis_cache", null);
    try {
      const res = await apiGet("visible");
      if (res && res.ok) { store.set("vis_cache", res.lessons); return { map: res.lessons, source: "sheet" }; }
      throw new Error(res && res.error);
    } catch (e) {
      if (cached) return { map: cached, source: "cache" };
      return { map: {}, source: "error" };
    }
  }

  /* ---- lesson loading ---- */
  function loadScript(src) {
    return new Promise((ok, bad) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => bad(new Error("Không tải được " + src)); document.head.append(s); });
  }
  window.LESSON_DATA = window.LESSON_DATA || {};
  async function loadLesson(id) {
    if (!window.LESSON_DATA[id]) await loadScript("lessons/" + encodeURIComponent(id) + "/data.js");
    const d = window.LESSON_DATA[id]; if (!d) throw new Error("Bài " + id + " chưa có dữ liệu.");
    d.base = "lessons/" + id + "/"; return d;
  }
  const param = k => new URLSearchParams(location.search).get(k);

  function topbar(right) {
    if (window.STANDALONE) { document.body.classList.add("no-topbar"); setTimeout(heroLogo, 0); return el("span"); }
    setTimeout(heroLogo, 0);
    return el("div", { class: "topbar" }, el("div", { class: "in" },
      el("a", { class: "home", href: "index.html", "aria-label": "Trang chủ", title: "Trang chủ", style: "font-size:24px;text-decoration:none" }, "🏠"),
      right || null));
  }
  /* Logo sits in the title box, to the right of the title */
  function heroLogo() {
    const hero = document.querySelector(".hero"); if (!hero || hero.querySelector(".hero-logo")) return;
    const img = el("img", { class: "logo hero-logo", src: window.SITE_LOGO || "assets/logo.png", alt: (CFG.TEACHER_NAME || "") + " English" });
    const first = hero.firstElementChild; if (first) first.after(img); else hero.append(img);
  }
  /* "Homework Lesson 19: Clothes and Shopping" */
  const hwTitle = title => "Homework " + title;

  window.App = { hwTitle, CFG, el, toast, shuffle, store, say, spk, student, studentBox, hasBackend, apiGet, apiPost, getVisibility, loadLesson, param, topbar };
})();

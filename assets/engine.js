/* Homework engine: renders parts/blocks/items from lesson data, scores, saves, exports and submits. */
(function () {
  const { el, toast, shuffle, store, say, spk, student, hasBackend, apiPost } = window.App;

  const EXP = [["i'm","i am"],["it's","it is"],["they're","they are"],["you're","you are"],["don't","do not"],["doesn't","does not"],["can't","cannot"],["i'll","i will"],["i've","i have"],["isn't","is not"],["aren't","are not"],["what's","what is"],["here's","here is"],["that's","that is"],["where's","where is"],["i'd","i would"]];
  function norm(s) { s = (s || "").toLowerCase().replace(/[’‘`]/g, "'"); EXP.forEach(([a, b]) => { s = s.split(a).join(b); }); return s.replace(/t-shirt/g, "tshirt").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim(); }
  function feedback(box, ok, msg) { box.innerHTML = ""; box.append(el("div", { class: "fb " + (ok ? "ok" : "bad") }, ok ? "✔ Chính xác! " : "✘ Chưa đúng. ", msg)); }
  const SCORED = ["mcq", "type", "order", "scramble", "err"];
  const RES = p => (window.ASSET_RESOLVE ? window.ASSET_RESOLVE(p) : p);
  const viLine = vi => (vi ? el("small", { class: "vi-sub" }, vi) : null);
  const GENQ = {
    match: ["Match the pictures with the words.", "Nối hình với từ."],
    scramble: ["Put the letters in the correct order.", "Sắp xếp các chữ cái thành từ đúng."],
    order: ["Put the words in order to make a sentence.", "Ghép các từ thành câu hoàn chỉnh."],
    err: ["Tap the wrong word.", "Bấm vào từ sai."],
    free: ["Write your answer here:", "Viết bài của bạn:"]
  };

  /* ---- recordings: kept in IndexedDB so they survive a page reload ---- */
  const RecDB = (function () {
    let dbp = null; const mem = {};
    function open() {
      if (dbp) return dbp;
      dbp = new Promise(res => {
        try { const r = indexedDB.open("homework_recordings", 1); r.onupgradeneeded = () => r.result.createObjectStore("rec"); r.onsuccess = () => res(r.result); r.onerror = () => res(null); }
        catch (e) { res(null); }
      });
      return dbp;
    }
    async function tx(mode, fn) { const db = await open(); if (!db) return fn(null); return new Promise(res => { const s = db.transaction("rec", mode).objectStore("rec"); const r = fn(s); if (r && "onsuccess" in r) { r.onsuccess = () => res(r.result); r.onerror = () => res(undefined); } else res(undefined); }); }
    return {
      async put(k, v) { mem[k] = v; await tx("readwrite", s => s && s.put(v, k)); },
      async get(k) { if (mem[k]) return mem[k]; const v = await tx("readonly", s => s && s.get(k)); if (v) mem[k] = v; return v; },
      async del(k) { delete mem[k]; await tx("readwrite", s => s && s.delete(k)); }
    };
  })();
  function pickMime() {
    if (!window.MediaRecorder) return "";
    const list = ["audio/webm;codecs=opus", "audio/mp4", "audio/webm", "audio/ogg;codecs=opus", "audio/aac"];
    for (const m of list) { try { if (MediaRecorder.isTypeSupported(m)) return m; } catch (e) {} }
    return "";
  }
  const extOf = m => (/mp4|aac/.test(m) ? "m4a" : /ogg/.test(m) ? "ogg" : "webm");
  const blobToB64 = b => new Promise(res => { const r = new FileReader(); r.onload = () => res(String(r.result).split(",")[1] || ""); r.readAsDataURL(b); });
  const fmtTime = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  const MAX_SEC = 120;

  function mount(root, opt) {
    const L = opt.lesson || {};
    const IMG = n => RES(n && n.indexOf("/") >= 0 ? n : (L.base || "") + "img/" + n + (/\.\w{2,4}$/.test(n) ? "" : ".jpg"));
    const KEY = opt.key;
    let R = store.get(KEY, {});
    const save = () => store.set(KEY, R);
    let QN = 0;
    const qhead = (txt, extra, vi) => el("div", { class: "qtext" }, el("span", { class: "qn" }, String(++QN)), (txt || extra || vi) ? el("span", { class: "qwords" }, txt || null, extra ? [txt ? " " : null, extra] : null, viLine(vi)) : null);
    const vocab = L.vocab || [];

    /* ---------- item renderers ---------- */
    function rMCQ(it, box) {
      const fb = el("div"); const wrap = el("div", { class: "q" + (it.who ? " chatq" : "") });
      if (it.who) wrap.append(el("div", { class: "bub l" }, el("b", {}, it.who), it.line, viLine(it.linevi)));
      if (it.img) wrap.append(el("img", { class: "qimg", src: IMG(it.img), alt: "Hình minh họa", loading: "lazy" }));
      wrap.append(qhead(it.q, it.say ? spk(it.say) : null, it.qvi));
      const opts = el("div", { class: "opts" + (it.compact ? " compact" : "") });
      const btns = it.o.map((o, i) => el("button", { class: "opt", type: "button", onclick: () => pick(i) }, o));
      const paint = sel => btns.forEach((b, i) => { b.disabled = true; if (i === it.a) b.classList.add("right"); else if (i === sel) b.classList.add("wrong"); });
      const msg = ok => feedback(fb, ok, ok ? (it.e || "") : "Đáp án: " + it.o[it.a] + ". " + (it.e || ""));
      function pick(i) { if (R[it.id]) return; const ok = i === it.a; R[it.id] = { ok, v: it.o[i] }; save(); paint(i); msg(ok); update(); }
      opts.append(...btns); wrap.append(opts, fb); box.append(wrap);
      if (R[it.id]) { paint(it.o.indexOf(R[it.id].v)); msg(R[it.id].ok); }
    }
    function rType(it, box) {
      const inp = el("input", { type: "text", "aria-label": "Câu trả lời", autocomplete: "off", autocapitalize: "off", spellcheck: "false" });
      const fb = el("div"); const chk = el("button", { class: "btn-main", type: "button", onclick: () => go() }, "Check");
      const ht = el("div", { class: "hint", style: "display:none" }, "💡 " + (it.hint || ""));
      const hb = it.hint ? el("button", { class: "btn-soft", type: "button", onclick: () => (ht.style.display = "block") }, "💡 Hint") : null;
      function lock(v, ok) { inp.value = v; inp.disabled = true; chk.disabled = true; if (hb) hb.disabled = true; feedback(fb, ok, ok ? (it.e || "") : "Đáp án: " + it.ans[0] + ". " + (it.e || "")); }
      function go() { if (R[it.id]) return; const v = inp.value.trim(); if (!v) { toast("Hãy nhập câu trả lời trước nhé."); return; } const ok = it.ans.some(a => norm(a) === norm(v)); R[it.id] = { ok, v }; save(); lock(v, ok); update(); }
      inp.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
      box.append(el("div", { class: "q" }, qhead(it.q, it.say ? spk(it.say) : null, it.qvi), el("div", { class: "row" }, inp, chk, hb), ht, fb));
      if (R[it.id]) lock(R[it.id].v, R[it.id].ok);
    }
    /* cloze: a whole passage (or dialogue) with many gaps. text = lines separated by \n, gaps written {{answer|alt answer}} */
    function clozeGaps(it) { const out = []; String(it.text).replace(/\{\{([^}]*)\}\}/g, (m, s) => { out.push(s.split("|")); return m; }); return out; }
    function rCloze(it, box) {
      const gaps = []; const wrap = el("div", { class: "cloze", style: "line-height:2.2;font-size:17px" });
      it.text.split("\n").forEach(line => {
        const p = el("p", { style: "margin:4px 0" });
        const sp = line.match(/^([A-Za-z ]{2,14}:)\s*(.*)$/); if (sp) { p.append(el("b", {}, sp[1] + " ")); line = sp[2]; }
        line.split(/\{\{([^}]*)\}\}/).forEach((s, i) => {
          if (i % 2 === 0) { if (s) p.append(s); return; }
          const ans = s.split("|"); const inp = el("input", { type: "text", "aria-label": "Gap " + (gaps.length + 1), autocomplete: "off", autocapitalize: "off", spellcheck: "false", style: "display:inline-block;width:" + Math.max(6, ans[0].length + 2) + "ch;min-width:64px;max-width:100%;padding:1px 6px;margin:0 3px;font-size:16px;text-align:center;border:1.5px solid #8a8fa3;border-radius:8px;background:#fff" });
          const note = el("span", { style: "font-size:14px;font-weight:700;color:#b3261e" });
          gaps.push({ ans, inp, note }); p.append(inp, note);
        });
        wrap.append(p);
      });
      const ids = gaps.map((_, i) => it.id + "_" + i); const fb = el("div");
      const chk = el("button", { class: "btn-main", type: "button", onclick: () => go() }, "Check");
      const hb = el("button", { class: "btn-soft", type: "button", onclick: () => { gaps.forEach(g => { if (!g.inp.disabled && !g.inp.value) g.inp.placeholder = g.ans[0].charAt(0) + "…"; }); hb.disabled = true; } }, "💡 Hint");
      function lock() {
        gaps.forEach((g, i) => { const r = R[ids[i]]; g.inp.value = r.v; g.inp.disabled = true; g.inp.style.borderColor = r.ok ? "#2e8b57" : "#b3261e"; g.inp.style.background = r.ok ? "#e6f6ec" : "#fdecea"; if (!r.ok) g.note.textContent = " → " + g.ans[0] + " "; });
        chk.disabled = true; hb.disabled = true;
        const n = ids.filter(x => R[x].ok).length;
        feedback(fb, n === ids.length, "Đúng " + n + "/" + ids.length + " chỗ trống. " + (it.e || ""));
      }
      function go() {
        if (R[ids[0]]) return;
        if (!gaps.some(g => g.inp.value.trim())) { toast("Hãy nghe và điền các chỗ trống trước nhé."); return; }
        gaps.forEach((g, i) => { const v = g.inp.value.trim(); R[ids[i]] = { ok: !!v && g.ans.some(a => norm(a) === norm(v)), v }; });
        save(); lock(); update();
      }
      box.append(el("div", { class: "q" }, wrap, el("div", { class: "row" }, chk, hb), fb));
      if (R[ids[0]]) lock();
    }
    function rTiles(it, box, tokens, answer, joiner, isLetter, title) {
      const pool = el("div", { class: "chips pool" }); const area = el("div", { class: "chips" }); const fb = el("div");
      const chk = el("button", { class: "btn-main", type: "button", onclick: () => go() }, "Check");
      const clr = el("button", { class: "btn-soft", type: "button", onclick: () => { if (!R[it.id]) { placed = []; draw(); } } }, "Clear");
      let order = shuffle(tokens.map((_, i) => i)); let n = 0;
      while (order.map(i => tokens[i]).join(joiner) === answer && n++ < 10) order = shuffle(order);
      let placed = [];
      const cls = "chip" + (isLetter ? " letter" : "");
      function draw() {
        pool.innerHTML = ""; area.innerHTML = "";
        order.forEach(i => { if (!placed.includes(i)) pool.append(el("button", { class: cls, type: "button", onclick: () => { placed.push(i); draw(); } }, tokens[i])); });
        placed.forEach(i => area.append(el("button", { class: cls, type: "button", onclick: () => { placed = placed.filter(x => x !== i); draw(); } }, tokens[i])));
      }
      function go() {
        if (R[it.id]) return;
        if (placed.length !== tokens.length) { toast("Hãy dùng hết các " + (isLetter ? "chữ cái" : "từ") + " trước khi kiểm tra."); return; }
        const v = placed.map(i => tokens[i]).join(joiner); const ok = norm(v) === norm(answer);
        R[it.id] = { ok, v }; save(); lock(v, ok); update();
      }
      function lock(v, ok) {
        pool.remove(); area.innerHTML = ""; area.append(el("span", { class: cls, style: "cursor:default" }, v)); chk.disabled = true; clr.disabled = true;
        feedback(fb, ok, ok ? (it.e || "") + " " : "Đáp án: " + answer + ". " + (it.e || "")); if (isLetter) fb.firstChild.append(" ", spk(answer));
      }
      const q = el("div", { class: "q" });
      if (it.img) q.append(el("img", { class: "qimg", src: IMG(it.img), alt: "Hình gợi ý", loading: "lazy" }));
      q.append(it._np ? qhead("") : qhead(title[0], null, title[1]), area, pool, el("div", { class: "row" }, chk, clr), fb); box.append(q);
      if (R[it.id]) lock(R[it.id].v, R[it.id].ok); else draw();
    }
    const rOrder = (it, box) => rTiles(it, box, it.w, it.ans, " ", false, GENQ.order);
    function rScramble(it, box) {
      const v = vocab.find(x => x.img === it.img);
      if (!it.e && v) it.e = v.w.split(" /")[0] + " = " + v.vi + ".";
      rTiles(it, box, it.word.split(""), it.word, "", true, GENQ.scramble);
    }
    function rMatch(it, box) {
      const left = el("div", { class: "mcol" }), right = el("div", { class: "mcol" }); const fb = el("div");
      let sel = null; const Lb = {}, Rb = {}; const ids = it.pairs.map((_, i) => it.id + "_" + i);
      const imgOf = w => { const v = vocab.find(x => x.w.split(" /")[0] === w); return v ? v.img : w; };
      it.pairs.forEach((p, i) => {
        const b = el("button", { class: "mpic", type: "button", "aria-label": "Picture " + (i + 1), onclick: () => { if (R[ids[i]]) return; Object.values(Lb).forEach(x => x.classList.remove("sel")); sel = i; b.classList.add("sel"); } },
          ...(it.left ? [el("span", { class: "note", style: "font-weight:600;font-size:17px;padding:8px 12px" }, it.left[i])] : [el("img", { src: IMG(imgOf(p)), alt: "", loading: "lazy" }), el("span", { class: "note" }, "Picture " + (i + 1))]));
        Lb[i] = b; left.append(b);
      });
      shuffle(it.pairs.map((_, i) => i)).forEach(i => { const b = el("button", { class: "mword", type: "button", onclick: () => tryM(i, b) }, it.pairs[i]); Rb[i] = b; right.append(b); });
      function done(i) { Lb[i].classList.remove("sel"); Lb[i].classList.add("matched"); Rb[i].classList.add("matched"); Lb[i].disabled = true; Rb[i].disabled = true; Lb[i].querySelector("span").textContent = "✔ " + (it.left ? it.left[i] : it.pairs[i]); }
      function tryM(i, b) {
        if (sel === null) { toast(it.left ? "Hãy bấm vào một câu ở cột trái trước." : "Hãy bấm vào một hình (Picture) ở cột trái trước."); return; }
        if (i === sel) { if (!R[ids[i]]) R[ids[i]] = { ok: !Lb[i]._miss, v: it.pairs[i] }; save(); done(i); say(it.pairs[i]); sel = null; update(); check(); }
        else { Lb[sel]._miss = true; b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 400); fb.innerHTML = ""; fb.append(el("div", { class: "fb bad" }, "✘ Chưa đúng, thử lại nhé! (Picture này sẽ không được tính điểm)")); }
      }
      function check() { if (ids.every(x => R[x])) { fb.innerHTML = ""; fb.append(el("div", { class: "fb ok" }, "🎉 Hoàn thành! Đúng ngay lần đầu: " + ids.filter(x => R[x].ok).length + "/" + ids.length + ".")); } }
      box.append(el("div", { class: "q" }, it.left ? null : qhead(GENQ.match[0], null, GENQ.match[1]), el("div", { class: "match" }, left, right), fb));
      it.pairs.forEach((_, i) => { if (R[ids[i]]) done(i); }); check();
    }
    function rSort(it, box) {
      if (!document.getElementById("sort-css")) { const st = document.createElement("style"); st.id = "sort-css"; st.textContent =
        ".sortbank{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;padding:16px;margin:10px 0;border:3px solid #ff8fab;border-radius:18px;background:linear-gradient(135deg,#fff3c4,#ffe0ec);box-shadow:0 6px 18px rgba(255,120,150,.28);min-height:64px}" +
        ".sortbank .sw,.sortcol .sw{padding:8px 14px;border-radius:12px;border:2px solid #d8cfe8;background:#fff;font-size:17px;font-weight:700;cursor:grab;user-select:none;touch-action:none}" +
        ".sortbank .sw.sel{outline:3px solid #6b4ad6;background:#efe9ff}.sortcols{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}" +
        ".sortcol{border:2px dashed #b9a9e0;border-radius:14px;background:#faf8ff;padding:8px;min-height:150px;display:flex;flex-direction:column;gap:6px;align-items:stretch}" +
        ".sortcol h4{margin:0 0 4px;text-align:center;font-size:16px;color:#4b3a8f}.sortcol.over{background:#efe9ff;border-color:#6b4ad6}" +
        ".sortcol .sw{background:#e6f6ec;border-color:#2e8b57;cursor:default;text-align:center}.sw.shake{animation:shk .4s}" +
        "@media(max-width:560px){.sortcols{gap:6px}.sortcol{padding:5px}.sortbank .sw,.sortcol .sw{font-size:15px;padding:6px 8px}}";
        document.head.appendChild(st); }
      const fb = el("div"); const ids = it.words.map((_, i) => it.id + "_" + i); let sel = null; const W = {};
      const bank = el("div", { class: "sortbank" }); const cols = el("div", { class: "sortcols" }); const C = [];
      function place(i, c) {
        const x = it.words[i];
        if (x.c === c) { if (!R[ids[i]]) R[ids[i]] = { ok: !W[i]._miss, v: it.cols[c] }; save(); finish(i, c); say(x.w); update(); check(); }
        else { W[i]._miss = true; W[i].classList.add("shake"); setTimeout(() => W[i].classList.remove("shake"), 400); fb.innerHTML = ""; fb.append(el("div", { class: "fb bad" }, "✘ Chưa đúng, thử lại nhé! (Từ này sẽ không được tính điểm)")); }
      }
      function finish(i, c) { const b = W[i]; b.draggable = false; b.classList.remove("sel"); b.onclick = null; C[c].append(b); if (sel === i) sel = null; }
      it.cols.forEach((name, c) => {
        const col = el("div", { class: "sortcol" }, el("h4", {}, name)); C.push(col);
        col.addEventListener("dragover", e => { e.preventDefault(); col.classList.add("over"); }); col.addEventListener("dragleave", () => col.classList.remove("over"));
        col.addEventListener("drop", e => { e.preventDefault(); col.classList.remove("over"); const i = +e.dataTransfer.getData("text/plain"); if (!isNaN(i) && !R[ids[i]]) place(i, c); });
        col.addEventListener("click", () => { if (sel !== null && !R[ids[sel]]) place(sel, c); });
        cols.append(col);
      });
      shuffle(it.words.map((_, i) => i)).forEach(i => {
        const b = el("button", { class: "sw", type: "button", draggable: "true" }, it.words[i].w); W[i] = b;
        b.addEventListener("dragstart", e => { e.dataTransfer.setData("text/plain", String(i)); });
        b.onclick = e => { e.stopPropagation(); Object.values(W).forEach(x => x.classList.remove("sel")); sel = i; b.classList.add("sel"); };
        bank.append(b);
      });
      function check() { if (ids.every(x => R[x])) { fb.innerHTML = ""; fb.append(el("div", { class: "fb ok" }, "🎉 Hoàn thành! Đúng ngay lần đầu: " + ids.filter(x => R[x].ok).length + "/" + ids.length + ".")); } }
      box.append(el("div", { class: "q" }, bank, cols, fb));
      it.words.forEach((x, i) => { if (R[ids[i]]) finish(i, x.c); }); check();
    }
    function rErr(it, box) {
      const words = it.s.split(" "); const fb = el("div");
      const btns = words.map((w, i) => el("button", { class: "wbtn", type: "button", onclick: () => pick(i) }, w));
      const paint = s => btns.forEach((b, i) => { b.disabled = true; if (i === it.bad) b.classList.add("right"); else if (i === s) b.classList.add("wrong"); });
      const msg = ok => { feedback(fb, ok, "Câu đúng: " + it.fix + " (" + it.e + ")"); fb.firstChild.append(" ", spk(it.fix)); };
      function pick(i) { if (R[it.id]) return; const ok = i === it.bad; R[it.id] = { ok, v: words[i] }; save(); paint(i); msg(ok); update(); }
      box.append(el("div", { class: "q" }, it._np ? qhead("") : qhead(GENQ.err[0], null, GENQ.err[1]), el("div", { class: "sent" }, btns), fb));
      if (R[it.id]) { paint(words.indexOf(R[it.id].v)); msg(R[it.id].ok); }
    }
    function rFree(it, box) {
      const k = "free_" + it.id; const ta = el("textarea", { placeholder: "Viết bài của bạn ở đây…", "aria-label": it.q || "Bài viết" }); ta.value = R[k] || "";
      const cnt = el("span", { class: "note" }); const upd = () => (cnt.textContent = (ta.value.trim().match(/\S+/g) || []).length + " từ");
      ta.addEventListener("input", () => { R[k] = ta.value; save(); upd(); }); upd();
      const q = el("div", { class: "q" }, qhead(it.q || GENQ.free[0], null, it.q ? it.qvi : GENQ.free[1]));
      if (it.checks) q.append(el("ul", { class: "check" }, it.checks.map(c => el("li", {}, el("label", {}, el("input", { type: "checkbox" }), " ", c)))));
      q.append(ta, el("div", { class: "row", style: "margin-top:6px" }, cnt));
      if (it.model) {
        const m = el("div", { class: "fb info", style: "display:none" }, el("b", {}, "Bài mẫu: "), it.model, " ", spk(it.model, "bài mẫu"));
        const b = el("button", { class: "btn-soft", type: "button", onclick: () => { const s = m.style.display === "none"; m.style.display = s ? "block" : "none"; b.textContent = s ? "Hide model answer" : "See model answer"; } }, "See model answer");
        q.append(el("div", { class: "row", style: "margin-top:8px" }, b), m);
      }
      box.append(q);
    }
    const speakItems = [];
    function rSpeak(it, box) {
      speakItems.push(it);
      const recKey = KEY + "__" + it.id;
      const out = el("div", { class: "fb info", style: "display:none" });
      it.model.forEach(m => out.append(el("div", { class: "row", style: "margin:3px 0" }, spk(m), m)));
      const b = el("button", { class: "btn-soft", type: "button", onclick: () => { const s = out.style.display === "none"; out.style.display = s ? "block" : "none"; b.textContent = s ? "Hide examples" : "See examples"; } }, "See examples");
      const player = el("div", { class: "recbox" });
      const canRec = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
      let mr = null, chunks = [], timer = null, t0 = 0, stream = null;
      const recBtn = el("button", { class: "rec", type: "button" }, "⏺ Record");
      async function showSaved() {
        player.innerHTML = "";
        const r = await RecDB.get(recKey);
        if (!r) return;
        const url = URL.createObjectURL(r.blob);
        player.append(el("div", { class: "fb ok" }, "✔ Đã ghi âm (" + fmtTime(r.sec || 0) + "). Nghe lại và ghi lại nếu muốn.",
          el("audio", { controls: true, src: url, style: "display:block;width:100%;margin-top:6px" }),
          el("div", { class: "row", style: "margin-top:6px" },
            el("a", { href: url, download: "speaking_" + opt.lessonId + "_" + it.id + "." + extOf(r.mime), class: "note" }, "⬇ Download"),
            el("button", { type: "button", class: "note", style: "min-height:40px;padding:4px 10px", onclick: async () => { if (confirm("Xóa bài ghi âm này?")) { await RecDB.del(recKey); showSaved(); update(); } } }, "🗑 Delete"))));
        recBtn.textContent = "⏺ Record again";
      }
      function stopAll() { if (timer) clearInterval(timer); timer = null; if (stream) stream.getTracks().forEach(x => x.stop()); stream = null; }
      recBtn.addEventListener("click", async () => {
        if (mr && mr.state === "recording") { mr.stop(); return; }
        if (!canRec) { toast("Trình duyệt này không hỗ trợ ghi âm. Hãy dùng Chrome, Edge hoặc Safari bản mới, và mở bài bằng đường link (https)."); return; }
        try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
        catch (e) {
          const where = location.protocol === "file:" ? "biểu tượng ⓘ (bên trái thanh địa chỉ) hoặc 🎙 (cuối thanh địa chỉ)" : "biểu tượng 🔒 (bên trái thanh địa chỉ) hoặc 🎙 (cuối thanh địa chỉ)";
          if (e && e.name === "NotAllowedError") toast("Micro đang bị chặn. Bấm " + where + " → Micro → Cho phép, rồi tải lại trang (F5). Nếu vẫn không được: Cài đặt Windows → Quyền riêng tư → Micro → bật cho trình duyệt.", 9000);
          else if (e && e.name === "NotFoundError") toast("Không tìm thấy micro. Hãy cắm tai nghe có mic hoặc kiểm tra micro của máy.", 7000);
          else toast("Không mở được micro (" + (e && e.name || "lỗi") + "). Hãy thử tải lại trang hoặc dùng Chrome / Edge.", 7000);
          return;
        }
        const mime = pickMime(); chunks = [];
        try { mr = mime ? new MediaRecorder(stream, { mimeType: mime, audioBitsPerSecond: 48000 }) : new MediaRecorder(stream); } catch (e) { mr = new MediaRecorder(stream); }
        mr.ondataavailable = ev => { if (ev.data && ev.data.size) chunks.push(ev.data); };
        mr.onstop = async () => {
          stopAll(); recBtn.classList.remove("on");
          const type = mr.mimeType || mime || "audio/webm";
          const blob = new Blob(chunks, { type });
          if (blob.size < 500) { toast("Bài ghi âm quá ngắn, thử lại nhé."); showSaved(); return; }
          await RecDB.put(recKey, { blob, mime: type, sec: (Date.now() - t0) / 1000, at: Date.now() });
          showSaved(); update();
        };
        mr.start(); t0 = Date.now(); recBtn.classList.add("on");
        const tick = () => { const s = (Date.now() - t0) / 1000; recBtn.textContent = "⏹ Stop (" + fmtTime(s) + ")"; if (s >= MAX_SEC && mr.state === "recording") mr.stop(); };
        tick(); timer = setInterval(tick, 250);
      });
      box.append(el("div", { class: "q" + (it.who ? " chatq" : "") }, it.who ? el("div", { class: "bub l" }, el("b", {}, it.who), it.line, " ", it.say ? spk(it.say) : null, viLine(it.linevi)) : null, it.img ? el("img", { class: "qimg", src: IMG(it.img), alt: "Hình minh họa", loading: "lazy" }) : null, qhead(it.q, it.say && !it.who ? spk(it.say) : null, it.qvi), el("div", { class: "row" }, recBtn, b), player, out));
      showSaved();
    }
    async function recordings() {
      const list = [];
      for (const it of speakItems) { const r = await RecDB.get(KEY + "__" + it.id); if (r) list.push({ it, r }); }
      return list;
    }

    /* ---------- block renderers ---------- */
    function rFlash(box, b) {
      const g = el("div", { class: "flash" });
      const list = b.words ? vocab.filter(v => b.words.includes(v.w)) : vocab;
      list.forEach(v => {
        const c = el("button", { class: "card", type: "button", "aria-label": v.w + ". Bấm để lật." }, el("div", { class: "in" },
          el("div", { class: "face" }, el("img", { src: IMG(v.img), alt: v.w, loading: "lazy" }), el("div", { class: "cap" }, el("b", {}, v.w), el("small", {}, v.ipa || ""), spk(v.say || v.w, v.w))),
          el("div", { class: "face back" }, el("b", {}, v.vi), v.ex ? el("i", {}, "“" + v.ex + "”") : null, v.ex ? el("div", { style: "margin-top:8px" }, spk(v.ex, "câu ví dụ")) : null)));
        c.addEventListener("click", () => c.classList.toggle("flip")); g.append(c);
      });
      box.append(g);
    }
    function rAudio(box, b) {
      const d = el("div", { class: "audbox" }, el("b", {}, b.audioTitle || "🎧 Bản đọc mẫu trong bài giảng:"));
      b.audio.forEach(a => d.append(el("span", {}, a.label), el("audio", { controls: true, preload: "none", src: RES((L.base || "") + a.src) })));
      box.append(d);
    }
    function rDialog(box, b) {
      const lines = b.dialog; const first = lines[0][0];
      const d = el("div", { class: "dialog", style: "display:none" });
      const bubs = lines.map(([w, t]) => el("div", { class: "bub " + (w === first ? "l" : "r") }, el("b", {}, w), t)); d.append(...bubs);
      let playing = false;
      const reset = () => { playing = false; play.textContent = "▶ Play conversation"; bubs.forEach(x => x.classList.remove("now")); };
      const play = el("button", { class: "btn-main", type: "button", onclick: () => {
        if (!("speechSynthesis" in window)) { toast("Trình duyệt không hỗ trợ đọc."); return; }
        const stopAll = () => window.VoiceKit && VoiceKit.stop ? VoiceKit.stop() : speechSynthesis.cancel();
        if (playing) { stopAll(); reset(); return; }
        stopAll(); playing = true; play.textContent = "⏹ Stop";
        lines.forEach(([w, t], i) => say(t, { queue: true, voice: w === first ? 0 : 1, slow: true,
          onstart: () => { bubs.forEach(x => x.classList.remove("now")); bubs[i].classList.add("now"); },
          onend: () => { if (i === lines.length - 1) reset(); } }));
      } }, "▶ Play conversation");
      const show = el("button", { class: "btn-soft", type: "button", onclick: () => { const s = d.style.display === "none"; d.style.display = s ? "grid" : "none"; show.textContent = s ? "🙈 Hide transcript" : "📄 Show transcript"; } }, "📄 Show transcript");
      box.append(el("div", { class: "row", style: "margin:10px 0" }, play, show), d);
    }
    function rImages(box, b) { box.append(el("div", { class: "reading" }, b.images.map(x => el("img", { src: IMG(x.src), alt: x.alt || "", loading: "lazy" })))); }
    function rPhrases(box, b) {
      const g = el("div", { class: "phr" });
      b.phrases.forEach(([grp, en, vi]) => g.append(el("div", { class: "phrcard" }, spk(en.split(" / ")[0]), el("div", {}, el("b", {}, en), el("span", {}, vi)))));
      box.append(g);
    }
    function rTable(box, b) {
      box.append(el("div", { class: "scroll" }, el("table", { class: "uk" }, el("thead", {}, el("tr", {}, b.table.head.map(h => el("th", {}, h)))),
        el("tbody", {}, b.table.rows.map(r => el("tr", {}, r.map(c => el("td", {}, c))))))));
    }

    /* ---------- scoring ---------- */
    function qlabel(it) {
      if (it.t === "scramble") return "Sắp xếp chữ cái (" + it.word.length + " chữ)";
      if (it.t === "order") return "Sắp xếp câu";
      if (it.t === "err") return it.s;
      if (!it.q && it.say) return "Nghe: " + it.say;
      return (it.who ? it.who + ": \"" + it.line + "\" – " : "") + it.q;
    }
    function scored(p) {
      const out = [];
      p.blocks.forEach(b => {
        const pre = "[" + (/^\d/.test(b.sub) ? b.sub.split(" ·")[0] : "Phần " + p.n) + "] ";
        (b.items || []).forEach(it => {
          if (it.t === "sort") it.words.forEach((x, i) => out.push({ id: it.id + "_" + i, q: pre + x.w, ans: it.cols[x.c] }));
      else if (it.t === "match") it.pairs.forEach((x, i) => out.push({ id: it.id + "_" + i, q: pre + (it.left ? it.left[i] : "Picture " + (i + 1)), ans: x }));
          else if (it.t === "cloze") clozeGaps(it).forEach((a, i) => out.push({ id: it.id + "_" + i, q: pre + "Dictation – gap " + (i + 1), ans: a[0] }));
          else if (SCORED.includes(it.t)) out.push({ id: it.id, q: (it.pre || pre) + qlabel(it), ans: it.t === "mcq" ? it.o[it.a] : it.t === "type" ? it.ans[0] : it.t === "err" ? it.fix : it.t === "scramble" ? it.word : it.ans });
        });
      });
      return out;
    }
    const parts = opt.parts;
    const all = () => parts.flatMap(scored);
    const stats = () => { const a = all(); return { total: a.length, done: a.filter(x => R[x.id]).length, right: a.filter(x => R[x.id] && R[x.id].ok).length, wrong: a.filter(x => R[x.id] && !R[x.id].ok) }; };
    const frees = () => parts.flatMap(p => p.blocks.flatMap(b => (b.items || []).filter(i => i.t === "free").map(i => ({ q: i.q, v: (R["free_" + i.id] || "").trim() }))));

    /* ---------- layout ---------- */
    root.innerHTML = "";
    const pill = el("span", { class: "scorepill" }); const fill = el("div", { class: "fill" }); const nav = el("nav");
    const bar = el("div", { class: "hwbar" }, el("div", { class: "row" }, el("b", {}, opt.barTitle || "✏️ Bài tập"), pill), el("div", { class: "bar", style: "padding:6px 0 0" }, el("div", { class: "track" }, fill)), parts.length > 1 ? nav : null);
    root.append(bar);
    if (opt.intro) root.append(opt.intro);
    const partsBox = el("div"); root.append(partsBox);
    parts.forEach(p => {
      nav.append(el("a", { href: "#" + p.id }, p.n + ". " + (p.short || p.t)));
      const body = el("div", { class: "pbody" });
      partsBox.append(el("section", { class: "part", id: p.id, "data-c": p.c || "lav" }, el("div", { class: "phead" }, el("div", { class: "pnum" }, p.n), el("h2", {}, p.t, viLine(p.tvi)), p.tag ? el("span", { class: "tag" }, p.tag) : null), body));
      p.blocks.forEach(b => {
        if (b.sub) body.append(el("div", { class: "sub" }, el("h3", {}, b.sub, viLine(b.subvi)),
          Array.isArray(b.d) ? el("ul", { class: "remind" }, b.d.map(x => el("li", {}, el("b", {}, x.en), viLine(x.vi), x.ex ? el("div", { class: "ex" }, spk(x.ex), el("i", {}, x.ex)) : null)))
            : b.d ? el("p", {}, b.d) : null, b.dvi ? el("p", { class: "vi-desc" }, b.dvi) : null));
        if (b.flash) rFlash(body, b); if (b.audio) rAudio(body, b); if (b.dialog) rDialog(body, b); if (b.images) rImages(body, b); if (b.phrases) rPhrases(body, b); if (b.table) rTable(body, b);
        (b.items || []).forEach(it => { if (b.noPrompt) it._np = true; }); (b.items || []).forEach(it => ({ mcq: rMCQ, type: rType, cloze: rCloze, order: rOrder, scramble: rScramble, match: rMatch, sort: rSort, err: rErr, speak: rSpeak, free: rFree }[it.t] || (() => {}))(it, body));
      });
      body.append(el("div", { class: "pscore", "data-ps": p.id }));
    });

    const sumBody = el("div"); const status = el("div");
    const submitBtn = el("button", { class: "btn-main", type: "button", onclick: submit }, "📨 Submit to teacher");
    const exportBtn = el("button", { class: "btn-pink", type: "button", onclick: exportTxt }, "⬇ Download results");
    const resetBtn = el("button", { type: "button", onclick: async () => { if (!confirm("Xóa toàn bộ câu trả lời (kể cả bài ghi âm) và làm lại từ đầu?")) return; for (const x of speakItems) await RecDB.del(KEY + "__" + x.id); R = {}; save(); mount(root, opt); window.scrollTo(0, root.offsetTop - 70); } }, "↺ Start again");
    const dlRecBtn = el("button", { class: "btn-soft", type: "button", onclick: async () => {
      const list = await recordings(); if (!list.length) { toast("Bạn chưa có bài ghi âm nào."); return; }
      const nm = (student.get().name || "hocvien").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").replace(/[^A-Za-z0-9]+/g, "_");
      for (const { it, r } of list) { const a = el("a", { href: URL.createObjectURL(r.blob), download: "speaking_" + opt.lessonId + "_" + nm + "_" + it.id + "." + extOf(r.mime) }); document.body.append(a); a.click(); a.remove(); await new Promise(z => setTimeout(z, 400)); }
      toast("Đã tải " + list.length + " file ghi âm. Hãy gửi các file này cho giáo viên.");
    } }, "⬇ Download recordings");
    const recInfo = el("p", { class: "note" });
    root.append(el("section", { class: "summary", id: "summary" }, el("h2", {}, "🏁 Tổng kết"), sumBody, recInfo, el("div", { class: "row", style: "margin-top:12px" }, hasBackend() ? submitBtn : null, exportBtn, hasBackend() ? null : dlRecBtn, resetBtn), status,
      hasBackend() ? null : el("p", { class: "note" }, "Làm xong, hãy bấm \"Download results\" (và \"Download recordings\" nếu có) rồi gửi các file cho giáo viên.")));

    function update() {
      const s = stats();
      pill.textContent = "⭐ " + s.right + "/" + s.total;
      fill.style.width = (s.total ? (s.done / s.total) * 100 : 0) + "%";
      parts.forEach(p => {
        const sc = scored(p); const n = sc.filter(x => R[x.id] && R[x.id].ok).length; const d = sc.filter(x => R[x.id]).length;
        const ps = root.querySelector('[data-ps="' + p.id + '"]'); if (ps) ps.textContent = sc.length ? "Đúng " + n + "/" + sc.length : "";
        const a = nav.querySelector('a[href="#' + p.id + '"]'); if (a) a.classList.toggle("done", sc.length ? d === sc.length : false);
      });
      const pct = s.total ? s.right / s.total : 0; sumBody.innerHTML = "";
      sumBody.append(el("div", { class: "big" }, Math.round(pct * 100) + "%"), el("p", {}, "Bạn đã làm " + s.done + "/" + s.total + " câu, đúng " + s.right + " câu."));
      let m;
      if (s.done < s.total) m = "Hãy hoàn thành tất cả các phần để có kết quả chính xác nhất.";
      else if (pct >= 0.9) m = "🌟 Xuất sắc! Bạn đã nắm rất chắc bài.";
      else if (pct >= 0.75) m = "👏 Rất tốt! Xem lại các câu sai bên dưới rồi bấm \"Start again\" để luyện thêm.";
      else if (pct >= 0.5) m = "🙂 Khá ổn. Hãy xem lại phần Bài giảng (từ vựng, mẫu câu), sau đó làm lại.";
      else m = "💪 Bạn nên xem lại phần Bài giảng trước, rồi làm lại bài nhé.";
      sumBody.append(el("p", {}, m));
      if (speakItems.length) recordings().then(l => { recInfo.textContent = "🎙 Bài nói đã ghi âm: " + l.length + "/" + speakItems.length + (l.length < speakItems.length ? " (phần Speaking)" : " ✔"); });
      if (parts.length > 1) {
        const t = el("table", { class: "stbl" });
        parts.forEach(p => { const sc = scored(p); if (!sc.length) return; t.append(el("tr", {}, el("td", {}, "Phần " + p.n + " · " + p.t), el("td", {}, sc.filter(x => R[x.id] && R[x.id].ok).length + "/" + sc.length))); });
        sumBody.append(t);
      }
      if (s.wrong.length) sumBody.append(el("p", {}, el("b", {}, "📌 Các câu cần xem lại:")), el("ul", {}, s.wrong.map(x => el("li", {}, x.q + " → ", el("b", {}, x.ans)))));
      if (opt.onScore) opt.onScore(s);
    }
    async function payload(withAudio) {
      const s = stats(); const st = student.get();
      return {
        action: "submit", name: st.name, cls: st.cls, lessonId: opt.lessonId, lessonTitle: opt.title,
        score: s.right, total: s.total, done: s.done, percent: s.total ? Math.round((s.right / s.total) * 100) : 0,
        parts: parts.map(p => { const sc = scored(p); return sc.length ? "P" + p.n + ": " + sc.filter(x => R[x.id] && R[x.id].ok).length + "/" + sc.length : null; }).filter(Boolean).join(" | "),
        wrong: s.wrong.map(x => x.q + " → " + x.ans + " (HV: " + R[x.id].v + ")").join("\n"),
        writing: frees().filter(f => f.v).map(f => f.q + "\n" + f.v).join("\n\n"),
        recordings: withAudio ? await Promise.all((await recordings()).map(async ({ it, r }) => ({ id: it.id, q: it.q, mime: r.mime, ext: extOf(r.mime), sec: Math.round(r.sec || 0), data: await blobToB64(r.blob) }))) : [],
        recCount: (await recordings()).length, recTotal: speakItems.length
      };
    }
    async function submit() {
      const st = student.get();
      if (!st.name) { toast("Hãy nhập Full name (họ tên) ở đầu trang trước khi nộp bài."); const i = document.querySelector(".studentbox input"); if (i) { i.focus(); i.scrollIntoView({ block: "center" }); } return; }
      const s = stats();
      if (s.done < s.total && !confirm("Bạn mới làm " + s.done + "/" + s.total + " câu. Vẫn nộp bài?")) return;
      submitBtn.disabled = true; submitBtn.textContent = "Sending…"; status.innerHTML = "";
      try {
        const res = await apiPost(await payload(true));
        if (!res || !res.ok) throw new Error((res && res.error) || "Lỗi máy chủ");
        R._submitted = new Date().toISOString(); save();
        status.append(el("div", { class: "fb ok" }, "✔ Đã nộp bài lúc " + new Date().toLocaleString("vi-VN") + ". Giáo viên đã nhận được điểm" + (res.recordings ? " và " + res.recordings + " bài ghi âm" : "") + " của bạn."));
      } catch (e) {
        status.append(el("div", { class: "fb bad" }, "✘ Chưa gửi được (" + e.message + "). Hãy kiểm tra mạng và thử lại, hoặc bấm \"Download results\" rồi gửi file cho giáo viên."));
      }
      submitBtn.disabled = false; submitBtn.textContent = "📨 Submit to teacher";
    }
    async function exportTxt() {
      const p = await payload(false); const name = p.name || "(chưa nhập tên)";
      const lines = [p.lessonTitle.toUpperCase(), "Học viên: " + name, "Lớp: " + (p.cls || "-"), "Ngày làm: " + new Date().toLocaleString("vi-VN"),
        "Tổng điểm: " + p.score + "/" + p.total + " (" + p.percent + "%) – đã làm " + p.done + " câu", "", "ĐIỂM TỪNG PHẦN", p.parts.split(" | ").join("\n"), "", "CÁC CÂU SAI", p.wrong || "(không có)"];
      frees().forEach(f => lines.push("", "BÀI VIẾT – " + f.q, f.v || "(chưa viết)"));
      if (p.recTotal) lines.push("", "BÀI NÓI: đã ghi âm " + p.recCount + "/" + p.recTotal + " câu" + (p.recCount ? " (gửi kèm các file ghi âm cho giáo viên)" : ""));
      const blob = new Blob(["﻿" + lines.join("\n")], { type: "text/plain;charset=utf-8" });
      const safe = name.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").replace(/[^A-Za-z0-9]+/g, "_");
      const a = el("a", { href: URL.createObjectURL(blob), download: "ketqua_" + opt.lessonId + "_" + (safe || "hocvien") + ".txt" });
      document.body.append(a); a.click(); a.remove(); toast("Đã tải file kết quả.");
    }
    if (R._submitted) status.append(el("div", { class: "fb info" }, "Bạn đã nộp bài lúc " + new Date(R._submitted).toLocaleString("vi-VN") + ". Có thể nộp lại nếu làm thêm."));
    update();
    return { stats };
  }

  window.Homework = { mount, norm };
})();

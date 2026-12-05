/* Shared helpers for the "How I work with AI" and "Contributions" sections. Load after data.js.
   Each theme styles the output with its own CSS (classes: pf-heat-wrap, pf-heat, pf-legend, pf-loop,
   pf-steps, pf-step, pf-step.on, pf-loop-text). */
(function () {
  const D = window.PORTFOLIO, C = D.contributions;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const PF = (window.PF = {});
  PF.level = n => (n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : n <= 10 ? 3 : 4);
  PF.fmtDate = iso => new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

  /* GitHub-style calendar from the real daily counts. o.colors = 5 fills (none → most). */
  PF.heatmap = function (o = {}) {
    const colors = o.colors || ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"];
    const cell = o.cell || 11, gap = o.gap || 3, r = o.radius ?? 2, top = 16;
    const start = new Date(C.github.from + "T00:00:00"), off = start.getDay(), days = C.github.days;
    const weeks = Math.ceil((days.length + off) / 7);
    let rects = "", months = "", lastM = -1;
    days.forEach((n, i) => {
      const idx = i + off, w = Math.floor(idx / 7), d = idx % 7;
      const dt = new Date(start); dt.setDate(start.getDate() + i);
      if ((d === 0 || i === 0) && dt.getMonth() !== lastM && w < weeks - 1) {
        lastM = dt.getMonth();
        if (dt.getDate() <= 7) months += `<text x="${w * (cell + gap)}" y="10" font-size="9" fill="${o.label || "currentColor"}" opacity=".7">${dt.toLocaleString("en-US", { month: "short" })}</text>`;
      }
      const paint = o.classes ? `class="l${PF.level(n)}"` : `fill="${colors[PF.level(n)]}"`;
      rects += `<rect x="${w * (cell + gap)}" y="${top + d * (cell + gap)}" width="${cell}" height="${cell}" rx="${r}" ${paint}${o.stroke ? ` stroke="${o.stroke}" stroke-width="1"` : ""}><title>${n} contribution${n === 1 ? "" : "s"} on ${dt.toDateString()}</title></rect>`;
    });
    const W = weeks * (cell + gap), H = top + 7 * (cell + gap);
    return `<div class="pf-heat-wrap"><svg class="pf-heat" viewBox="0 0 ${W} ${H}" role="img" aria-label="GitHub contributions: ${C.github.total} in the last year">${months}${rects}</svg></div>`;
  };
  /* 5-step ramp from a base (empty) colour to an accent, both "#rrggbb". */
  PF.ramp = function (acc, base) {
    const h = x => { x = x.trim().replace("#", ""); if (x.length === 3) x = x.split("").map(c => c + c).join(""); return [0, 2, 4].map(i => parseInt(x.slice(i, i + 2), 16)); };
    const a = h(acc), b = h(base);
    return [0, .3, .55, .8, 1].map(t => "#" + a.map((v, i) => Math.round(b[i] + (v - b[i]) * t).toString(16).padStart(2, "0")).join(""));
  };
  /* colors = 5 fills, or omit to emit classes l0..l4 that the theme's CSS colours. */
  PF.legend = function (colors) {
    const cells = colors ? colors.map(c => `<i style="background:${c}"></i>`) : [0, 1, 2, 3, 4].map(i => `<i class="l${i}"></i>`);
    return `<div class="pf-legend">Less ${cells.join("")} More</div>`;
  };

  /* Stat tiles: GitHub and TYCHR GitLab shown separately (some work is mirrored to both). */
  PF.stats = function () {
    const g = C.github, t = C.tychr;
    return {
      github: [
        { v: g.total.toLocaleString("en-US"), l: "GitHub contributions in the last year" },
        { v: g.activeDays, l: "active days on GitHub" },
        { v: g.publicRepos, l: "public repositories" },
        { v: g.busiest.count, l: `contributions on my busiest day (${PF.fmtDate(g.busiest.date)})` }
      ],
      tychr: [
        { v: t.commitShare + "%", l: `of all commits on TYCHR's platform (${t.rank})` },
        { v: t.activeDayPct + "%", l: "of days since joining with shipped commits" },
        { v: t.aiPctSinceNov + "%", l: "of my commits since November openly co-authored with Claude" },
        { v: t.featuresDocumentedPct + "%", l: "of my features documented (context + decisions)" },
        { v: t.decisionsMinePct + "%", l: "of logged decisions made or co-made by me" }
      ],
      note: C.note,
      snapshot: PF.fmtDate(C.snapshot)
    };
  };

  /* Interactive loop: click a step (or let it auto-advance until the visitor interacts). */
  PF.loop = function (el) {
    const L = D.howIWork.loop;
    el.classList.add("pf-loop");
    el.innerHTML = `<div class="pf-steps" role="tablist">${L.map((s, i) => `<button class="pf-step" role="tab" data-i="${i}"><span>${i + 1}</span>${esc(s.step)}</button>`).join("")}</div><p class="pf-loop-text" aria-live="polite"></p>`;
    const btns = [...el.querySelectorAll(".pf-step")], text = el.querySelector(".pf-loop-text");
    let cur = 0, timer = null;
    const show = i => { cur = i; btns.forEach((b, j) => { b.classList.toggle("on", j === i); b.setAttribute("aria-selected", j === i); }); text.innerHTML = `<b>${esc(L[i].step)}.</b> ${esc(L[i].text)}`; };
    el.addEventListener("click", e => { const b = e.target.closest(".pf-step"); if (!b) return; el.dataset.stopped = "1"; clearInterval(timer); timer = null; show(+b.dataset.i); });
    show(0);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const io = new IntersectionObserver(es => es.forEach(en => {
        if (en.isIntersecting && timer === null && !el.dataset.stopped) timer = setInterval(() => show((cur + 1) % L.length), 3200);
        if (!en.isIntersecting && timer) { clearInterval(timer); timer = null; }
      }));
      io.observe(el);
      el.addEventListener("pointerdown", () => (el.dataset.stopped = "1"));
    }
  };
})();

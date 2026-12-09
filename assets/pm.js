/* Homepage "How I run projects": lifecycle, methodologies, principles */
{
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const IMG = "/img/";

  /* ---------- lifecycle ---------- */
  const stages = [
    { t: "Initiate", img: "medaxis-4.jpg", label: "MedAxis · Project charter",
      d: "Confirm why the project exists, what success looks like and who has a stake in it.",
      p: "From my portfolio: the project charter for MedAxis Health Group's $4.8M telehealth launch.",
      k: ["Business case", "Project charter", "Stakeholder register", "Success criteria"] },
    { t: "Plan", img: "shot-11.jpg", label: "Property management · Gantt timeline",
      d: "Turn the goal into scope, schedule, budget, risks and owners that everyone can see.",
      p: "From my portfolio: Gantt timelines for property management projects, with milestones, deadlines and owners in one view.",
      k: ["Scope and WBS", "Schedule", "Budget", "Risk register", "RACI"] },
    { t: "Execute", img: "northstar-6.jpg", label: "Northstar · Deliverables and task tracker",
      d: "Coordinate the people doing the work and keep deliverables moving.",
      p: "From my portfolio: a deliverables tracker covering 197 tasks for a 20-client agency (Northstar case study).",
      k: ["Task ownership", "Team coordination", "Stakeholder updates", "Quality checks"] },
    { t: "Monitor & Control", img: "northstar-1.jpg", label: "Northstar · Executive dashboard",
      d: "Track progress against the plan, spot variance early and act on it.",
      p: "From my portfolio: a KPI dashboard showing only 53.7% of tasks finished on time, and why (Northstar case study).",
      k: ["KPIs", "Variance", "Change control", "Escalation"] },
    { t: "Close", img: "northstar-9.jpg", label: "Northstar · SOP and workflow guide",
      d: "Hand over cleanly, capture what we learned and leave the process better than we found it.",
      p: "From my portfolio: SOPs and a 30-day improvement plan with clear owners and approval deadlines (Northstar case study).",
      k: ["Handover", "Sign-off", "Lessons learned", "SOPs"] }
  ];
  const orbit = $("pm-orbit");
  if (orbit) {
    const N = stages.length, R = 44, step = 360 / N;
    const pos = deg => { const a = (deg - 90) * Math.PI / 180; return [50 + R * Math.cos(a), 50 + R * Math.sin(a)]; };
    const [a0x, a0y] = pos(360 - step + 15), [a1x, a1y] = pos(345);
    $("pm-loop").setAttribute("d", `M ${a0x} ${a0y} A ${R} ${R} 0 0 1 ${a1x} ${a1y}`);
    $("pm-screen").innerHTML = stages.map((s, i) => `<img src="${IMG + s.img}" alt="" ${i ? 'loading="lazy"' : ""}>`).join("");
    $("pm-stages").innerHTML = stages.map((s, i) => {
      const [x, y] = pos(i * step);
      return `<button type="button" role="tab" class="pm-node" style="left:${x}%;top:${y}%" data-i="${i}" aria-label="Stage ${i + 1}: ${esc(s.t)}"><span class="n">${i + 1}</span><span class="t">${esc(s.t)}</span></button>`;
    }).join("");
    const nodes = [...orbit.querySelectorAll(".pm-node")], shots = [...$("pm-screen").querySelectorAll("img")], runner = $("pm-runner");
    let cur = 0, ang = 0, user = false, inView = false, t0 = 0;
    const DUR = 6000;
    function show(i) {
      i = (i + N) % N; cur = i;
      nodes.forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-selected", k === i); });
      shots.forEach((im, k) => im.classList.toggle("on", k === i));
      let target = i * step; while (target < ang) target += 360; ang = target;
      runner.style.transform = `rotate(${ang}deg)`;
      const s = stages[i], cap = $("pm-cap");
      cap.classList.remove("swap"); void cap.offsetWidth; cap.classList.add("swap");
      $("pm-step").textContent = `Stage ${i + 1} of ${N}`;
      $("pm-title").textContent = s.t;
      $("pm-text").textContent = s.d;
      $("pm-proof").textContent = s.p;
      $("pm-keys").innerHTML = s.k.map(x => `<li>${esc(x)}</li>`).join("");
      $("pm-screen-label").textContent = s.label;
      t0 = performance.now();
    }
    const take = i => { user = true; orbit.classList.add("manual"); $("pm-bar").style.transform = "scaleX(1)"; show(i); };
    nodes.forEach(b => b.addEventListener("click", () => take(+b.dataset.i)));
    $("pm-prev").addEventListener("click", () => take(cur - 1));
    $("pm-next").addEventListener("click", () => take(cur + 1));
    show(0);
    const lifeIO = new IntersectionObserver(es => es.forEach(e => { inView = e.isIntersecting; if (inView) t0 = performance.now(); }), { threshold: .45 });
    lifeIO.observe(orbit);
    if (reduce) $("pm-bar").style.transform = "scaleX(1)";
    const tick = now => {
      if (!user && inView && !reduce) { const p = Math.min(1, (now - t0) / DUR); $("pm-bar").style.transform = `scaleX(${p})`; if (p >= 1) show(cur + 1); }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- methodologies ---------- */
  const chips = a => `<ul class="m-keys">${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const M = {
    predictive: {
      name: "Predictive (Waterfall)",
      what: "Plan the whole project up front, then deliver in sequence through defined phases and approvals.",
      best: "Scope is clear and stable, or the work is contractual, regulated or physical, such as construction.",
      keys: ["Phase gates", "Baselines", "Change control", "Gantt schedule"],
      svg: `<svg viewBox="0 0 520 300" class="m-svg">${["Requirements", "Design", "Build", "Test", "Deploy"].map((s, i) =>
        `<g class="cas" style="--i:${i}"><rect x="${10 + i * 88}" y="${30 + i * 46}" width="118" height="40" rx="10"/><text x="${69 + i * 88}" y="${55 + i * 46}">${s}</text>${i < 4 ? `<path class="m-arrow" d="M ${128 + i * 88} ${50 + i * 46} h 12 v 26"/>` : ""}</g>`).join("")}
        <g class="cas" style="--i:5"><path class="m-flag" d="M 494 254 v -40 l 18 8 -18 8"/></g></svg>`
    },
    agile: {
      name: "Agile",
      what: "Deliver in short cycles, get feedback early and adapt the plan as you learn.",
      best: "Requirements will change, or the people you serve need to see value early.",
      keys: ["Iterations", "Backlog", "Feedback loops", "Continuous improvement"],
      svg: `<svg viewBox="0 0 520 300" class="m-svg">
        <circle class="m-ring" cx="170" cy="150" r="96"/>
        <g class="m-spin" style="transform-origin:170px 150px"><circle class="m-dot" cx="170" cy="54" r="9"/></g>
        ${[["Plan", 170, 40], ["Build", 290, 154], ["Review", 170, 270], ["Adapt", 50, 154]].map(([t, x, y]) => `<text class="m-lab" x="${x}" y="${y}">${t}</text>`).join("")}
        <text class="m-small" x="170" y="156">Iteration</text>
        ${[0, 1, 2, 3].map(i => `<rect class="inc" style="--i:${i}" x="370" y="${222 - i * 42}" width="120" height="34" rx="8"/><text class="m-inc-t" x="430" y="${244 - i * 42}">Increment ${i + 1}</text>`).join("")}
      </svg>`
    },
    scrum: {
      name: "Scrum",
      what: "A lightweight Agile framework built on short Sprints and three pillars: transparency, inspection and adaptation.",
      grid: [["Accountabilities", ["Product Owner", "Scrum Master", "Developers"]],
             ["Events", ["The Sprint", "Sprint Planning", "Daily Scrum", "Sprint Review", "Sprint Retrospective"]],
             ["Artifacts and commitments", ["Product Backlog · Product Goal", "Sprint Backlog · Sprint Goal", "Increment · Definition of Done"]],
             ["Values", ["Commitment", "Focus", "Openness", "Respect", "Courage"]]],
      svg: `<svg viewBox="0 0 520 300" class="m-svg">
        ${[0, 1, 2, 3, 4].map(i => `<rect class="bl" x="18" y="${70 + i * 26}" width="92" height="20" rx="5"/>`).join("")}
        <text class="m-cap" x="64" y="56">Product Backlog</text>
        <path class="m-arrow" d="M 116 140 h 34"/>
        <text class="m-cap" x="196" y="96">Sprint Planning</text>
        ${[0, 1, 2].map(i => `<rect class="sb" x="156" y="${112 + i * 24}" width="80" height="18" rx="5"/>`).join("")}
        <text class="m-cap" x="196" y="200">Sprint Backlog</text>
        <path class="m-arrow" d="M 242 140 h 26"/>
        <circle class="m-ring" id="sprint-ring" cx="340" cy="150" r="66"/>
        <text class="m-lab" x="340" y="146">Sprint</text><text class="m-small" x="340" y="166">1 to 4 weeks</text>
        <circle class="m-ring small" cx="340" cy="62" r="20"/>
        <g class="m-spin fast" style="transform-origin:340px 62px"><circle class="m-dot sm" cx="340" cy="42" r="5"/></g>
        <text class="m-cap" x="340" y="30">Daily Scrum</text>
        <g class="m-spin" style="transform-origin:340px 150px"><circle class="m-dot" cx="340" cy="84" r="8"/></g>
        <path class="m-arrow" d="M 410 150 h 30"/>
        <rect class="m-inc" x="440" y="128" width="76" height="44" rx="10"/><text class="m-inc-t light" x="478" y="155">Increment</text>
        <path class="m-back" d="M 477 178 C 477 280, 64 280, 64 206"/>
        <text class="m-cap" x="270" y="268">Sprint Review and Retrospective</text>
      </svg>`
    },
    kanban: {
      name: "Kanban",
      what: "Make the work visible, limit work in progress and keep it flowing.",
      best: "Work arrives continuously, as in operations, support or content production.",
      keys: ["Visual board", "WIP limits", "Cycle time", "Pull system"],
      svg: `<svg viewBox="0 0 520 300" class="m-svg">
        ${[["To do", 20], ["Doing · WIP 3", 190], ["Done", 360]].map(([t, x]) => `<rect class="col" x="${x}" y="20" width="150" height="262" rx="12"/><text class="m-cap" x="${x + 75}" y="46">${t}</text>`).join("")}
        ${[0, 1, 2].map(i => `<rect class="card" x="34" y="${64 + i * 46}" width="122" height="36" rx="7"/>`).join("")}
        ${[0, 1].map(i => `<rect class="card mid" x="204" y="${64 + i * 46}" width="122" height="36" rx="7"/>`).join("")}
        ${[0, 1, 2].map(i => `<rect class="card done" x="374" y="${64 + i * 46}" width="122" height="36" rx="7"/>`).join("")}
        <rect class="card mover" x="34" y="202" width="122" height="36" rx="7"/>
      </svg>`
    },
    hybrid: {
      name: "Hybrid",
      what: "Fixed phases and milestones on the outside, Agile delivery on the inside.",
      best: "The deadline and budget are fixed, but the deliverables will evolve.",
      proof: "From my portfolio: MedAxis, an 18-month, fixed-budget programme planned in phases and structured for Agile delivery in Jira.",
      keys: ["Phase gates", "Sprints within phases", "Roadmap", "Release planning"],
      svg: `<svg viewBox="0 0 520 300" class="m-svg">
        <path class="m-line" d="M 20 150 H 500"/>
        ${[["Initiate", 60], ["Plan", 150], ["Deliver", 300], ["Close", 455]].map(([t, x]) => `<text class="m-cap" x="${x}" y="110">${t}</text>`).join("")}
        ${[105, 200, 405].map(x => `<rect class="gate" x="${x - 10}" y="140" width="20" height="20" transform="rotate(45 ${x} 150)"/>`).join("")}
        ${[245, 300, 355].map((x, i) => `<circle class="m-ring small" cx="${x}" cy="150" r="22"/><g class="m-spin" style="transform-origin:${x}px 150px;animation-delay:${-i * .7}s"><circle class="m-dot sm" cx="${x}" cy="128" r="5"/></g>`).join("")}
        <text class="m-small" x="300" y="206">Sprints inside the delivery phase</text>
        <text class="m-small" x="105" y="188">Phase gates</text>
      </svg>`
    }
  };
  const meth = $("meth");
  if (meth) {
    const tabs = [...meth.querySelectorAll(".meth-tabs button")];
    const showM = key => {
      const m = M[key];
      tabs.forEach(t => { const on = t.dataset.m === key; t.classList.toggle("on", on); t.setAttribute("aria-selected", on); });
      $("meth-fig").innerHTML = m.svg;
      let html = `<h4>${esc(m.name)}</h4><p class="m-what">${esc(m.what)}</p>`;
      if (m.grid) html += `<div class="m-grid">${m.grid.map(([h, items]) => `<div><b>${esc(h)}</b><ul>${items.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div><p class="m-src">From the Scrum Guide (2020).</p>`;
      else html += `<p class="m-best"><b>Best when</b>${esc(m.best)}</p>${chips(m.keys)}`;
      if (m.proof) html += `<p class="m-proof">${esc(m.proof)}</p>`;
      const c = $("meth-copy"); c.innerHTML = html; c.classList.remove("swap"); void c.offsetWidth; c.classList.add("swap");
    };
    tabs.forEach(t => t.addEventListener("click", () => showM(t.dataset.m)));
    meth.querySelector(".meth-tabs").addEventListener("keydown", e => {
      const i = tabs.findIndex(t => t.classList.contains("on"));
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { const n = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length]; n.focus(); showM(n.dataset.m); }
    });
    showM("scrum");
  }

  /* ---------- principles ---------- */
  const P = [
    ["Adopt a holistic view", "I look at how a decision in one team affects the others, before it becomes their problem."],
    ["Focus on value", "I check deliverables against the outcome they're meant to serve, not just the checklist."],
    ["Embed quality", "Quality goes into the workflow through clear standards and reviews, not a check at the end."],
    ["Lead accountably", "Every task has a named owner, and every decision has someone who answers for it."],
    ["Integrate sustainability", "Plans a team can actually keep up, and results that hold after handover."],
    ["Build empowered teams", "People get the context and authority to make good calls without waiting on me."]
  ];
  const pr = $("princ");
  if (pr) pr.innerHTML = P.map(([t, d], i) => `<li data-pr style="--d:${(i % 3) * 90}ms"><span class="pn">0${i + 1}</span><b>${esc(t)}</b><span class="pd">${esc(d)}</span></li>`).join("");

  /* ---------- reveal ---------- */
  const els = document.querySelectorAll("[data-pr]");
  if (reduce || !("IntersectionObserver" in window)) els.forEach(e => e.classList.add("in"));
  else {
    document.documentElement.classList.add("pm-motion");
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: .12 });
    els.forEach(e => io.observe(e));
  }
}

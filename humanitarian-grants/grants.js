/* Humanitarian Grants Management: lifecycle orbit, competencies, frameworks, budget, motion */
{
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const IMG = "/img/hg/";

  /* ---------- lifecycle ---------- */
  const stages = [
    { t: "Funding Identification", img: "stage1-community.jpg", credit: "Upper Nile, South Sudan · Jane Beesley/Oxfam · CC BY 2.0",
      d: "Mapping donors, scanning for opportunities and making honest go/no-go calls before a proposal is written.",
      k: ["Donor mapping", "Horizon scanning", "Eligibility checks", "Go/No-Go decisions", "Partnership positioning"] },
    { t: "Proposal Development", img: "stage2-registration.jpg", credit: "Upper Nile, South Sudan · Oxfam East Africa · CC BY 2.0",
      d: "Turning assessed needs into a clear intervention logic with results that can actually be measured.",
      k: ["Needs assessment", "Concept note", "Theory of Change", "Logical Framework", "Indicators"] },
    { t: "Budgeting and Negotiation", img: "stage3-cash.jpg", credit: "Malakal, South Sudan · Dauda Koroma/Oxfam · CC BY 2.0",
      d: "Costing every activity, explaining each line and agreeing the final budget with the donor.",
      k: ["Activity-based budgeting", "Direct and indirect costs", "Unit costs", "Budget narrative", "Donor negotiation"] },
    { t: "Grant Implementation", img: "stage4-delivery.jpg", credit: "Mopti, Mali · DFID · CC BY 2.0",
      d: "Reading the agreement closely, setting roles and workplans, then tracking delivery against them.",
      k: ["Agreement review", "Internal kick-off", "Workplans", "Partner coordination", "Procurement planning"] },
    { t: "Monitoring and Reporting", img: "stage5-distribution.jpg", credit: "Liberia · Derek Markwell/DFID · CC BY 2.0",
      d: "Following programme and financial progress together, and reporting to the donor accurately and on time.",
      k: ["Budget vs actual", "Risk monitoring", "Donor reporting", "Safeguarding", "Audit readiness"] },
    { t: "Grant Closeout", img: "stage6-water.jpg", credit: "Kule Camp, Ethiopia · Aimee Brown/Oxfam · CC BY 2.0",
      d: "Final reports, reconciled finances and assets, and lessons carried into the next funding cycle.",
      k: ["Final reports", "Financial reconciliation", "Asset reconciliation", "Audit file", "Lessons learned"] }
  ];
  const orbit = $("orbit");
  if (orbit) {
    const R = 42, pos = (deg, r = R) => { const a = (deg - 90) * Math.PI / 180; return [50 + r * Math.cos(a), 50 + r * Math.sin(a)]; };
    // learning loop arc from stage 06 back to 01
    const [lx0, ly0] = pos(314), [lx1, ly1] = pos(346);
    document.querySelector(".o-loop").setAttribute("d", `M ${lx0} ${ly0} A ${R} ${R} 0 0 1 ${lx1} ${ly1}`);

    $("o-photo").innerHTML = stages.map((s, i) => `<img src="${IMG + s.img}" alt="" ${i ? 'loading="lazy"' : ""} data-i="${i}">`).join("");
    $("o-stages").innerHTML = stages.map((s, i) => {
      const [x, y] = pos(i * 60);
      return `<button type="button" role="tab" class="o-stage" style="left:${x}%;top:${y}%" data-i="${i}" aria-label="Stage ${i + 1}: ${esc(s.t)}"><span class="n">${String(i + 1).padStart(2, "0")}</span><span class="t">${esc(s.t)}</span></button>`;
    }).join("");
    const btns = [...orbit.querySelectorAll(".o-stage")], imgs = [...$("o-photo").querySelectorAll("img")];
    const runner = $("o-runner");
    let cur = -1, timer = null, userTook = false, inView = false, t0 = 0, raf = 0;
    const DUR = 6000;

    function show(i) {
      i = (i + 6) % 6;
      // rotate runner the short way forward
      const prev = cur; cur = i;
      btns.forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-selected", k === i); });
      imgs.forEach((im, k) => im.classList.toggle("on", k === i));
      let target = i * 60;
      if (runner._a !== undefined) { while (target < runner._a) target += 360; if (prev === 5 && i === 0) {} }
      runner._a = target; runner.style.transform = `rotate(${target}deg)`;
      const s = stages[i], cap = $("o-caption");
      cap.classList.remove("swap"); void cap.offsetWidth; cap.classList.add("swap");
      $("o-step").textContent = "Stage " + String(i + 1).padStart(2, "0") + " of 06";
      $("o-title").textContent = s.t;
      $("o-text").textContent = s.d;
      $("o-keys").innerHTML = s.k.map(x => `<li>${esc(x)}</li>`).join("");
      $("o-credit").textContent = s.credit;
      t0 = performance.now();
    }
    function tick(now) {
      if (!userTook && inView && !reduce) {
        const p = Math.min(1, (now - t0) / DUR);
        $("o-bar").style.transform = `scaleX(${p})`;
        if (p >= 1) show(cur + 1);
      }
      raf = requestAnimationFrame(tick);
    }
    const take = i => { userTook = true; $("o-bar").style.transform = "scaleX(1)"; orbit.classList.add("manual"); show(i); };
    btns.forEach(b => b.addEventListener("click", () => take(+b.dataset.i)));
    $("o-prev").addEventListener("click", () => take(cur - 1));
    $("o-next").addEventListener("click", () => take(cur + 1));
    orbit.addEventListener("keydown", e => { if (e.key === "ArrowRight") take(cur + 1); if (e.key === "ArrowLeft") take(cur - 1); });
    runner._a = 0;
    show(0);
    const lifeIO = new IntersectionObserver(es => es.forEach(e => { inView = e.isIntersecting; if (inView) t0 = performance.now(); orbit.classList.toggle("live", inView); }), { threshold: .45 });
    lifeIO.observe(orbit);
    if (reduce) $("o-bar").style.transform = "scaleX(1)";
    raf = requestAnimationFrame(tick);
  }

  /* ---------- competencies ---------- */
  const comps = [
    { t: "Donor Mapping and Funding Strategy", img: "comp-hearing.jpg", credit: "Ethiopia · Aubrey Wade/Oxfam · CC BY 2.0",
      d: "Knowing who funds what, and whether an opportunity is worth pursuing.", k: ["Institutional donors", "UN pooled funds", "Foundations", "Eligibility"] },
    { t: "Proposal Development", img: "comp-mobiliser.jpg", credit: "Ituri, DR Congo · Caroline Gluck/Oxfam · CC BY 2.0",
      d: "Proposals where needs, intervention logic, targets and indicators line up.", k: ["Concept notes", "Theory of Change", "Logframes", "Quality review"] },
    { t: "Humanitarian Budgeting", img: "comp-nutrition.jpg", credit: "Turkana, Kenya · DFID · CC BY 2.0",
      d: "Budgets built up from activities, with every cost explained and fairly allocated.", k: ["Activity-based", "Direct and indirect", "Unit costs", "Cost allocation"] },
    { t: "Due Diligence and Compliance", img: "comp-trucking.jpg", credit: "Kanyaruchinya, DR Congo · Steven van Damme/Oxfam · CC BY 2.0",
      d: "The controls donors check before and during a grant.", k: ["Organisational assessment", "Procurement", "Safeguarding", "Sanctions screening"] },
    { t: "Grant Implementation and Monitoring", img: "comp-latrines.jpg", credit: "South Sudan · Alun McDonald/Oxfam · CC BY 2.0",
      d: "Turning an agreement into a workplan and keeping delivery on track.", k: ["Start-up", "Workplans", "Partner coordination", "MEAL"] },
    { t: "Financial and Narrative Reporting", img: "comp-hygiene.jpg", credit: "Lankien, South Sudan · Aimee Brown/Oxfam · CC BY 2.0",
      d: "Clear reporting on what was spent and what it achieved.", k: ["Expenditure tracking", "Variance analysis", "Donor formats", "Audit readiness"] },
    { t: "Grant Closeout", img: "comp-buckets.jpg", credit: "Upper Nile, South Sudan · Jane Beesley/Oxfam · CC BY 2.0",
      d: "Ending a grant cleanly, with nothing left unreconciled.", k: ["Final reports", "Reconciliation", "Asset management", "Archiving"] }
  ];
  const list = $("cx-list");
  if (list) {
    list.innerHTML = comps.map((c, i) => `<li class="cx-item" data-r><button type="button" class="cx-btn" data-i="${i}" aria-expanded="false"><span class="cx-n">${String(i + 1).padStart(2, "0")}</span><span class="cx-t">${esc(c.t)}</span><span class="cx-arrow" aria-hidden="true">→</span></button>
      <div class="cx-inline"><img src="${IMG + c.img}" alt="" loading="lazy"><p>${esc(c.d)}</p><ul class="cx-keys">${c.k.map(x => `<li>${esc(x)}</li>`).join("")}</ul><p class="credit">${esc(c.credit)}</p></div></li>`).join("");
    $("cx-imgs").innerHTML = comps.map((c, i) => `<img src="${IMG + c.img}" alt="" loading="lazy" data-i="${i}">`).join("");
    const items = [...list.querySelectorAll(".cx-item")], fimgs = [...$("cx-imgs").querySelectorAll("img")];
    let ci = -1;
    const pick = i => {
      if (i === ci) return; ci = i;
      items.forEach((el, k) => { el.classList.toggle("on", k === i); el.querySelector(".cx-btn").setAttribute("aria-expanded", k === i); });
      fimgs.forEach((im, k) => im.classList.toggle("on", k === i));
      const fig = $("cx-fig"); fig.classList.remove("swap"); void fig.offsetWidth; fig.classList.add("swap");
      $("cx-text").textContent = comps[i].d;
      $("cx-keys").innerHTML = comps[i].k.map(x => `<li>${esc(x)}</li>`).join("");
      $("cx-credit").textContent = comps[i].credit;
    };
    list.addEventListener("click", e => { const b = e.target.closest(".cx-btn"); if (b) pick(+b.dataset.i); });
    if (matchMedia("(hover: hover)").matches) list.addEventListener("pointerover", e => { const b = e.target.closest(".cx-btn"); if (b) pick(+b.dataset.i); });
    list.addEventListener("focusin", e => { const b = e.target.closest(".cx-btn"); if (b) pick(+b.dataset.i); });
    pick(0);
  }

  /* ---------- frameworks ---------- */
  const fw = [
    ["Humanitarian quality", [
      ["Sphere Handbook", "Minimum standards for WASH, shelter, food and health that shape proposal targets."],
      ["Core Humanitarian Standard (CHS)", "Nine commitments to affected people that donors use to judge quality."],
      ["Humanitarian Programme Cycle (HPC)", "The coordinated cycle from needs assessment to response planning, funding and review."],
      ["Grand Bargain", "Donor and agency commitments on localisation, cash, flexible funding and simpler reporting."],
      ["IASC guidance", "System-wide guidance on coordination, protection from abuse and accountability."]]],
    ["Donor compliance", [
      ["ECHO Single Form", "The document partners use to propose, update and report on an EU humanitarian action."],
      ["ECHO Model Grant Agreement", "Rules on eligible costs, reporting, visibility and audit for ECHO grants."],
      ["OCHA Country-Based Pooled Funds", "Partner capacity assessment, risk-based grant management and allocation rules."],
      ["HACT", "Harmonised Approach to Cash Transfers: micro-assessments, spot checks and audits of implementing partners."],
      ["2 CFR Part 200", "US Uniform Guidance on allowable costs, procurement and audit for federal awards."]]],
    ["Design and results", [
      ["Theory of Change", "How and why activities are expected to lead to change."],
      ["Logical Framework Approach", "Objectives, results, indicators, verification and assumptions in one matrix."],
      ["Results-Based Management", "Planning, budgeting and reporting focused on results, not activities alone."],
      ["MEAL", "Monitoring, Evaluation, Accountability and Learning across the grant."]]],
    ["Inclusion, protection and cash", [
      ["Washington Group Questions", "A standard way to collect disability data so reach can be disaggregated."],
      ["IASC Disability Inclusion Guidelines", "Practical steps to make each stage of a response accessible."],
      ["Accountability to Affected Populations", "Feedback and complaints channels so communities can shape the response."],
      ["Protection Mainstreaming", "Safety, dignity, meaningful access and participation in every activity."],
      ["CALP Network guidance", "Good practice for cash and voucher assistance."],
      ["Minimum Expenditure Basket", "What a household needs to meet basic needs, used to set cash values."]]]
  ];
  const fwc = $("fw-cols");
  if (fwc) fwc.innerHTML = fw.map(([g, items]) => `<div class="fw-col" data-r><h3>${esc(g)}</h3>${items.map(([n, d]) => `<details><summary>${esc(n)}</summary><p>${esc(d)}</p></details>`).join("")}</div>`).join("");

  /* ---------- budget bars ---------- */
  const bx = $("bx");
  if (bx) {
    const data = [["Cash and fees", 318150], ["Staff", 160000], ["WASH", 104100], ["Transport and logistics", 58800], ["Indirect costs", 48667.5], ["Monitoring and accountability", 23100], ["Field office", 18000], ["Equipment and audit", 13100]];
    const total = 743917.5, max = data[0][1];
    const usd = v => "$" + v.toLocaleString("en-US", { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
    bx.innerHTML = data.map(([n, v]) => `<li tabindex="0"><span class="bx-n">${esc(n)}</span><span class="bx-track"><i style="--w:${(v / max * 100).toFixed(2)}%"></i></span><span class="bx-v">${(v / total * 100).toFixed(1)}%</span><span class="bx-tip">${esc(n)}: ${usd(v)}</span></li>`).join("");
  }

  /* ---------- reveal on scroll ---------- */
  const revealEls = document.querySelectorAll("[data-r], [data-img], .cx-item, .bx");
  if (reduce || !("IntersectionObserver" in window)) revealEls.forEach(el => el.classList.add("in"));
  else {
    document.documentElement.classList.add("motion");
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: .12 });
    revealEls.forEach((el, i) => { el.style.setProperty("--d", (i % 4) * 70 + "ms"); io.observe(el); });
  }

  /* ---------- parallax on photo banners ---------- */
  const par = [...document.querySelectorAll("[data-parallax] img, .hero-x-img img")];
  if (!reduce && par.length) {
    let ticking = false;
    const run = () => {
      ticking = false;
      const vh = innerHeight;
      par.forEach(img => {
        const r = img.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const p = (r.top + r.height / 2 - vh / 2) / vh;
        img.style.setProperty("--py", (p * -60).toFixed(1) + "px");
      });
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
    run();
  }
}

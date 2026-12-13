// NEXORA — interactive pricing experience
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- Billing toggle + animated prices ---------- */
const billingSwitch = document.getElementById("billing-switch");
const billingButtons = { monthly: document.getElementById("monthly"), yearly: document.getElementById("yearly") };
const priceElements = document.querySelectorAll(".price");
const priceUnits = document.querySelectorAll(".price-unit");
const savingLabels = document.querySelectorAll(".saving-label");
const billingNote = document.getElementById("billing-note");
const fmt = (n) => Math.round(n).toLocaleString("en-IN");

function animatePrice(el, target) {
  const start = Number(el.dataset.current ?? el.textContent.replace(/,/g, "")) || 0;
  el.dataset.current = target;
  if (reduceMotion || start === target) { el.textContent = fmt(target); return; }
  const t0 = performance.now();
  const tick = (now) => {
    const p = Math.min((now - t0) / 650, 1);
    el.textContent = fmt(start + (target - start) * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function setBillingPeriod(period) {
  const isYearly = period === "yearly";
  billingSwitch.dataset.period = period;
  priceElements.forEach((p) => animatePrice(p, Number(p.dataset[period])));
  priceUnits.forEach((u, i) => {
    const free = Number(priceElements[i].dataset.monthly) === 0;
    u.textContent = free ? "Always free" : (isYearly ? "per year" : "per month");
  });
  savingLabels.forEach((l) => { l.hidden = !isYearly; });
  Object.entries(billingButtons).forEach(([key, b]) => {
    b.classList.toggle("active", key === period);
    b.setAttribute("aria-pressed", String(key === period));
  });
  billingNote.textContent = isYearly
    ? "Great choice — yearly billing gives you more value."
    : "Flexible monthly billing. No long-term commitment.";
  if (isYearly) burst(billingButtons.yearly);
}
billingButtons.monthly.addEventListener("click", () => setBillingPeriod("monthly"));
billingButtons.yearly.addEventListener("click", () => setBillingPeriod("yearly"));

/* ---------- Card spotlight + 3D tilt ---------- */
document.querySelectorAll(".price-card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
    if (finePointer && !reduceMotion) {
      card.style.setProperty("--ry", `${((x / r.width) - .5) * 9}deg`);
      card.style.setProperty("--rx", `${(.5 - (y / r.height)) * 9}deg`);
    }
  });
  card.addEventListener("pointerleave", () => {
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  });
});

/* ---------- Magnetic CTA buttons ---------- */
if (finePointer && !reduceMotion) {
  document.querySelectorAll(".plan-cta").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.setProperty("--tx", `${(e.clientX - r.left - r.width / 2) * .08}px`);
      btn.style.setProperty("--ty", `${(e.clientY - r.top - r.height / 2) * .22}px`);
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.setProperty("--tx", "0px");
      btn.style.setProperty("--ty", "0px");
    });
  });
}

/* ---------- Headline decode effect ---------- */
const scrambleEl = document.getElementById("scramble");
if (scrambleEl && !reduceMotion) {
  const final = scrambleEl.dataset.text, glyphs = "01<>/\\{}[]#$%&*+=?";
  const t0 = performance.now() + 500;
  scrambleEl.style.minWidth = scrambleEl.offsetWidth + "px";
  const run = (now) => {
    const p = Math.min(Math.max((now - t0) / 1100, 0), 1);
    const reveal = Math.floor(p * final.length);
    scrambleEl.textContent = final.split("").map((ch, i) =>
      ch === " " || i < reveal ? ch : glyphs[Math.floor(Math.random() * glyphs.length)]).join("");
    if (p < 1) requestAnimationFrame(run); else scrambleEl.textContent = final;
  };
  requestAnimationFrame(run);
}

/* ---------- Stats count-up when visible ---------- */
const counters = document.querySelectorAll("[data-count]");
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target, end = Number(el.dataset.count);
    const dec = Number(el.dataset.decimals || 0), suffix = el.dataset.suffix || "";
    const show = (v) => (dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-IN")) + suffix;
    countObserver.unobserve(el);
    if (reduceMotion) { el.textContent = show(end); return; }
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / 1600, 1);
      el.textContent = show(end * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}, { threshold: .5 });
counters.forEach((c) => countObserver.observe(c));

/* ---------- Particle network background ---------- */
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");
const mouse = { x: -9999, y: -9999 };
let particles = [], W = 0, H = 0, bursts = [];

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth; H = window.innerHeight;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = Math.min(Math.floor((W * H) / 18000), 90);
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
    r: Math.random() * 1.4 + .5
  }));
}
window.addEventListener("resize", resize);
window.addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
window.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });

// Confetti-style spark burst when switching to yearly.
function burst(el) {
  if (reduceMotion) return;
  const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const colors = ["#4df2ff", "#8b5cff", "#ff6ad5", "#6df0c8"];
  for (let i = 0; i < 36; i++) {
    const a = Math.random() * Math.PI * 2, s = Math.random() * 4 + 1.5;
    bursts.push({ x: cx, y: cy, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 1, life: 1, c: colors[i % 4] });
  }
}

function frame() {
  ctx.clearRect(0, 0, W, H);
  for (const p of particles) {
    const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
    if (d < 140) { p.vx += (dx / d) * .015; p.vy += (dy / d) * .015; } // gentle repel from cursor
    p.vx *= .995; p.vy *= .995;
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > W) p.vx *= -1;
    if (p.y < 0 || p.y > H) p.vy *= -1;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283);
    ctx.fillStyle = "rgba(160,200,255,.7)"; ctx.fill();
  }
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i], b = particles[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 120) {
        ctx.strokeStyle = `rgba(110,170,255,${(1 - d / 120) * .22})`;
        ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
    const m = Math.hypot(particles[i].x - mouse.x, particles[i].y - mouse.y);
    if (m < 160) {
      ctx.strokeStyle = `rgba(77,242,255,${(1 - m / 160) * .45})`;
      ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
    }
  }
  bursts = bursts.filter((s) => s.life > 0);
  for (const s of bursts) {
    s.x += s.vx; s.y += s.vy; s.vy += .08; s.life -= .02;
    ctx.globalAlpha = Math.max(s.life, 0); ctx.fillStyle = s.c;
    ctx.fillRect(s.x, s.y, 3, 3);
  }
  ctx.globalAlpha = 1;
  if (!reduceMotion) requestAnimationFrame(frame);
}

resize();
frame();

// Always start with the monthly view.
setBillingPeriod("monthly");

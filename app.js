/* =========================================
   DATA: DEV WORK SHOWCASE & DEFAULT NOTES
   ========================================= */
const DISCORD_USER = "ggxyroexe";

const PROJECTS = [
  {
    id: "blackout-showcase",
    title: "BLACKOUT Showcase",
    tag: "FiveM · Custom ImGui",
    categories: ["fivem", "imgui"],
    image: "assets/work-blackout-showcase.jpg",
    portrait: false,
    butterfly: "blue",
    shortDesc:
      "Dark translucent custom ImGui with multi-tab combat controls, live FOV/delay sliders, and custom background theming.",
    role: "Developer · UI & Systems",
    tagline: "Sectioned showcase & full combat/triggerbot ImGui interface.",
    longDesc:
      "Custom dark glass ImGui built for FiveM featuring Aimbot, Hitboxes, Silent Aim, and Triggerbot sub-tabs, live FOV visualization, reaction timing jitter controls, and per-bone hitbox filters with custom wallpaper layering.",
    facts: [
      ["Platform", "FiveM"],
      ["Category", "Custom ImGui"],
      ["Modules", "Aimbot, Hitboxes, Silent Aim, Triggerbot"],
      ["Availability", "DM ggxyroexe for custom devwork"],
    ],
  },
  {
    id: "blackout-v",
    title: "Blackout V",
    tag: "Robrun · Custom ImGui",
    categories: ["robrun", "imgui"],
    image: "assets/work-blackout-v.jpg",
    portrait: false,
    butterfly: "purple",
    shortDesc:
      "Clean sidebar ImGui layout for Robrun with a docked live 3D ESP Preview panel, calibration sliders, and targeting filters.",
    role: "Developer · UI & Systems",
    tagline: "Sidebar ImGui architecture for Robrun with live 3D ESP Preview.",
    longDesc:
      "Polished dark sidebar menu built for Robrun with instant function search, Aim / Visuals / Skins / Misc / Configs navigation, smoothing & sensitivity calibration sliders, LOS visibility checks, and a detached live character ESP Preview window.",
    facts: [
      ["Platform", "Robrun"],
      ["Category", "Custom ImGui & ESP Preview"],
      ["Features", "Aim Assist, Filters, Hitboxes, Live 3D Preview"],
      ["Availability", "DM ggxyroexe for custom devwork"],
    ],
  },
  {
    id: "roblox-module",
    title: "Roblox Module",
    tag: "Roblox · Custom ImGui",
    categories: ["roblox", "imgui"],
    image: "assets/work-roblox-module.jpg",
    portrait: false,
    butterfly: "orange",
    shortDesc:
      "Minimal external ImGui overlay built for Roblox with combat modules, checks, visuals, and player list.",
    role: "Developer · External & UI",
    tagline: "Lightweight dark external ImGui for Roblox.",
    longDesc:
      "Sleek minimal overlay engineered for Roblox featuring Aimbot, Silent, and Trigger combat tabs, hitpart/airpart selectors, smoothing & mouse sensitivity sliders, and Wall / Dead / Team / Forcefield / Knock / FOV / Friend checks.",
    facts: [
      ["Platform", "Roblox"],
      ["Category", "External Overlay & Custom ImGui"],
      ["Modules", "Combat, Visuals, Misc, Utility, Player List"],
      ["Availability", "DM ggxyroexe for custom devwork"],
    ],
  },
  {
    id: "blackout-ios",
    title: "BLACKOUT iOS",
    tag: "FiveM · Custom ImGui",
    categories: ["fivem", "imgui"],
    image: "assets/work-blackout-ios.jpg",
    portrait: true,
    butterfly: "green",
    shortDesc:
      "Custom iPhone-framed mobile-style ImGui overlay in FiveM with native iOS toggle switches and tabbed controls.",
    role: "Developer · Custom ImGui",
    tagline: "iOS phone-frame ImGui overlay with Combat, ESP, Local & Style tabs.",
    longDesc:
      "Unique phone-styled ImGui overlay featuring dynamic island bezel, smooth iOS-style toggles, and compact controls for Godmode, Noclip, No Collision, Invisible, FakeLag, Rapid Fire, Infinite Stamina, and Vehicle Godmode.",
    facts: [
      ["Platform", "FiveM"],
      ["Category", "Custom ImGui (iOS Theme)"],
      ["Tabs", "Combat, ESP, Local, Style"],
      ["Availability", "DM ggxyroexe for custom devwork"],
    ],
  },
];

const DEFAULT_NOTES = [];

const BUTTERFLY_PALETTES = {
  blue: ["#38bdf8", "#0284c7", "#bae6fd"],
  purple: ["#c084fc", "#7e22ce", "#e9d5ff"],
  orange: ["#fb923c", "#ea580c", "#fed7aa"],
  green: ["#4ade80", "#16a34a", "#bbf7d0"],
};

function butterflySVG(colorKey = "blue") {
  const [c1, c2, c3] = BUTTERFLY_PALETTES[colorKey] || BUTTERFLY_PALETTES.blue;
  return `
    <svg viewBox="0 0 12 10" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="1" y="1" width="3" height="3" fill="${c1}"/>
      <rect x="8" y="1" width="3" height="3" fill="${c1}"/>
      <rect x="2" y="2" width="1" height="1" fill="${c3}"/>
      <rect x="9" y="2" width="1" height="1" fill="${c3}"/>
      <rect x="0" y="2" width="1" height="2" fill="${c2}"/>
      <rect x="11" y="2" width="1" height="2" fill="${c2}"/>
      <rect x="2" y="4" width="3" height="3" fill="${c2}"/>
      <rect x="7" y="4" width="3" height="3" fill="${c2}"/>
      <rect x="1" y="5" width="2" height="2" fill="${c1}"/>
      <rect x="9" y="5" width="2" height="2" fill="${c1}"/>
      <rect x="5" y="2" width="2" height="6" fill="#111111"/>
      <rect x="4" y="1" width="1" height="1" fill="#111111"/>
      <rect x="7" y="1" width="1" height="1" fill="#111111"/>
    </svg>
  `;
}

/* =========================================
   TOAST & CLIPBOARD
   ========================================= */
let toastTimer = null;
const toastEl = document.getElementById("toast");

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
}

async function copyDiscord(evt) {
  try {
    await navigator.clipboard.writeText(DISCORD_USER);
    showToast(`copied ${DISCORD_USER} — dm for devwork`);
  } catch {
    showToast(`discord: ${DISCORD_USER}`);
  }
  if (evt && evt.clientX) {
    spawnButterflyBurst(evt.clientX, evt.clientY, 4);
  }
}

/* =========================================
   SPA ROUTING (HQ / WORK / NOTES / DEVWORK)
   ========================================= */
const ROUTE_TITLES = {
  home: "@ggxyroexe",
  work: "showcase - @ggxyroexe",
  notes: "guest book - @ggxyroexe",
  devwork: "dev work - @ggxyroexe",
};

function navigate(route) {
  if (!ROUTE_TITLES[route]) route = "home";

  document.querySelectorAll(".view").forEach((v) => v.classList.remove("is-active"));
  const target = document.getElementById(`view-${route}`);
  if (target) target.classList.add("is-active");

  document.querySelectorAll(".nav-tab").forEach((tab) => {
    const active = tab.dataset.route === route;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  document.title = ROUTE_TITLES[route];
  if (location.hash !== `#${route}`) {
    history.replaceState(null, "", `#${route}`);
  }
}

document.querySelectorAll("[data-route]").forEach((el) => {
  el.addEventListener("click", (e) => {
    navigate(el.dataset.route);
    if (e.clientX) spawnButterflyBurst(e.clientX, e.clientY, 3);
  });
});

/* =========================================
   3D TILT PROFILE CARD & VIEW COUNTER
   ========================================= */
const profileCard = document.getElementById("profile-card");
if (profileCard) {
  profileCard.addEventListener("pointermove", (e) => {
    const r = profileCard.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    profileCard.style.setProperty("--rx", `${(-ny * 10).toFixed(2)}deg`);
    profileCard.style.setProperty("--ry", `${(nx * 12).toFixed(2)}deg`);
    profileCard.style.setProperty("--px", `${(-nx * 14).toFixed(1)}px`);
    profileCard.style.setProperty("--py", `${(-ny * 14).toFixed(1)}px`);
  });

  profileCard.addEventListener("pointerleave", () => {
    profileCard.style.setProperty("--rx", "0deg");
    profileCard.style.setProperty("--ry", "0deg");
    profileCard.style.setProperty("--px", "0px");
    profileCard.style.setProperty("--py", "0px");
  });

  profileCard.addEventListener("click", copyDiscord);
  profileCard.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      copyDiscord();
    }
  });
}

(function initViews() {
  const key = "ggxyroexe_views_v1";
  const count = Number(localStorage.getItem(key) || 411) + 1;
  localStorage.setItem(key, String(count));
  const el = document.getElementById("view-counter");
  if (el) el.textContent = String(count);
})();

/* =========================================
   SHOWCASE RENDER & FILTERING
   ========================================= */
const workListEl = document.getElementById("work-list");

function renderWork(filter = "all") {
  const items =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(filter));

  workListEl.innerHTML = items
    .map(
      (p, idx) => `
      <article class="work-item" style="animation-delay:${idx * 55}ms">
        <div class="work-butterfly">${butterflySVG(p.butterfly)}</div>
        <div class="work-preview ${p.portrait ? "is-portrait" : ""}" data-open-project="${p.id}">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
        </div>
        <div class="work-title-row">
          <h2 class="work-name">${p.title}</h2>
          <span class="work-tag">${p.tag}</span>
        </div>
        <p class="work-desc">${p.shortDesc}</p>
        <p class="work-role">${p.role}</p>
        <div class="work-links">
          <button class="work-read" data-open-project="${p.id}">Read more</button>
          <button class="work-dm copy-discord">dm: ${DISCORD_USER}</button>
        </div>
      </article>
    `
    )
    .join("");
}

document.querySelectorAll(".filter-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("is-active"));
    pill.classList.add("is-active");
    renderWork(pill.dataset.filter);
  });
});

/* =========================================
   MODALS (PROJECT, COMMISSIONS, GUEST BOOK)
   ========================================= */
const projectModal = document.getElementById("project-modal");
const commissionsModal = document.getElementById("commissions-modal");
const noteModal = document.getElementById("note-modal");

function closeAllModals() {
  [projectModal, commissionsModal, noteModal].forEach((m) => (m.hidden = true));
}

function openProjectModal(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  document.getElementById("pm-img").src = p.image;
  document.getElementById("pm-img").alt = p.title;
  document.getElementById("pm-title").textContent = p.title;
  document.getElementById("pm-tagline").textContent = p.tagline;
  document.getElementById("pm-desc").textContent = p.longDesc;
  document.getElementById("pm-facts").innerHTML = p.facts
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
    .join("");
  projectModal.hidden = false;
}

document.addEventListener("click", (e) => {
  const projBtn = e.target.closest("[data-open-project]");
  if (projBtn) {
    openProjectModal(projBtn.dataset.openProject);
    return;
  }

  const copyBtn = e.target.closest(".copy-discord");
  if (copyBtn) {
    copyDiscord(e);
    return;
  }

  if (e.target.closest("[data-close-modal]") || e.target.classList.contains("modal-scrim")) {
    closeAllModals();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAllModals();
});

document.getElementById("open-commissions-btn")?.addEventListener("click", () => {
  commissionsModal.hidden = false;
});

document.getElementById("pm-commission-btn")?.addEventListener("click", () => {
  projectModal.hidden = true;
  commissionsModal.hidden = false;
});

/* =========================================
   GUEST BOOK (LOCALSTORAGE PERSISTED)
   ========================================= */
const NOTES_KEY = "ggxyroexe_notes_v2";
const noteWallEl = document.getElementById("note-wall");
const notesCountEl = document.getElementById("notes-count");
const noteForm = document.getElementById("note-form");
const noteMsgInput = document.getElementById("note-message");
const noteCharCount = document.getElementById("note-char-count");
const noteImageInput = document.getElementById("note-image");
const uploadLabel = document.getElementById("upload-label");

let pendingImageData = null;

function loadNotes() {
  try {
    const raw = localStorage.getItem(NOTES_KEY);
    return raw ? JSON.parse(raw) : DEFAULT_NOTES;
  } catch {
    return DEFAULT_NOTES;
  }
}

function saveNotes(notes) {
  try {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  } catch {
    // ignore storage quota errors
  }
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderNotes() {
  const notes = loadNotes();
  notesCountEl.textContent = `${notes.length} note${notes.length === 1 ? "" : "s"}`;
  if (!notes.length) {
    noteWallEl.innerHTML = `<p class="notes-empty">No notes yet. Click "Leave a note" to sign the guest book.</p>`;
    return;
  }
  noteWallEl.innerHTML = notes
    .map(
      (n, idx) => `
      <article class="sticky-note" data-tone="${n.tone ?? idx % 3}" style="--tilt:${n.tilt ?? 0}deg; animation-delay:${idx * 40}ms">
        ${n.image ? `<img class="sticky-img" src="${n.image}" alt="Note attachment" />` : ""}
        <p class="sticky-msg">${escapeHTML(n.message)}</p>
        <div class="sticky-foot">
          <span>@${escapeHTML(n.author || "anonymous")}</span>
          <span>${escapeHTML(n.time || "just now")}</span>
        </div>
      </article>
    `
    )
    .join("");
}

document.getElementById("open-note-modal")?.addEventListener("click", () => {
  noteModal.hidden = false;
  noteMsgInput.focus();
});

noteMsgInput?.addEventListener("input", () => {
  noteCharCount.textContent = `${noteMsgInput.value.length}/160`;
});

noteImageInput?.addEventListener("change", () => {
  const file = noteImageInput.files?.[0];
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) {
    showToast("image must be under 2 MB");
    noteImageInput.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    pendingImageData = reader.result;
    uploadLabel.textContent = `Attached: ${file.name}`;
  };
  reader.readAsDataURL(file);
});

noteForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const message = noteMsgInput.value.trim();
  if (!message) return;
  const author = document.getElementById("note-author").value.trim() || "anonymous";
  const notes = loadNotes();
  notes.unshift({
    author,
    message,
    image: pendingImageData,
    time: "just now",
    tone: Math.floor(Math.random() * 3),
    tilt: Number((Math.random() * 4.8 - 2.4).toFixed(2)),
  });
  saveNotes(notes);
  renderNotes();
  noteForm.reset();
  pendingImageData = null;
  uploadLabel.textContent = "Add a picture or GIF (optional)";
  noteCharCount.textContent = "0/160";
  closeAllModals();
  showToast("note stuck to the wall");
});

/* =========================================
   FLOATING PIXEL BUTTERFLY FLOCK & FX
   ========================================= */
const flockEl = document.getElementById("butterfly-flock");
const fxLayer = document.getElementById("fx-layer");

function initFlock() {
  const specs = [
    { color: "blue", left: "47.5%", top: "14%", delay: "0s" },
    { color: "orange", left: "49.5%", top: "12.5%", delay: "0.7s" },
    { color: "purple", left: "49%", top: "16%", delay: "1.3s" },
    { color: "green", left: "48.8%", top: "18.5%", delay: "0.4s" },
  ];
  flockEl.innerHTML = specs
    .map(
      (s) => `
      <div class="butterfly" style="left:${s.left}; top:${s.top}; animation-delay:${s.delay}">
        ${butterflySVG(s.color)}
      </div>
    `
    )
    .join("");
}

function spawnButterflyBurst(clientX, clientY, count = 4) {
  const frameRect = document.getElementById("main").getBoundingClientRect();
  const x = clientX - frameRect.left;
  const y = clientY - frameRect.top;
  const keys = Object.keys(BUTTERFLY_PALETTES);

  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.className = "fx-burst";
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.8;
    const dist = 34 + Math.random() * 46;
    el.style.left = `${x - 9}px`;
    el.style.top = `${y - 8}px`;
    el.style.setProperty("--dx", `${(Math.cos(angle) * dist).toFixed(1)}px`);
    el.style.setProperty("--dy", `${(Math.sin(angle) * dist - 14).toFixed(1)}px`);
    el.style.setProperty("--rot", `${(Math.random() * 50 - 25).toFixed(1)}deg`);
    el.innerHTML = butterflySVG(keys[Math.floor(Math.random() * keys.length)]);
    fxLayer.appendChild(el);
    setTimeout(() => el.remove(), 1150);
  }
}

/* =========================================
   MONOCHROME FLOWING SILK CANVAS
   ========================================= */
(function initSilkCanvas() {
  const canvas = document.getElementById("silk-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let t = 0;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width;
    h = rect.height;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener("resize", resize);

  const ribbons = [
    { amp: 95, freq: 0.0022, speed: 0.0045, yOff: 0.28, width: 160, alpha: 0.065 },
    { amp: 130, freq: 0.0017, speed: -0.0035, yOff: 0.52, width: 210, alpha: 0.055 },
    { amp: 85, freq: 0.0028, speed: 0.0055, yOff: 0.72, width: 140, alpha: 0.05 },
    { amp: 115, freq: 0.002, speed: 0.003, yOff: 0.42, width: 90, alpha: 0.075 },
  ];

  function draw() {
    t += 1;
    ctx.clearRect(0, 0, w, h);

    for (const r of ribbons) {
      ctx.save();
      ctx.beginPath();
      const baseY = h * r.yOff;
      for (let x = -40; x <= w + 40; x += 28) {
        const y =
          baseY +
          Math.sin(x * r.freq + t * r.speed) * r.amp +
          Math.cos(x * r.freq * 0.6 - t * r.speed * 0.7) * (r.amp * 0.45);
        if (x === -40) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      const grad = ctx.createLinearGradient(0, baseY - r.width, w, baseY + r.width);
      grad.addColorStop(0, "rgba(255,255,255,0)");
      grad.addColorStop(0.35, `rgba(255,255,255,${r.alpha})`);
      grad.addColorStop(0.65, `rgba(220,220,230,${r.alpha * 1.15})`);
      grad.addColorStop(1, "rgba(255,255,255,0)");

      ctx.strokeStyle = grad;
      ctx.lineWidth = r.width;
      ctx.lineCap = "round";
      ctx.filter = "blur(28px)";
      ctx.stroke();
      ctx.restore();
    }

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
})();

/* =========================================
   INIT
   ========================================= */
renderWork("all");
renderNotes();
initFlock();

const initialRoute = (location.hash || "#home").replace("#", "");
navigate(ROUTE_TITLES[initialRoute] ? initialRoute : "home");

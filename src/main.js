import { data, gallery } from "./data.js";

/* ---------- icons ---------- */
const G = {
  user: "<circle cx='12' cy='8' r='4'/><path d='M4 21c0-4 4-6 8-6s8 2 8 6'/>",
  chart: "<path d='M4 20V11M10 20V5M16 20v-7M22 20H2'/>",
  compass: "<circle cx='12' cy='12' r='9'/><path d='m15.5 8.5-2 5-5 2 2-5z'/>",
  trend: "<path d='m3 17 6-6 4 4 8-8'/><path d='M15 7h6v6'/>",
  cap: "<path d='m2 9 10-5 10 5-10 5z'/><path d='M6 11v5c0 1 3 3 6 3s6-2 6-3v-5'/>",
  brief: "<rect x='3' y='7' width='18' height='13' rx='2'/><path d='M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18'/>",
  mail: "<rect x='3' y='5' width='18' height='14' rx='2'/><path d='m3 7 9 6 9-6'/>",
  crown: "<path d='m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5z'/>",
  palette: "<path d='M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2 1.5-2h2a4 4 0 0 0 4-4c0-5-4-10-9-10z'/><circle cx='7.5' cy='11' r='.9'/><circle cx='12' cy='7.5' r='.9'/><circle cx='16.5' cy='10' r='.9'/>",
  share: "<circle cx='6' cy='12' r='2.5'/><circle cx='18' cy='6' r='2.5'/><circle cx='18' cy='18' r='2.5'/><path d='m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6'/>",
  chat: "<path d='M21 12a8 8 0 0 1-11.5 7.2L3 21l1.8-6A8 8 0 1 1 21 12z'/>",
  play: "<rect x='3' y='5' width='18' height='14' rx='4'/><path d='m10 9 5 3-5 3z'/>",
  book: "<path d='M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z'/><path d='M5 17a3 3 0 0 1 3-3h11'/>",
  sliders: "<path d='M4 7h10M18 7h2M4 17h2M10 17h10'/><circle cx='16' cy='7' r='2'/><circle cx='8' cy='17' r='2'/>",
  bag: "<path d='M5 8h14l-1 12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z'/><path d='M9 10V7a3 3 0 0 1 6 0v3'/>",
  spark: "<path d='M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z'/><path d='M19 16v4M17 18h4'/>",
  quote: "<g fill='currentColor' stroke='none'><circle cx='7' cy='7.2' r='4'/><path d='M11 7.2C11 12.4 9 16.2 4 18.8l-.7-1.5C6 15.4 6.9 13.4 7 10.8V7.2z'/><circle cx='18' cy='7.2' r='4'/><path d='M22 7.2C22 12.4 20 16.2 15 18.8l-.7-1.5C17 15.4 17.9 13.4 18 10.8V7.2z'/></g>",
  ig: "<rect x='3' y='3' width='18' height='18' rx='5'/><circle cx='12' cy='12' r='4'/><circle cx='17.4' cy='6.6' r='.6'/>",
  x: "<g fill='currentColor' stroke='none'><path d='M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93zM17.61 20.64h2.04L6.49 3.24H4.3z'/></g>",
  fb: "<g fill='currentColor' stroke='none'><path d='M14 8.5V6.9c0-.8.2-1.2 1.4-1.2H17V2.2c-.4 0-1.5-.2-2.7-.2C11.6 2 10 3.6 10 6.5v2H7v3.8h3V22h4v-9.7h3l.6-3.8z'/></g>",
  tt: "<g fill='currentColor' stroke='none'><path d='M12.5.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z'/></g>",
};
const svg = (name, size = 26) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${G[name] || ""}</svg>`;

/* ---------- data wiring ---------- */
const { links: L, email: EMAIL } = data;

const FOLDERS = {
  a: {
    title: "Analyst",
    sub: "Think. Analyse. Build.",
    wall: "images/wall-analyst.jpg",
    apps: [
      { icon: "compass", label: "My Journey", tone: "blue", page: "journey" },
      { icon: "trend", label: "My Work", tone: "blue", page: "work" },
      { icon: "cap", label: "Launchpad", tone: "gold", page: "launchpad" },
      { icon: "brief", label: "Consulting", tone: "clay", href: data.siteA },
      { icon: "share", label: "Socials", tone: "olive", page: "nsoc" },
      { icon: "mail", label: "Enquiries", tone: "stone", page: "enq" },
    ],
  },
  b: {
    title: "Artist",
    sub: "Create. Express. Experience.",
    wall: "images/wall-artist.jpg",
    apps: [
      { icon: "crown", label: "Cinderella", tone: "gold", href: data.siteB },
      { icon: "palette", label: "Creative Work", tone: "rose", page: "creative" },
      { icon: "share", label: "Socials", tone: "rose", page: "asoc" },
      { icon: "mail", label: "Enquiries", tone: "clay", href: `mailto:${EMAIL}?subject=Cinderella%20Experience%20enquiry` },
    ],
  },
};

const HOME = [
  { icon: "user", label: "Profile", tone: "clay", page: "about" },
  { folder: "a", label: "Analyst" },
  { folder: "b", label: "Artist" },
  { icon: "book", label: "Notes", tone: "gold", page: "journal" },
  { icon: "play", label: "Content", tone: "olive", page: "content" },
  { icon: "mail", label: "Contact", tone: "stone", page: "contact" },
  { icon: "chat", label: "Concerned Parties", tone: "espresso", page: "cp" },
  { icon: "quote", label: "Stolen Sayings", tone: "ochre", page: "stolen" },
  { icon: "bag", label: "Store", tone: "forest", href: "https://selar.com/m/edemaco" },
  { icon: "sliders", label: "Settings", tone: "ash", page: "settings" },
];

const DOCK = [
  { icon: "ig", tone: "rose", href: L.ig, label: "Instagram" },
  { icon: "tt", tone: "espresso", href: L.tt, label: "TikTok" },
  { icon: "x", tone: "stone", href: L.x, label: "X" },
  { icon: "fb", tone: "blue", href: L.fb, label: "Facebook" },
];

/* ---------- elements ---------- */
const $ = (s) => document.querySelector(s);
const phone = $("#phone");
const screenEl = $("#screen");
const home = $("#home");
const lock = $("#lock");
const folder = $("#folder");
const page = $("#page");
const pageBody = $("#pageBody");
const appTitle = $("#appTitle");
const lightbox = $("#lightbox");
const lbImg = $("#lbImg");
const lbCount = $("#lbCount");

const WALLS = ["paper", "portrait", "analyst", "artist"];
let wall = localStorage.getItem("seun-wall") || "paper";
let state = "lock";
let appKey = null;
let view = null;

/* ---------- clock ---------- */
const timeText = () => {
  const d = new Date();
  let t = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  return t.replace(/\s?[AP]M/i, "").trim();
};
const pad = (n) => String(n).padStart(2, "0");
function tick() {
  const d = new Date();
  const t = `${d.getHours() % 12 || 12}:${pad(d.getMinutes())}`;
  $("#clock").textContent = t;
  $("#sbTime").textContent = t;
  const long = d.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" });
  const short = d.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" });
  $("#dateLine").textContent = long;
  $("#homeDate").textContent = short.toUpperCase();
  const h = d.getHours();
  $("#greeting").textContent = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}

/* ---------- device fit ---------- */
function fit() {
  if (window.innerWidth <= 560) {
    phone.style.setProperty("--s", 1);
    phone.style.marginBottom = "0px";
    return;
  }
  const s = Math.max(0.6, Math.min(1, (window.innerHeight - 132) / 844, (window.innerWidth - 48) / 390));
  phone.style.setProperty("--s", s.toFixed(3));
  phone.style.marginBottom = `${(s - 1) * 844}px`;
}

/* ---------- wallpapers ---------- */
function setWall(name, save = true) {
  wall = name;
  phone.dataset.wall = name;
  document.querySelectorAll(".wall").forEach((w) => w.classList.toggle("on", w.dataset.name === name));
  if (save) localStorage.setItem("seun-wall", name);
  document.querySelectorAll("[data-wallpick]").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.wallpick === name))
  );
}

/* ---------- home render ---------- */
function iconHTML(icon, tone, size = 26) {
  return `<span class="ico" data-tone="${tone}">${svg(icon, size)}</span>`;
}
function folderHTML(key) {
  const f = FOLDERS[key];
      return `<span class="ico ico-folder" data-tone="${key === "a" ? "blue" : "rose"}">${f.apps
    .slice(0, 4)
    .map((a) => `<i data-tone="${a.tone}">${svg(a.icon, 12)}</i>`)
    .join("")}</span>`;
}

function makeApp(item, i, onOpenFolder) {
  const el = document.createElement(item.href ? "a" : "button");
  el.className = "ap";
  el.style.setProperty("--i", i);
  if (item.href) {
    el.href = item.href;
    if (!item.href.startsWith("mailto")) {
      el.target = "_blank";
      el.rel = "noopener";
    }
  } else {
    el.type = "button";
  }
  el.setAttribute("aria-label", item.label);
  el.innerHTML =
    (item.folder ? folderHTML(item.folder) : iconHTML(item.icon, item.tone)) +
    `<span class="ap-label">${item.label}</span>`;
  if (item.page) el.addEventListener("click", () => openApp(item.page, el));
  if (item.folder) el.addEventListener("click", () => onOpenFolder(item.folder, el));
  return el;
}

function renderHome() {
  const grid = $("#homeGrid");
  grid.innerHTML = "";
  HOME.forEach((item, i) => grid.appendChild(makeApp(item, i, openFolder)));

  const rail = document.createElement("div");
  rail.className = "rail";
  rail.innerHTML = `<button class="rail-head" type="button" aria-label="Open Creative Work">Recent work <span>View all</span></button>
    <div class="rail-photos">${[3, 9, 14]
      .map(
        (n) => `<button type="button" aria-label="Open Creative Work"><img src="${gallery[n - 1]}" alt="Recent creative work" loading="lazy"></button>`
      )
      .join("")}</div>`;
  rail.addEventListener("click", (e) => openApp("creative", e.target.closest("button") || rail));
  home.insertBefore(rail, $("#dock"));

  const dock = $("#dock");
  dock.innerHTML = "";
  DOCK.forEach((d, i) => dock.appendChild(makeApp(d, i + 10, openFolder)));
}

/* ---------- folder ---------- */
function openFolder(key, el) {
  const f = FOLDERS[key];
  folder.dataset.folder = key;
  $("#folderBg").style.backgroundImage = `url(${f.wall})`;
  const av = $("#folderAvatar");
  av.style.backgroundImage = `url(${f.wall})`;
  $("#folderTitle").textContent = f.title;
  $("#folderSub").textContent = f.sub;
  const grid = $("#folderGrid");
  grid.innerHTML = "";
  f.apps.forEach((item, i) => {
    const a = makeApp(item, i, openFolder);
    a.addEventListener("click", () => closeFolder(false));
    grid.appendChild(a);
  });
  folder.classList.add("on");
  folder.setAttribute("aria-hidden", "false");
  home.setAttribute("aria-hidden", "true");
  screenEl.classList.add("folder-open");
  state = "folder";
  screenEl.dataset.state = state;
}
function closeFolder(restoreHome = true) {
  folder.classList.remove("on");
  screenEl.classList.remove("folder-open");
  folder.setAttribute("aria-hidden", "true");
  if (restoreHome) {
    home.setAttribute("aria-hidden", "false");
    state = "home";
    screenEl.dataset.state = state;
  }
}

/* ---------- app page ---------- */
function originOf(el) {
  const sr = screenEl.getBoundingClientRect();
  const scale = sr.width / screenEl.offsetWidth || 1;
  const node = el?.querySelector(".ico") || el;
  const target = node?.getBoundingClientRect();
  if (!target) return [0, 0];
  return [
    (target.left + target.width / 2 - (sr.left + sr.width / 2)) / scale,
    (target.top + target.height / 2 - (sr.top + sr.height / 2)) / scale,
  ];
}

function setView(html, title, opts = {}) {
  pageBody.innerHTML = html;
  appTitle.textContent = title;
  view = opts.view || null;
  pageBody.scrollTop = 0;
}

function openApp(key, el) {
  const [ox, oy] = originOf(el);
  page.style.setProperty("--ox", `${ox}px`);
  page.style.setProperty("--oy", `${oy}px`);
  appKey = key;
  renderPage(key);
  page.classList.add("open");
  page.setAttribute("aria-hidden", "false");
  state = "app";
  screenEl.dataset.state = state;
  setTimeout(() => pageBody.focus({ preventScroll: true }), 260);
}

function closeApp() {
  page.classList.remove("open");
  page.setAttribute("aria-hidden", "true");
  appKey = null;
  view = null;
  state = home.classList.contains("on") ? "home" : "lock";
  screenEl.dataset.state = state;
}

function back() {
  if (view === "note") {
    renderNotes();
    return;
  }
  closeApp();
}

/* ---------- pages ---------- */
const clean = (html) =>
  html
    .replaceAll("var(--img-blue)", "url(/images/wall-analyst.jpg)")
    .replaceAll("var(--img-pink)", "url(/images/wall-artist.jpg)");

function formHTML(chips, placeholder) {
  return `<div class="form">
    <p class="muted">I’m interested in…</p>
    <div class="chips">${chips.map((c) => `<button type="button" aria-pressed="false">${c}</button>`).join("")}</div>
    <input id="nm" placeholder="Your name" aria-label="Your name" autocomplete="name">
    <input id="em" type="email" placeholder="Your email" aria-label="Your email" autocomplete="email">
    <textarea id="msg" rows="4" placeholder="${placeholder}" aria-label="Your message"></textarea>
    <button class="btn" id="send" type="button">Send message</button>
    <p class="thanks" id="thanks"></p>
  </div>`;
}

function renderPage(key) {
  const p = data.pages[key];
  if (key === "journal") return renderNotes();
  if (key === "creative") return renderCreative();
  if (key === "contact") {
    return setView(
      `<div class="prose"><h1>Say hello</h1>
        <p class="muted">Collaborations, partnerships, speaking and general questions.</p>
        ${formHTML(["Collaboration", "Brand partnership", "Speaking", "General"], "Your message")}
      </div>`,
      "Contact"
    );
  }
  if (key === "enq") {
    return setView(
      `<div class="prose"><h1>Business enquiries</h1>
        <p class="muted">Tell me what you need and I’ll get back to you.</p>
        ${formHTML(["Consulting", "Analyst Launchpad", "Speaking", "Other"], "Tell me about your project")}
      </div>`,
      "Enquiries"
    );
  }
  if (key === "settings") return renderSettings();
  if (!p) return;
  setView(`<div class="prose">${clean(p.html)}</div>`, p.title);
}

function renderNotes() {
  const cats = data.notes;
  const html = `<div class="notes-head">
      <h1>Notes</h1>
      <p>Thoughts, experiences and things I’m figuring out along the way.</p>
    </div>
    <div class="ncs">
      ${cats
        .map(
          (c, i) => `<button class="nc" type="button" data-note="${i}">
            <span class="nc-ico" data-tone="${c.tone}">${svg(c.icon, 18)}</span>
            <span><b>${c.title}</b><span>${c.desc}</span></span>
            <span class="nc-arrow">›</span>
          </button>`
        )
        .join("")}
    </div>`;
  view = null;
  setView(html, "Notes");
}

function renderNote(i) {
  const c = data.notes[i];
  const html = `<button class="crumb" data-crumb="1">‹ Notes</button>
    <div class="notes-head" style="margin-bottom:14px">
      <h1>${c.title}</h1>
      <p>${c.desc}</p>
    </div>
    <div class="essays">
      ${c.items
        .map(
          (a) => `<details class="essay">
            <summary>${a[0]}</summary>
            <div data-body><div class="prose">${a[1]}</div></div>
          </details>`
        )
        .join("")}
    </div>`;
  setView(html, "Notes", { view: "note" });
}

function renderCreative() {
  const html = `<div class="prose">
      <div class="himg" style="background-image:url(/images/wall-artist.jpg);background-position:center 62%"></div>
      <h1>Creative Work</h1>
      <p>Projects, collaborations and events.</p>
      <div class="photos">
        ${gallery
          .map(
            (src, i) => `<button type="button" data-g="${i}" aria-label="View photo ${i + 1} of ${gallery.length}">
              <img src="${src}" alt="Creative work photo ${i + 1}" loading="lazy" decoding="async">
            </button>`
          )
          .join("")}
      </div>
    </div>`;
  setView(html, "Creative Work");
}

function renderSettings() {
  const walls = [
    ["paper", "Paper"],
    ["portrait", "Portrait"],
    ["analyst", "Analyst"],
    ["artist", "Artist"],
  ];
  const html = `<div class="settings">
    <div class="notes-head"><h1>Settings</h1><p>Four wallpapers, less motion if you want it. Your choice is saved.</p></div>
    <section class="set-group">
      <p class="set-label">Wallpaper</p>
      <div class="walls-pick">
        ${walls
          .map(
            ([k, n]) => `<button class="wall-pick" type="button" data-wallpick="${k}" aria-pressed="${k === wall}">
              <span class="wall-swatch" style="${k === "paper" ? "" : `background-image:url(/images/wall-${k}.jpg)`}"></span>
              <span>${n}</span>
            </button>`
          )
          .join("")}
      </div>
    </section>
    <section class="set-group">
      <p class="set-label">Motion</p>
      <button class="set-row" type="button" data-motion>
        <span>Reduce motion<small>Shortens every transition on the phone.</small></span>
        <span class="switch" role="switch" aria-checked="${document.documentElement.classList.contains("reduce-motion")}"></span>
      </button>
    </section>
    <section class="set-group">
      <p class="set-label">Phone</p>
      <button class="set-row" type="button" data-act="lock">
        <span>Lock screen<small>Go back to where it began.</small></span>
        <span class="nc-arrow">›</span>
      </button>
      <a class="set-row" href="https://selar.com/m/edemaco" target="_blank" rel="noopener">
        <span>Store<small>Prints, pieces and things.</small></span>
        <span class="nc-arrow">›</span>
      </a>
      <a class="set-row" href="mailto:${EMAIL}">
        <span>Email<small>${EMAIL}</small></span>
        <span class="nc-arrow">›</span>
      </a>
    </section>
    <p class="set-foot">SEUN OS 2.0 — designed like a phone, written like a letter. Set in Instrument Serif and Instrument Sans.</p>
  </div>`;
  setView(html, "Settings");
}

/* ---------- lightbox ---------- */
let lbIndex = 0;
let lbPointer = null;
function showLb(i) {
  lbIndex = (i + gallery.length) % gallery.length;
  lbImg.src = gallery[lbIndex];
  lbImg.alt = `Creative work photo ${lbIndex + 1}`;
  lbCount.textContent = `${lbIndex + 1} / ${gallery.length}`;
}
function openLb(i) {
  showLb(i);
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  $("#lbClose").focus();
}
function closeLb() {
  if (!lightbox.classList.contains("open")) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

/* ---------- lock ---------- */
function unlock() {
  if (lock.classList.contains("gone")) return;
  lock.classList.add("gone");
  lock.setAttribute("aria-hidden", "true");
  home.classList.add("on");
  home.setAttribute("aria-hidden", "false");
  state = "home";
  screenEl.dataset.state = state;
}
function relock() {
  closeLb();
  closeFolder();
  closeApp();
  home.classList.remove("on");
  home.setAttribute("aria-hidden", "true");
  lock.classList.remove("gone");
  lock.style.transform = "";
  lock.setAttribute("aria-hidden", "false");
  state = "lock";
  screenEl.dataset.state = state;
}
function goHome() {
  closeLb();
  closeFolder();
  if (page.classList.contains("open")) closeApp();
  home.setAttribute("aria-hidden", "false");
  state = "home";
  screenEl.dataset.state = state;
}

/* ---------- interactions ---------- */
renderHome();
setWall(wall, false);
tick();
setInterval(tick, 15000);
fit();
window.addEventListener("resize", fit);

$("#unlockBtn").addEventListener("click", unlock);
$("#back").addEventListener("click", back);
$("#folderClose").addEventListener("click", () => closeFolder());
folder.addEventListener("click", (e) => {
  if (!e.target.closest(".folder-panel")) closeFolder();
});
$("#homebar").addEventListener("click", goHome);
$("#lbClose").addEventListener("click", closeLb);
$("#lbPrev").addEventListener("click", () => showLb(lbIndex - 1));
$("#lbNext").addEventListener("click", () => showLb(lbIndex + 1));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLb();
});
lightbox.addEventListener("pointerdown", (e) => {
  if (!e.target.closest("button")) lbPointer = e.clientX;
});
lightbox.addEventListener("pointerup", (e) => {
  if (lbPointer === null) return;
  const dx = e.clientX - lbPointer;
  lbPointer = null;
  if (dx < -40) showLb(lbIndex + 1);
  else if (dx > 40) showLb(lbIndex - 1);
});

document.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("open")) {
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowRight") showLb(lbIndex + 1);
    if (e.key === "ArrowLeft") showLb(lbIndex - 1);
    return;
  }
  if (e.key === "Escape") {
    if (folder.classList.contains("on")) closeFolder();
    else if (page.classList.contains("open")) back();
  }
});

/* lock screen drag */
let dragY = null;
lock.addEventListener("pointerdown", (e) => {
  if (e.target.closest("a, button")) return;
  dragY = e.clientY;
  lock.style.transition = "none";
});
window.addEventListener("pointermove", (e) => {
  if (dragY === null) return;
  const dy = Math.min(0, e.clientY - dragY);
  lock.style.transform = `translateY(${dy}px)`;
  lock.style.opacity = String(Math.max(0, 1 + dy / 500));
});
window.addEventListener("pointerup", (e) => {
  if (dragY === null) return;
  const dy = e.clientY - dragY;
  dragY = null;
  lock.style.transition = "";
  if (dy < -80) {
    lock.style.transform = "";
    lock.style.opacity = "";
    unlock();
  } else {
    lock.style.transform = "";
    lock.style.opacity = "";
  }
});

/* page content delegation */
pageBody.addEventListener("click", (e) => {
  const noteBtn = e.target.closest("[data-note]");
  if (noteBtn) return renderNote(Number(noteBtn.dataset.note));

  if (e.target.closest("[data-crumb]")) return renderNotes();

  const g = e.target.closest("[data-g]");
  if (g) return openLb(Number(g.dataset.g));

  const chip = e.target.closest(".chips button");
  if (chip) {
    chip.setAttribute("aria-pressed", chip.getAttribute("aria-pressed") === "true" ? "false" : "true");
    return;
  }

  if (e.target.closest("#send")) return sendForm();

  const wp = e.target.closest("[data-wallpick]");
  if (wp) {
    setWall(wp.dataset.wallpick);
    return;
  }

  if (e.target.closest("[data-motion]")) {
    const row = e.target.closest("[data-motion]");
    const next = !document.documentElement.classList.contains("reduce-motion");
    document.documentElement.classList.toggle("reduce-motion", next);
    row.querySelector(".switch").setAttribute("aria-checked", String(next));
    return;
  }

  if (e.target.closest('[data-act="lock"]')) return relock();
});

function sendForm() {
  const thanks = $("#thanks");
  const chosen = [...pageBody.querySelectorAll(".chips button")]
    .filter((b) => b.getAttribute("aria-pressed") === "true")
    .map((b) => b.textContent)
    .join(", ");
  const name = $("#nm")?.value || "";
  const from = $("#em")?.value || "";
  const message = $("#msg")?.value || "";
  const subject = `Website enquiry${chosen ? `: ${chosen}` : ""}`;
  const body = `${message}\n\n${name} (${from})`;
  thanks.textContent = "Opening your email app…";
  thanks.classList.add("on");
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const $ = s => document.querySelector(s);
const app = $("#app"), root = document.documentElement;
let lang = "ar";
try { lang = localStorage.getItem("lang") || "ar"; } catch (e) {}

const L = x => (x && !Array.isArray(x) && typeof x === "object") ? x[lang] : x; // يختار النص حسب اللغة
const T = k => UI[lang][k];
const IC = {
  l: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
  r: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  tg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
  gh: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>'
};
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const card = p => `
<article class="card proj">
  <img src="${p.img}" alt="${p.title}" loading="lazy" decoding="async">
  <div class="pb">
    <h3>${p.title}</h3>
    <p>${L(p.desc)}</p>
    <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
    <div class="btns">
      ${p.live ? `<a class="btn" href="${p.live}" target="_blank" rel="noopener">${T("open")}</a>` : `<span class="note">${T("nolive")}</span>`}
      <a class="btn ghost" href="${p.code}" target="_blank" rel="noopener">${T("code")}</a>
    </div>
  </div>
</article>`;

const swipe = () => `
<div class="car">
  <button class="arr glass" data-d="-1" aria-label="left">${IC.l}</button>
  <button class="arr glass" data-d="1" aria-label="right">${IC.r}</button>
  <div class="swipe">${PROJECTS.map(card).join("")}</div>
  <div class="dots glass">${PROJECTS.map(() => "<i></i>").join("")}</div>
</div>
<p class="hint">${T("hint")}</p>`;

const list = () => TUTORIALS.map(t => `<a class="card tut" href="#learn/${t.id}"><b>${L(t.title)}</b><small>${L(t.desc)}</small></a>`).join("");

const tutorial = t => `
<section class="view">
  <a class="back" href="#learn">${T("back")}</a>
  <h2>${L(t.title)}</h2>
  <p class="mu">${L(t.desc)}</p>
  ${L(t.demo) || ""}
  ${t.img ? `<img class="tut-img" src="${t.img}" alt="${L(t.title)}">` : ""}
  <ol>${L(t.steps).map(s => `<li>${s}</li>`).join("")}</ol>
  ${t.codeSnippets
    ? `<div class="code-examples">${t.codeSnippets.map(snippet => `
      <section class="code-example">
        <h3>${L(snippet.title)}</h3>
        <pre><code>${esc(snippet.code)}</code></pre>
      </section>`).join("")}</div>`
    : `<pre><code>${esc(t.code)}</code></pre>`}
</section>`;

const views = {
  home: () => `
<section class="hero">
  <div class="avatar"><img src="${SITE.photo}" alt="${SITE.name}" fetchpriority="high" decoding="async"></div>
  <h1>${SITE.name}</h1>
  <p class="role">${SITE.role}</p>
  <p class="bio">${L(SITE.bio)}</p>
  <div class="btns">
    <a class="btn" href="#projects">${T("see")}</a>
    <a class="btn ghost" href="#learn">${T("learn")}</a>
  </div>
  <div class="soc"><a class="glass" href="${SITE.instagram}" target="_blank" rel="noopener">${IC.ig}Instagram</a><a class="glass" href="${SITE.github}" target="_blank" rel="noopener">${IC.gh}GitHub</a><a class="glass" href="#contact">${IC.chat}${T("contact_btn")}</a></div>
</section>
<section class="view"><h2>${T("projects")}</h2>${swipe()}</section>`,
  projects: () => `<section class="view"><h2>${T("projects")}</h2>${swipe()}</section>`,
  contact: () => `<section class="view"><h2>${T("contact")}</h2><p class="mu">${T("contact_sub")}</p>
<div class="cl-list">${CONTACT.map(c => `<a class="glass cl" href="${c.url}" target="_blank" rel="noopener"><span class="ico glass">${IC[c.icon]}</span><span class="tx"><b>${L(c.title)}</b><small>${c.handle}</small></span><span class="go">↗</span></a>`).join("")}</div></section>`,
  learn: () => `<section class="view"><h2>${T("learn")}</h2>${list()}</section>`
};

function setLang(l) {
  lang = l;
  root.lang = l;
  root.dir = l === "ar" ? "rtl" : "ltr";
  $("#lang").textContent = l === "ar" ? "EN" : "ع";
  $("#nav").innerHTML = ["home", "projects", "learn", "contact"].map(k => `<a href="#${k}">${T("nav_" + k)}</a>`).join("");
}

function render() {
  const [p, id] = (location.hash.slice(1) || "home").split("/");
  const t = p === "learn" && TUTORIALS.find(x => x.id === id);
  app.innerHTML = t ? tutorial(t) : (views[p] || views.home)();
  initEmojiRating();
  document.querySelectorAll(".hero>*").forEach((e, i) => e.style.setProperty("--i", i));
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.hash === "#" + p));
  $("#nav").classList.remove("open");
  $("#menu").setAttribute("aria-expanded", "false");
  scrollTo(0, 0);
  initCar();
}

function initEmojiRating() {
  app.querySelectorAll("[data-emoji-rating]").forEach(card => {
    const emoji = card.querySelector(".emoji-rating-emoji");
    const comment = card.querySelector(".emoji-rating-comment");
    const rating = card.querySelector(".emoji-rating-input");
    const emojiArr = ["😡", "😞", "😐", "😊", "😍"];
    const textArr = ["Very Bad", "Bad", "Okay", "Good", "super"];

    const update = () => {
      const value = Number(rating.value);
      emoji.textContent = emojiArr[value - 1];
      comment.textContent = textArr[value - 1];
    };

    rating.addEventListener("input", update);
    update();
  });
}

// انتقال زجاجي بين الصفحات: تغبيش ثم إظهار الصفحة الجديدة
// حتى لو index.html قديم: بننشئ طبقة التغبيش ونضيف كلاس الزجاج للمنيو تلقائياً
const veil = $("#veil") || document.body.appendChild(Object.assign(document.createElement("div"), { id: "veil" }));
$("#nav").classList.add("glass");
let vt;
function route() {
  veil.classList.add("on");
  clearTimeout(vt);
  vt = setTimeout(() => { render(); veil.classList.remove("on"); }, 280);
}

try { root.dataset.theme = localStorage.getItem("theme") || "dark"; } catch (e) { root.dataset.theme = "dark"; }
const themeIcons = {
  sun: '<svg class="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path></svg>',
  moon: '<svg class="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.985 12.486A9 9 0 1 1 11.514 3.015c.405-.022.617.463.402.807A6.5 6.5 0 0 0 20.178 12.1c.344-.215.829-.003.807.402z"></path></svg>'
};
function updateThemeToggle() {
  const isDark = root.dataset.theme === "dark";
  const label = lang === "ar"
    ? (isDark ? "تفعيل المظهر الفاتح" : "تفعيل المظهر الداكن")
    : (isDark ? "Switch to light theme" : "Switch to dark theme");
  const button = $("#theme");
  button.innerHTML = isDark ? themeIcons.sun : themeIcons.moon;
  button.setAttribute("aria-label", label);
  button.title = label;
}
updateThemeToggle();
$("#theme").onclick = () => {
  const t = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = t;
  updateThemeToggle();
  try { localStorage.setItem("theme", t); } catch (e) {}
};
$("#lang").onclick = () => {
  const l = lang === "ar" ? "en" : "ar";
  setLang(l);
  try { localStorage.setItem("lang", l); } catch (e) {}
  render();
};
$("#menu").onclick = () => {
  const isOpen = $("#nav").classList.toggle("open");
  $("#menu").setAttribute("aria-expanded", String(isOpen));
};
$("#nav").onclick = () => {
  $("#nav").classList.remove("open");
  $("#menu").setAttribute("aria-expanded", "false");
};
function initCar() {
  document.querySelectorAll(".car").forEach(car => {
    const sw = car.querySelector(".swipe"), cards = [...sw.children];
    const dots = [...car.querySelectorAll(".dots i")], [bl, br] = car.querySelectorAll(".arr");
    const upd = () => {
      const max = sw.scrollWidth - sw.clientWidth, p = Math.abs(sw.scrollLeft), rtl = root.dir === "rtl";
      const mid = sw.getBoundingClientRect().left + sw.clientWidth / 2;
      let best = 0, bd = 1e9;
      cards.forEach((el, i) => {
        const r = el.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid);
        if (d < bd) { bd = d; best = i; }
      });
      if (p <= 2) best = 0; else if (p >= max - 2) best = cards.length - 1;
      dots.forEach((d, i) => d.classList.toggle("on", i === best));
      bl.classList.toggle("off", rtl ? p >= max - 2 : p <= 2);
      br.classList.toggle("off", rtl ? p <= 2 : p >= max - 2);
    };
    car.querySelectorAll(".arr").forEach(b => b.onclick = () => sw.scrollBy({ left: b.dataset.d * (cards[0].offsetWidth + 14), behavior: "smooth" }));
    dots.forEach((d, i) => d.onclick = () => cards[i].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }));
    sw.addEventListener("scroll", upd, { passive: true });
    upd();
  });
}

// عرض صورة المشروع بحجم كبير
const lb = document.createElement("div");
lb.className = "lb";
lb.innerHTML = '<button class="glass" aria-label="close">✕</button><img alt="">';
document.body.appendChild(lb);
const closeLb = () => { lb.classList.remove("show"); document.body.style.overflow = ""; };
app.addEventListener("click", e => {
  const im = e.target.closest(".proj img");
  if (!im) return;
  const big = lb.querySelector("img");
  big.src = im.src; big.alt = im.alt;
  lb.classList.add("show");
  document.body.style.overflow = "hidden";
});
lb.onclick = closeLb;
addEventListener("keydown", e => { if (e.key === "Escape") closeLb(); });

addEventListener("hashchange", route);
setLang(lang);
render();

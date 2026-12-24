/* =========================================================
   EDIT YOUR WORDS HERE
   ---------------------------------------------------------
   Each photo has:
     id    : file name in images/<her|us>/full and /thumb (without .jpg)
     w, h  : the photo's width and height (keeps the layout steady while loading)
     meta  : the small line above the caption (date · time)
     text  : what you want to say about that moment
   To add a photo: put a copy in both images/.../full and images/.../thumb,
   then add a line below. Order here = order on the page.
   ========================================================= */

const HER = [
  {
    id: "img_4644", w: 1333, h: 2000, meta: "20 · 12 · 17:42 · in the fog",
    text: "Of all the days this year, the one I waited for most was the day I'd get to see you again."
  },
  {
    id: "img_4690", w: 1333, h: 2000, meta: "20 · 12 · 17:51 · lantern light",
    text: "You laughed at something I said, and suddenly the cold didn't matter anymore."
  },
  {
    id: "img_4718", w: 1333, h: 2000, meta: "20 · 12 · 17:54 · after dark",
    text: "The lights across the valley were pretty. I kept looking at you anyway."
  },
  {
    id: "img_5034", w: 1333, h: 2000, meta: "21 · 12 · 14:26 · under the pines",
    text: "You looked up at the trees. I looked at you. We both found something beautiful."
  },
  {
    id: "img_5335", w: 2000, h: 1333, meta: "21 · 12 · 16:19 · on the hill",
    text: "I'd stand in a field like this all day, as long as you're the one in it."
  },
  {
    id: "img_5449", w: 2000, h: 1333, meta: "21 · 12 · 17:34 · above the clouds",
    text: "Up above the clouds, and you were still the most beautiful thing I saw all year."
  }
];

const US = [
  {
    day: "Day one", date: "Saturday · 20 · 12",
    photos: [
      { id: "img_3105", w: 1500, h: 2000, meta: "16:55", text: "The road up. You holding on, me pretending I knew the way." },
      { id: "img_3112", w: 2000, h: 1500, meta: "17:25", text: "The camera behind every photo of you. And that face." },
      { id: "img_3133", w: 1500, h: 2000, meta: "17:27", text: "One stolen kiss before the sun went down." }
    ]
  },
  {
    day: "Day two", date: "Sunday · 21 · 12",
    photos: [
      { id: "img_3198", w: 2000, h: 1500, meta: "07:08", text: "Sunrise over a sea of clouds. Worth every cold minute." },
      { id: "img_3223", w: 1500, h: 2000, meta: "10:22", text: "Getting ready, together." },
      { id: "img_3252", w: 2000, h: 1500, meta: "13:48", text: "Your smile is still my favourite view." },
      { id: "img_3258", w: 2000, h: 1500, meta: "13:49", text: "Close enough to count your eyelashes." },
      { id: "img_3271", w: 2000, h: 1500, meta: "14:43", text: "A whole valley behind us, and I only saw you." },
      { id: "img_3288", w: 2000, h: 1500, meta: "14:45", text: "Windswept and happy." },
      { id: "img_3296", w: 2000, h: 1500, meta: "14:45", text: "…and a kiss, twelve seconds later." },
      { id: "img_3352", w: 2000, h: 1500, meta: "16:22", text: "On top of the mountain, with you." },
      { id: "img_3373", w: 2000, h: 1500, meta: "16:23", text: "One more, for the road down." }
    ]
  }
];

/* =========================================================
   (You don't need to edit anything below this line.)
   ========================================================= */

const $ = (sel, root = document) => root.querySelector(sel);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const src = (folder, size, id) => `images/${folder}/${size}/${id}.jpg`;

/* ---------- build Chapter I ---------- */
const herList = HER.map(p => ({ ...p, folder: "her" }));

$("#her-gallery").innerHTML = herList.map((p, i) => `
  <article class="moment ${p.w > p.h ? "moment--wide" : ""}">
    <figure class="moment__photo reveal" tabindex="0" role="button"
            aria-label="Open photo ${i + 1}" data-gallery="her" data-index="${i}">
      <img src="${src("her", "thumb", p.id)}"
           srcset="${src("her", "thumb", p.id)} 900w, ${src("her", "full", p.id)} 2000w"
           sizes="(max-width: 820px) 100vw, 60vw"
           width="${p.w}" height="${p.h}" loading="lazy" decoding="async"
           alt="${escapeAttr(p.text)}" />
    </figure>
    <div class="moment__text reveal">
      <span class="moment__index">${String(i + 1).padStart(2, "0")}</span>
      <span class="moment__meta">${p.meta}</span>
      <p class="moment__caption">${p.text}</p>
    </div>
  </article>
`).join("");

/* ---------- build Chapter II ---------- */
const usList = [];
$("#us-gallery").innerHTML = US.map(day => {
  const tiles = day.photos.map(p => {
    const index = usList.push({ ...p, folder: "us", meta: `${day.date} · ${p.meta}` }) - 1;
    return `
      <figure class="tile reveal" tabindex="0" role="button"
              aria-label="Open photo" data-gallery="us" data-index="${index}">
        <img src="${src("us", "thumb", p.id)}" width="${p.w}" height="${p.h}"
             loading="lazy" decoding="async" alt="${escapeAttr(p.text)}" />
        <figcaption><small>${p.meta}</small>${p.text}</figcaption>
      </figure>`;
  }).join("");

  return `
    <div class="day">
      <header class="day__head reveal"><h3>${day.day}</h3><span>${day.date}</span></header>
      <div class="wall">${tiles}</div>
    </div>`;
}).join("");

function escapeAttr(s) {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

/* ---------- reveal on scroll ---------- */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("is-visible");
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

/* ---------- interlude parallax ---------- */
const interlude = $(".interlude");
const interludeBg = $(".interlude__bg");
function parallax() {
  if (reduceMotion) return;
  const r = interlude.getBoundingClientRect();
  if (r.bottom < 0 || r.top > window.innerHeight) return;
  const progress = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
  interludeBg.style.transform = `translate3d(0, ${progress * -9}%, 0)`;
}

/* ---------- nav: solid after hero, active section ---------- */
const nav = $("#nav");
const hero = $(".hero");
const onScroll = () => {
  nav.classList.toggle("is-solid", window.scrollY > hero.offsetHeight - 90);
  parallax();
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const navLinks = [...document.querySelectorAll(".nav__links a")];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
["for-you", "us", "letter"].forEach(id => sectionObserver.observe(document.getElementById(id)));

/* ---------- lightbox ---------- */
const lb = $("#lightbox");
const lbImg = $("#lb-img");
const lbMeta = $("#lb-meta");
const lbText = $("#lb-text");
const lbCount = $("#lb-count");
const galleries = { her: herList, us: usList };
let current = { list: [], index: 0 };
let lastFocus = null;

function openLightbox(gallery, index) {
  current = { list: galleries[gallery], index };
  lastFocus = document.activeElement;
  lb.hidden = false;
  requestAnimationFrame(() => lb.classList.add("is-open"));
  document.body.style.overflow = "hidden";
  show();
  $(".lightbox__close").focus();
}

function closeLightbox() {
  lb.classList.remove("is-open");
  document.body.style.overflow = "";
  setTimeout(() => { lb.hidden = true; }, 350);
  if (lastFocus) lastFocus.focus();
}

function show() {
  const p = current.list[current.index];
  lbImg.classList.add("is-loading");
  const img = new Image();
  img.onload = () => {
    lbImg.src = img.src;
    lbImg.alt = p.text;
    lbImg.classList.remove("is-loading");
  };
  img.src = src(p.folder, "full", p.id);
  lbMeta.textContent = p.meta;
  lbText.textContent = p.text;
  lbCount.textContent = `${current.index + 1} / ${current.list.length}`;

  // preload the neighbours so next/prev feel instant
  [1, -1].forEach(step => {
    const n = current.list[(current.index + step + current.list.length) % current.list.length];
    new Image().src = src(n.folder, "full", n.id);
  });
}

function step(dir) {
  const len = current.list.length;
  current.index = (current.index + dir + len) % len;
  show();
}

document.addEventListener("click", e => {
  const trigger = e.target.closest("[data-gallery]");
  if (trigger) openLightbox(trigger.dataset.gallery, +trigger.dataset.index);
});
document.addEventListener("keydown", e => {
  const trigger = e.target.closest && e.target.closest("[data-gallery]");
  if (trigger && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    openLightbox(trigger.dataset.gallery, +trigger.dataset.index);
    return;
  }
  if (lb.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});

lb.addEventListener("click", e => {
  const action = e.target.closest("[data-lb]")?.dataset.lb;
  if (action === "close") closeLightbox();
  else if (action === "next") step(1);
  else if (action === "prev") step(-1);
  else if (e.target === lb || e.target.classList.contains("lightbox__figure")) closeLightbox();
});

// swipe on phones
let touchX = null;
lb.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  touchX = null;
});

/* ---------- gentle snow in the hero ---------- */
(function snow() {
  const canvas = $("#snow");
  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext("2d");
  let w, h, flakes, running = true;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(90, w / 14));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.6,
      s: Math.random() * 0.5 + 0.25,
      d: Math.random() * Math.PI * 2,
      o: Math.random() * 0.5 + 0.3
    }));
  }

  function tick() {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.s;
      f.d += 0.01;
      f.x += Math.sin(f.d) * 0.35;
      if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${f.o})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }

  // pause when the hero is off screen
  new IntersectionObserver(([e]) => {
    const was = running;
    running = e.isIntersecting;
    if (running && !was) tick();
  }).observe(canvas);

  window.addEventListener("resize", resize);
  resize();
  tick();
})();

/* ---------- hearts ---------- */
function spawnHeart(container, opts = {}) {
  const el = document.createElement("span");
  el.className = "float-heart";
  el.textContent = "♥";
  el.style.left = (opts.left ?? Math.random() * 100) + "%";
  el.style.fontSize = (opts.size ?? 10 + Math.random() * 18) + "px";
  el.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");
  el.style.setProperty("--spin", (Math.random() * 60 - 30) + "deg");
  el.style.animationDuration = (opts.duration ?? 9 + Math.random() * 8) + "s";
  container.appendChild(el);
  el.addEventListener("animationend", () => el.remove());
}

// a few slow hearts drifting behind the letter
if (!reduceMotion) {
  const hearts = $("#hearts");
  let heartTimer = null;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !heartTimer) {
      heartTimer = setInterval(() => spawnHeart(hearts), 900);
    } else if (!e.isIntersecting && heartTimer) {
      clearInterval(heartTimer);
      heartTimer = null;
    }
  }).observe(hearts);
}

// the little heart in the footer sends a burst
$("#heart-btn").addEventListener("click", () => {
  const burst = document.createElement("div");
  burst.className = "burst";
  document.body.appendChild(burst);
  for (let i = 0; i < 28; i++) {
    setTimeout(() => spawnHeart(burst, { duration: 3 + Math.random() * 3, size: 14 + Math.random() * 22 }), i * 45);
  }
  setTimeout(() => burst.remove(), 8000);
});

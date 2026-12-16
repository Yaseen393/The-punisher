// =========================================================
// THE PUNISHER: home page scripts
// =========================================================

// ---------- Nav: solid background after scrolling ----------
const nav = document.getElementById("nav");

function updateNav() {
  nav.classList.toggle("is-scrolled", window.scrollY > 40);
}
window.addEventListener("scroll", updateNav, { passive: true });
updateNav();

// ---------- Nav: mobile menu toggle ----------
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", open);
});

// Close the menu after a link is tapped
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});




// =========================================================
// THE SHOW
// =========================================================
const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

// ---------- 05 Scramble heading (random letters, then the real ones) ----------
const glyphs = "!<>-_\\/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function scramble(el) {
  const plan = [...el.dataset.text].map((ch) => ({
    ch,
    end: 10 + Math.floor(Math.random() * 40), // each letter lands at a random frame
  }));
  let frame = 0;
  cancelAnimationFrame(el._raf); // stop an earlier scramble on the same element

  function step() {
    let out = "";
    let done = 0;
    plan.forEach((q) => {
      if (q.ch === " " || frame >= q.end) {
        out += q.ch;
        done++;
      } else {
        out += `<span class="dud">${glyphs[Math.floor(Math.random() * glyphs.length)]}</span>`;
      }
    });
    el.innerHTML = out;
    frame++;
    if (done < plan.length) el._raf = requestAnimationFrame(step);
  }
  step();
}

const scrambleObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      scramble(entry.target);
      scrambleObserver.unobserve(entry.target); // play once
    }
  });
}, { threshold: 0.6 });

document.querySelectorAll(".js-scramble").forEach((el) => scrambleObserver.observe(el));

// ---------- 02 Typewriter body (driven by scroll) ----------
const showSection = document.getElementById("show");
const typeSource = document.querySelector(".show .js-type");
const typeLive = document.querySelector(".show__body--live");
const typeText = typeSource.textContent.trim();
let lastTyped = -1;

// ---------- Typewriter sound (made with Web Audio, no files needed) ----------
const soundBtn = document.querySelector(".show__sound");
let audio = null;
let noiseBuf = null;
let soundOn = false;
let lastClick = 0;

function initAudio() {
  audio = new (window.AudioContext || window.webkitAudioContext)();
  const len = Math.floor(audio.sampleRate * 0.05);
  noiseBuf = audio.createBuffer(1, len, audio.sampleRate);
  const data = noiseBuf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  }
}

// One key strike: a sharp "clack" + a short low "thunk"
function keyClick(isSpace) {
  const t = audio.currentTime;

  const src = audio.createBufferSource();
  src.buffer = noiseBuf;
  src.playbackRate.value = 0.8 + Math.random() * 0.5;
  const band = audio.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = isSpace ? 900 : 2000 + Math.random() * 1400;
  band.Q.value = 1.2;
  const gain = audio.createGain();
  gain.gain.setValueAtTime(isSpace ? 0.35 : 0.7, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
  src.connect(band).connect(gain).connect(audio.destination);
  src.start(t);
  src.stop(t + 0.07);

  const osc = audio.createOscillator();
  osc.type = "square";
  osc.frequency.setValueAtTime(isSpace ? 90 : 150, t);
  osc.frequency.exponentialRampToValueAtTime(50, t + 0.04);
  const oscGain = audio.createGain();
  oscGain.gain.setValueAtTime(0.06, t);
  oscGain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
  osc.connect(oscGain).connect(audio.destination);
  osc.start(t);
  osc.stop(t + 0.06);
}

// End-of-line bell
function bell() {
  const t = audio.currentTime;
  [1760, 2640].forEach((freq, i) => {
    const osc = audio.createOscillator();
    osc.type = "sine";
    osc.frequency.value = freq;
    const gain = audio.createGain();
    gain.gain.setValueAtTime(i ? 0.08 : 0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 1.4);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + 1.5);
  });
}

// Browsers only allow audio after a click, so sound starts off
soundBtn.addEventListener("click", () => {
  if (!audio) initAudio();
  audio.resume();
  soundOn = !soundOn;
  soundBtn.setAttribute("aria-pressed", soundOn);
  soundBtn.textContent = soundOn ? "Sound on" : "Turn sound on";
});

function updateTypewriter() {
  const rect = showSection.getBoundingClientRect();
  const progress = clamp(-rect.top / (rect.height - window.innerHeight)); // 0 → 1 through the section
  const n = Math.round(clamp(progress / 0.85) * typeText.length);       // finish typing at 85%

  if (n !== lastTyped) {
    // click only when typing forward, at most every 38ms
    if (soundOn && n > lastTyped && lastTyped >= 0) {
      const now = performance.now();
      if (now - lastClick > 38) {
        keyClick(typeText[n - 1] === " ");
        lastClick = now;
      }
      if (n === typeText.length) bell();
    }
    lastTyped = n;
    typeLive.innerHTML = typeText.slice(0, n) + '<span class="show__cursor"></span>';
  }

  requestAnimationFrame(updateTypewriter);
}

// Reduced motion: show the full text straight away
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typeLive.textContent = typeText;
} else {
  updateTypewriter();
}

// =========================================================
// CHARACTERS (built from the characters array in data.js)
// =========================================================
const identityPair = document.getElementById("identityPair");
const castGrid = document.getElementById("castGrid");
const featured = characters.filter((c) => c.featured);
const cast = characters.filter((c) => !c.featured);

// ---------- Featured: One man. Two identities. ----------
identityPair.innerHTML = featured.map((c) => `
  <article class="who">
    <a class="who__frame" href="character.html" data-id="${c.id}" aria-label="Open ${c.name}'s file">
      <img class="who__civ" src="${c.image}" alt="${c.name}" style="object-position: ${c.imagePos}">
      <img class="who__alt" src="${c.aliasImage}" alt="${c.alias}" style="object-position: ${c.aliasImagePos}">
      <span class="who__flash"></span>
    </a>
    <h3 class="who__name" data-text="${c.name}">${c.name}</h3>
    <p class="who__role">${c.role}</p>
    <a class="who__link" href="character.html" data-id="${c.id}">Open file →</a>
  </article>
`).join("");

// ---------- Rest of the cast ----------
castGrid.innerHTML = cast.map((c) => `
  <li>
    <a class="cast__card" href="character.html" data-id="${c.id}">
      <img src="${c.image}" alt="${c.name}" loading="lazy" style="object-position: ${c.imagePos}">
      <div class="cast__info">
        <span class="cast__role">${c.role}</span>
        <strong class="cast__name">${c.name}</strong>
        <span class="cast__actor">Played by ${c.actor}</span>
        <span class="cast__open">Open file →</span>
      </div>
    </a>
  </li>
`).join("");

// ---------- Clicking a character saves its id for character.html ----------
document.addEventListener("click", (e) => {
  const link = e.target.closest("[data-id]");
  if (link) localStorage.setItem("selectedCharacter", link.dataset.id);
});

// ---------- Scroll crossfade + name scramble ----------
const identitySection = document.querySelector(".identity");
const whoEls = [...identityPair.querySelectorAll(".who")];
let identitySide = "civ";

// eases 0 → 1 between a and b
const smoothstep = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function setIdentitySide(side) {
  whoEls.forEach((el, i) => {
    const c = featured[i];
    const nameEl = el.querySelector(".who__name");
    nameEl.dataset.text = side === "alt" ? c.alias : c.name;
    scramble(nameEl);
    el.querySelector(".who__role").textContent = side === "alt" ? c.aliasRole : c.role;
  });
}

function updateIdentity() {
  const rect = identitySection.getBoundingClientRect();
  const progress = clamp(-rect.top / (rect.height - window.innerHeight)); // 0 → 1 through the section
  const f = smoothstep(0.3, 0.6, progress);                               // photo fade
  const flash = clamp(1 - Math.abs(progress - 0.45) * 12) * 0.85;         // red flash at the turn

  whoEls.forEach((el) => {
    const frame = el.querySelector(".who__frame");
    frame.style.setProperty("--f", f);
    frame.style.setProperty("--flash", flash);
  });

  const side = progress > 0.45 ? "alt" : "civ";
  if (side !== identitySide) {
    identitySide = side;
    setIdentitySide(side);
  }

  requestAnimationFrame(updateIdentity);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  updateIdentity();
}


// =========================================================
// EPISODES (built from the seasons array in data.js)
// =========================================================
const seasonTabs = document.getElementById("seasonTabs");
const seasonSummary = document.getElementById("seasonSummary");
const episodeTrack = document.getElementById("episodeTrack");
const episodeCount = document.getElementById("episodeCount");

// ---------- Season tabs ----------
seasonTabs.innerHTML = seasons.map((s, i) => `
  <button class="season-tab" type="button" role="tab" data-season="${i}" aria-selected="false">
    Season ${s.number}<small>${s.year}</small>
  </button>
`).join("");

function showSeason(i) {
  const season = seasons[i];

  seasonTabs.querySelectorAll(".season-tab").forEach((tab) => {
    tab.setAttribute("aria-selected", tab.dataset.season === String(i));
  });

  seasonSummary.textContent = season.summary;
  episodeCount.textContent = `${season.episodes.length} episodes · ${season.year}`;

  // each card gets --i so they animate in one after another
  episodeTrack.innerHTML = season.episodes.map((title, e) => {
    const num = String(e + 1).padStart(2, "0");
    return `
      <li class="ep" style="--i: ${e}">
        <div class="ep__thumb">
          <img src="assets/episodes/${season.number}x${num}.jpg" alt="Still from ${title}" loading="lazy">
          <span class="ep__num">${num}</span>
        </div>
        <div class="ep__body">
          <span class="ep__code">S${season.number} · E${num}</span>
          <h3 class="ep__title">${title}</h3>
        </div>
      </li>
    `;
  }).join("");

  episodeTrack.scrollTo({ left: 0 });
}

seasonTabs.addEventListener("click", (e) => {
  const tab = e.target.closest(".season-tab");
  if (tab) showSeason(Number(tab.dataset.season));
});

// ---------- Arrows scroll the track by about two cards ----------
function scrollEpisodes(direction) {
  const card = episodeTrack.querySelector(".ep");
  const step = card ? (card.offsetWidth + 18) * 2 : 400;
  episodeTrack.scrollBy({ left: step * direction, behavior: "smooth" });
}
document.getElementById("epPrev").addEventListener("click", () => scrollEpisodes(-1));
document.getElementById("epNext").addEventListener("click", () => scrollEpisodes(1));

showSeason(0);


// =========================================================
// MERCH (built from the merch array in data.js)
// =========================================================
const merchFilters = document.getElementById("merchFilters");
const merchGrid = document.getElementById("merchGrid");
const merchCart = document.getElementById("merchCart");
const merchRandom = document.getElementById("merchRandom");

const merchCategories = ["All", "Apparel", "Posters", "Gear"];
let cartCount = 0;

// ---------- Filters ----------
merchFilters.innerHTML = merchCategories.map((cat, i) => `
  <button class="merch-filter" type="button" data-cat="${cat}" aria-pressed="${i === 0}">${cat}</button>
`).join("");

function showMerch(category) {
  merchFilters.querySelectorAll(".merch-filter").forEach((btn) => {
    btn.setAttribute("aria-pressed", btn.dataset.cat === category);
  });

  const items = merch.filter((item) => category === "All" || item.category === category);

  // each card gets --i so they animate in one after another
  merchGrid.innerHTML = items.map((item, i) => `
    <li class="merch-card" style="--i: ${i}">
      <div class="merch-card__visual">
        ${item.poster
          ? `<div class="merch__poster"><img src="${item.image}" alt="${item.name}" loading="lazy"></div>`
          : `<img class="merch-card__img" src="${item.image}" alt="${item.name}" loading="lazy">`}
        ${item.badge ? `<span class="merch-card__badge">${item.badge}</span>` : ""}
      </div>
      <div class="merch-card__body">
        <p class="merch-card__cat">${item.category}</p>
        <h3 class="merch-card__name" data-text="${item.name}">${item.name}</h3>
        <p class="merch-card__desc">${item.desc}</p>
        <div class="merch-card__foot">
          <span class="merch-card__price">$${item.price}</span>
          <button class="merch-card__add" type="button">Add to cart</button>
        </div>
      </div>
    </li>
  `).join("");
}

merchFilters.addEventListener("click", (e) => {
  const btn = e.target.closest(".merch-filter");
  if (btn) showMerch(btn.dataset.cat);
});

// ---------- Add to cart (just a counter, there's no real shop) ----------
merchGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".merch-card__add");
  if (!btn) return;

  cartCount++;
  merchCart.textContent = `Cart: ${cartCount} ${cartCount === 1 ? "item" : "items"}`;

  merchCart.classList.remove("is-bumped");
  void merchCart.offsetWidth;            // restart the bump animation
  merchCart.classList.add("is-bumped");

  btn.textContent = "Added ✓";
  btn.classList.add("is-added");
  clearTimeout(btn._timer);
  btn._timer = setTimeout(() => {
    btn.textContent = "Add to cart";
    btn.classList.remove("is-added");
  }, 1400);
});

// ---------- Random pick: highlights a random product ----------
merchRandom.addEventListener("click", () => {
  const cards = [...merchGrid.querySelectorAll(".merch-card")];
  merchGrid.querySelector(".is-picked")?.classList.remove("is-picked");

  const card = cards[Math.floor(Math.random() * cards.length)];
  card.classList.add("is-picked");
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  scramble(card.querySelector(".merch-card__name"));

  clearTimeout(merchRandom._timer);
  merchRandom._timer = setTimeout(() => card.classList.remove("is-picked"), 2500);
});

showMerch("All");


// =========================================================
// FOOTER: split the giant wordmark into letters for the hover glow
// =========================================================
const footerGiant = document.querySelector(".footer__giant");
footerGiant.innerHTML = [...footerGiant.textContent]
  .map((letter) => `<span aria-hidden="true">${letter}</span>`)
  .join("");

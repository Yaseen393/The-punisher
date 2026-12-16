// =========================================================
// THE PUNISHER: home page sections + scroll effects
// Scroll engine carried over from the Daredevil site:
// tall sections pin a "stage", and how far you've scrolled
// through them (0 → 1) drives CSS variables.
// =========================================================

/* ---------- Helpers ---------- */

// keep a number between min and max
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

// blend from a to b by t (0 → a, 1 → b)
const lerp = (a, b, t) => a + (b - a) * t;

// turn p into 0 → 1 progress between start and end
const range = (p, start, end) => clamp((p - start) / (end - start));

// slow start and slow end
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

// how far we've scrolled through a tall sticky section, from 0 to 1
function getSectionProgress(section) {
  const scrollable = section.offsetHeight - window.innerHeight;
  return clamp(-section.getBoundingClientRect().top / scrollable);
}

// if a photo is missing, remove it so the placeholder behind it shows
function hideIfMissing(img) {
  img.addEventListener("error", () => img.remove());
  if (img.complete && img.naturalWidth === 0) img.remove();
}


/* ---------- 1. Show: words write themselves in as you scroll ---------- */

const show = document.querySelector(".show");
const showText = document.getElementById("showText");

// wrap every word in a <span> so each can animate on its own
// (words inside <em> keep their red highlight)
function splitIntoWords(element) {
  const spans = [];
  [...element.childNodes].forEach((node) => {
    const isEm = node.nodeName === "EM";
    const words = node.textContent.trim().split(/\s+/).filter(Boolean);
    const frag = document.createDocumentFragment();

    words.forEach((word) => {
      const span = document.createElement("span");
      span.className = "show__word" + (isEm ? " is-red" : "");
      span.textContent = word;
      frag.append(span, " ");
      spans.push(span);
    });
    node.replaceWith(frag);
  });
  return spans;
}

const showWords = splitIntoWords(showText);

const STEP_WORDS = { start: 0.05, end: 0.7 };
const STEP_STATS = { start: 0.72, end: 0.88 };

function renderShow() {
  const progress = getSectionProgress(show);
  const t = range(progress, STEP_WORDS.start, STEP_WORDS.end);
  const overlap = 3;
  const total = showWords.length + overlap;

  showWords.forEach((word, index) => {
    const wordT = clamp((t * total - index) / overlap);
    word.style.opacity = lerp(0.12, 1, wordT);
    word.style.filter = `blur(${(1 - wordT) * 6}px)`;
  });

  show.style.setProperty("--stats", range(progress, STEP_STATS.start, STEP_STATS.end));
}


/* ---------- 2. Two lives: the divider wipes Frank into the Punisher ---------- */

const split = document.querySelector(".split");
split.querySelectorAll("img").forEach(hideIfMissing);

// hold on Frank, slide the divider across, then hold on the Punisher
const STEP_SPLIT = { start: 0.2, end: 0.8 };

function renderSplit() {
  const progress = getSectionProgress(split);
  const t = easeInOut(range(progress, STEP_SPLIT.start, STEP_SPLIT.end));

  split.style.setProperty("--split", `${lerp(100, 0, t)}%`);
  split.style.setProperty("--frank-zoom", lerp(1.1, 1, t));
  split.style.setProperty("--punisher-zoom", lerp(1.15, 1, t));

  // fade the divider in and out so it doesn't sit on the screen edges
  split.style.setProperty("--divider-opacity", clamp(Math.min(t, 1 - t) * 12));
}


/* ---------- Characters: cards built from the array ---------- */

const characterGrid = document.getElementById("characterGrid");

function initials(name) {
  return name.split(" ").map((part) => part[0]).join("");
}

function createCharacterCard(character, index) {
  const card = document.createElement("a");
  card.className = "char-card";
  card.href = "character.html";
  card.dataset.id = character.id;
  card.style.setProperty("--i", index);

  card.innerHTML = `
    <div class="char-card__photo" data-initials="${initials(character.name)}">
      <img src="${character.image}" alt="${character.name}" loading="lazy">
    </div>
    <div class="char-card__body">
      <span class="char-card__role">${character.role}</span>
      <h3 class="char-card__name">${character.name}</h3>
      <p class="char-card__actor">${character.actor}</p>
      <span class="char-card__open">Open file →</span>
    </div>
  `;

  hideIfMissing(card.querySelector("img"));

  // remember who was picked, the character page reads this
  card.addEventListener("click", () => {
    localStorage.setItem("selectedCharacter", character.id);
  });

  return card;
}

characterGrid.append(...characters.map(createCharacterCard));

// Random element: shuffle a highlight across the cards and land on one
const randomButton = document.getElementById("randomCharacter");
const cards = [...characterGrid.children];
let shuffling = false;

randomButton.addEventListener("click", () => {
  if (shuffling) return;
  shuffling = true;

  const pick = Math.floor(Math.random() * cards.length);
  const hops = cards.length * 2 + pick; // go round twice, then stop on the pick
  let hop = 0;

  function step() {
    cards.forEach((card) => card.classList.remove("is-picked"));
    cards[hop % cards.length].classList.add("is-picked");

    if (hop < hops) {
      hop++;
      setTimeout(step, 50 + hop * 6); // slows down as it goes
    } else {
      shuffling = false;
    }
  }
  step();
});


/* ---------- 3. Episodes: cards slide sideways as you scroll ---------- */

const episodesSection = document.querySelector(".episodes");
const episodeTrack = document.getElementById("episodeTrack");
const seasonTabs = document.querySelectorAll(".episodes__tab");

function renderEpisodeCards(season) {
  episodeTrack.innerHTML = episodes[season]
    .map((title, i) => `
      <article class="ep-card">
        <span class="ep-card__num">${String(i + 1).padStart(2, "0")}</span>
        <div class="ep-card__info">
          <p class="ep-card__meta">S${season} · E${i + 1} · ${seasonYears[season]}</p>
          <h3 class="ep-card__title">${title}</h3>
        </div>
      </article>`)
    .join("");
  sizeEpisodes();
  renderEpisodes();
}

// how far the track has to slide so the last card ends up centred
function getMaxShift() {
  const last = episodeTrack.lastElementChild;
  if (!last) return 0;
  return Math.max(0, last.offsetLeft + last.offsetWidth / 2 - window.innerWidth / 2);
}

// make the section tall enough that scrolling down = sliding the whole track
function sizeEpisodes() {
  episodesSection.style.height = `${getMaxShift() + window.innerHeight * 1.2}px`;
}

function renderEpisodes() {
  const progress = getSectionProgress(episodesSection);
  const shift = progress * getMaxShift();

  episodeTrack.style.transform = `translateX(${-shift}px)`;
  episodesSection.style.setProperty("--ep-progress", progress);

  // light up each card as it nears the middle of the screen
  const middle = window.innerWidth / 2;
  [...episodeTrack.children].forEach((card) => {
    const box = card.getBoundingClientRect();
    const distance = Math.abs(box.left + box.width / 2 - middle);
    card.style.setProperty("--focus", clamp(1 - distance / (window.innerWidth * 0.45)));
  });
}

seasonTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    seasonTabs.forEach((t) => t.classList.toggle("is-active", t === tab));
    renderEpisodeCards(tab.dataset.season);
  });
});


/* ---------- Merch ---------- */

const merchGrid = document.getElementById("merchGrid");

merchGrid.innerHTML = merch
  .map((item, i) => `
    <article class="merch-card" style="--i:${i}">
      <div class="merch-card__photo">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
      </div>
      <p class="merch-card__type">${item.type}</p>
      <h3 class="merch-card__name">${item.name}</h3>
      <div class="merch-card__foot">
        <span class="merch-card__price">$${item.price}</span>
        <button class="merch-card__add">Add to cart</button>
      </div>
    </article>`)
  .join("");

merchGrid.querySelectorAll("img").forEach(hideIfMissing);

merchGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".merch-card__add");
  if (!button) return;
  button.classList.toggle("is-added");
  button.textContent = button.classList.contains("is-added") ? "Added ✓" : "Add to cart";
});


/* ---------- 4a. Cards rise in the first time they scroll into view ---------- */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));


/* ---------- 4b. Underline the nav link of the section you're in ---------- */

const navLinks = document.querySelectorAll(".nav__strip a");

function renderActiveNavLink() {
  const checkLine = window.scrollY + window.innerHeight * 0.4;
  let activeLink = null;

  navLinks.forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (section && section.offsetTop <= checkLine) activeLink = link;
  });

  navLinks.forEach((link) => link.classList.toggle("is-active", link === activeLink));
}


/* ---------- Scroll loop ---------- */

let ticking = false;

function renderAll() {
  renderShow();
  renderSplit();
  renderEpisodes();
  renderActiveNavLink();
}

function onScroll() {
  if (ticking) return;
  ticking = true;

  requestAnimationFrame(() => {
    renderAll();
    ticking = false;
  });
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", () => {
  sizeEpisodes();
  onScroll();
});

renderEpisodeCards(1);
renderAll();

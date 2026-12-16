// =========================================================
// THE PUNISHER: character page
// Reads the selected character id from localStorage and
// fills the page from the characters array in data.js
// =========================================================

// ---------- Nav: mobile menu toggle ----------
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", open);
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ---------- Scramble ----------
const glyphs = "!<>-_\\/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function scramble(el, text) {
  const plan = [...text].map((ch) => ({ ch, end: 8 + Math.floor(Math.random() * 30) }));
  let frame = 0;
  cancelAnimationFrame(el._raf);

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

// ---------- Find the selected character ----------
const selectedId = localStorage.getItem("selectedCharacter");
const index = Math.max(0, characters.findIndex((c) => c.id === selectedId)); // falls back to the first character
const character = characters[index];

// ---------- Fill in the profile ----------
const frame = document.getElementById("profileFrame");
const img = document.getElementById("profileImg");
const altImg = document.getElementById("profileAltImg");
const nameEl = document.getElementById("profileName");
const aliasEl = document.getElementById("profileAlias");
const roleEl = document.getElementById("profileRole");
const switchBtn = document.getElementById("profileSwitch");

document.title = `${character.name} | The Punisher`;
document.getElementById("profileFile").textContent = `// Case file ${String(index + 1).padStart(3, "0")}`;
document.getElementById("profileActor").textContent = character.actor;
document.getElementById("profileShort").textContent = character.short;
document.getElementById("profileBio").textContent = character.bio;

img.src = character.image;
img.alt = character.name;
img.style.objectPosition = character.imagePos;

nameEl.textContent = character.name;
roleEl.textContent = character.role;
aliasEl.textContent = character.alias ? `a.k.a. ${character.alias}` : "";

scramble(nameEl, character.name); // name decodes when the page opens

// ---------- Featured characters: switch identity ----------
if (character.featured) {
  altImg.src = character.aliasImage;
  altImg.alt = character.alias;
  altImg.style.objectPosition = character.aliasImagePos;
  switchBtn.hidden = false;

  let showingAlias = false;

  switchBtn.addEventListener("click", () => {
    showingAlias = !showingAlias;
    frame.classList.toggle("is-alias", showingAlias);
    switchBtn.setAttribute("aria-pressed", showingAlias);

    // red flash at the swap
    frame.classList.remove("is-flashing");
    void frame.offsetWidth;
    frame.classList.add("is-flashing");

    scramble(nameEl, showingAlias ? character.alias : character.name);
    roleEl.textContent = showingAlias ? character.aliasRole : character.role;
    aliasEl.textContent = showingAlias ? `a.k.a. ${character.name}` : `a.k.a. ${character.alias}`;
  });
} else {
  altImg.remove();
}

// ---------- Other files ----------
const othersGrid = document.getElementById("othersGrid");

othersGrid.innerHTML = characters
  .filter((c) => c.id !== character.id)
  .map((c) => `
    <li>
      <a class="others__card" href="character.html" data-id="${c.id}">
        <img src="${c.image}" alt="${c.name}" loading="lazy" style="object-position: ${c.imagePos}">
        <span class="others__name">${c.name}</span>
      </a>
    </li>
  `).join("");

othersGrid.addEventListener("click", (e) => {
  const link = e.target.closest("[data-id]");
  if (link) localStorage.setItem("selectedCharacter", link.dataset.id);
});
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
    if (done < plan.length) requestAnimationFrame(step);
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
  soundBtn.textContent = soundOn ? "Sound: on" : "Sound: off";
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
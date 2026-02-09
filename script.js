/* =========================================================
   🔥 ULTIMATE PORTFOLIO JAVASCRIPT
   Anime Intro • Mini Game • Fake Login • API Effects
   Author: Andrei Nyl (soon 👀)
========================================================= */

/* =========================
   GLOBAL STATE
========================= */
const APP = {
  loaded: false,
  loggedIn: false,
  score: 0,
  clicks: 0,
  level: 1,
  particles: [],
  systems: {},
  mouse: { x: 0, y: 0 }
};

/* =========================
   UTILS
========================= */
const $ = (q) => document.querySelector(q);
const $$ = (q) => document.querySelectorAll(q);

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

/* =========================
   🎬 ANIME INTRO SCREEN
========================= */
(async function animeIntro() {
  const intro = document.createElement("div");
  intro.id = "anime-intro";
  intro.style.cssText = `
    position: fixed;
    inset: 0;
    background: radial-gradient(circle at center, #0f2027, #000);
    color: white;
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: monospace;
    overflow: hidden;
  `;
  document.body.appendChild(intro);

  const title = document.createElement("h1");
  title.innerText = "HI I'M ANDREI NYL";
  title.style.cssText = `
    font-size: 3rem;
    letter-spacing: 6px;
    opacity: 0;
    transform: scale(0.8);
    transition: all 1s ease;
  `;
  intro.appendChild(title);

  await sleep(500);
  title.style.opacity = "1";
  title.style.transform = "scale(1)";

  let glitchInterval = setInterval(() => {
    title.style.textShadow = `
      ${rand(-5,5)}px ${rand(-5,5)}px red,
      ${rand(-5,5)}px ${rand(-5,5)}px cyan
    `;
  }, 100);

  await sleep(2500);
  clearInterval(glitchInterval);

  intro.style.transition = "opacity 1s ease";
  intro.style.opacity = "0";

  await sleep(1000);
  intro.remove();
  APP.loaded = true;
})();

/* =========================
   ✨ PARTICLE BACKGROUND
========================= */
const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
canvas.style.cssText = `
  position: fixed;
  inset: 0;
  z-index: -1;
`;
document.body.appendChild(canvas);

function resizeCanvas() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
resizeCanvas();
addEventListener("resize", resizeCanvas);

class Particle {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = rand(0, canvas.width);
    this.y = rand(0, canvas.height);
    this.vx = rand(-0.4, 0.4);
    this.vy = rand(-0.4, 0.4);
    this.size = rand(1, 3);
  }
  draw() {
    ctx.fillStyle = "rgba(255,255,255,0.6)";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
  }
}

for (let i = 0; i < 150; i++) {
  APP.particles.push(new Particle());
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  APP.particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* =========================
   🔐 FAKE LOGIN SYSTEM
========================= */
window.fakeLogin = function(username, password) {
  console.log("Authenticating...");
  if (username && password) {
    APP.loggedIn = true;
    alert("✅ Login Successful (Fake lang 😆)");
  } else {
    alert("❌ Invalid credentials");
  }
};

/* =========================
   🎮 MINI CLICKER GAME
========================= */
const gameBtn = document.createElement("button");
gameBtn.innerText = "🎮 CLICK ME";
gameBtn.style.cssText = `
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 15px 25px;
  font-size: 1rem;
  cursor: pointer;
  border: none;
  border-radius: 30px;
  background: linear-gradient(135deg, #3a3a39, #2f2d2e);
  color: white;
  box-shadow: 0 10px 30px rgba(0,0,0,.4);
`;
document.body.appendChild(gameBtn);

gameBtn.onclick = () => {
  APP.score++;
  APP.clicks++;
  if (APP.clicks % 10 === 0) APP.level++;
  gameBtn.innerText = `🔥 SCORE: ${APP.score} | LVL ${APP.level}`;
};

/* =========================
   🌐 API EFFECTS (FAKE FETCH)
========================= */
async function fakeAPI() {
  await sleep(1000);
  return {
    status: 200,
    message: "Data Loaded",
    visitors: Math.floor(rand(1000, 9999)),
    timestamp: new Date().toLocaleTimeString()
  };
}

(async function apiEffect() {
  const data = await fakeAPI();
  console.log("🌐 API:", data);
})();

/* =========================
   🖱️ CURSOR FOLLOW EFFECT
========================= */
const cursor = document.createElement("div");
cursor.style.cssText = `
  position: fixed;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: cyan;
  pointer-events: none;
  mix-blend-mode: difference;
  transition: transform 0.05s linear;
`;
document.body.appendChild(cursor);

addEventListener("mousemove", e => {
  APP.mouse.x = e.clientX;
  APP.mouse.y = e.clientY;
  cursor.style.transform = `translate(${APP.mouse.x}px, ${APP.mouse.y}px)`;
});

/* =========================
   ⌨️ KEYBOARD SHORTCUTS
========================= */
addEventListener("keydown", e => {
  if (e.key === "g") alert("🎮 Game Mode Activated");
  if (e.key === "l") alert("🔐 Fake Login Trigger");
  if (e.key === "a") alert("⚡ Anime Power UP");
});

/* =========================
   📜 SCROLL ANIMATIONS
========================= */
$$("section").forEach(sec => {
  sec.style.opacity = "0";
  sec.style.transform = "translateY(60px)";
});

addEventListener("scroll", () => {
  $$("section").forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < innerHeight * 0.85) {
      sec.style.opacity = "1";
      sec.style.transform = "translateY(0)";
      sec.style.transition = "all 0.8s ease";
    }
  });
});

/* =========================
   ⚙️ SYSTEM GENERATOR (LINE BOOST)
========================= */
function generateSystems(count = 120) {
  for (let i = 1; i <= count; i++) {
    APP.systems["system_" + i] = {
      id: i,
      name: "System-" + i,
      power: Math.floor(rand(100, 999)),
      status: "idle",
      start() { this.status = "running"; },
      stop() { this.status = "stopped"; }
    };
  }
}
generateSystems();

/* =========================
   🎹 KONAMI EASTER EGG
========================= */
const keys = [];
const secret = "ArrowUpArrowUpArrowDownArrowDown";

addEventListener("keydown", e => {
  keys.push(e.key);
  if (keys.join("").includes(secret)) {
    document.body.style.filter = "hue-rotate(120deg)";
    alert("🔥 GOD MODE ACTIVATED 🔥");
    keys.length = 0;
  }
});

/* =========================
   ⚡ SYSTEM READY
========================= */
console.log("%cSYSTEM ONLINE", "color: lime; font-size: 20px");

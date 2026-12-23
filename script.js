// Edit your greeting here
const TITLE = "Merry Christmas!";
const MESSAGE = "Hello Yazziee ko, Merry Christmas po, First of all I'm very thankful dahil nakilala kita and thank you din po sa pagbibigay ng time and effort sakin, I know madami din ako pagkukulang but I'll try my best para makabawi sayo. I know na mahirap din para sayo yung gantong situation pero trinay mo parin and never kong sasayangin yun. I'll prove my self na worth it yung pagbibigay mo ng chance sakin and I hope na mahihintay moko pag pwede na. Wish you always have good health po, I love you yazziee.";

// Typewriter effect
const title = document.getElementById("title");
const message = document.getElementById("message");
let timer;

function type(el, text, speed, done) {
  let i = 0;
  el.classList.add("typing");
  (function step() {
    el.textContent = text.slice(0, i++);
    if (i <= text.length) timer = setTimeout(step, speed);
    else if (done) { el.classList.remove("typing"); done(); }
  })();
}

function play() {
  clearTimeout(timer);
  message.textContent = "";
  message.classList.remove("typing");
  type(title, TITLE, 120, () => type(message, MESSAGE, 45));
}
document.getElementById("replay").addEventListener("click", play);
play();

// String lights
const colors = ["#ffd34d", "#6ecbff", "#7dff8a", "#fff"];
for (let i = 0; i < 14; i++) {
  const bulb = document.createElement("span");
  bulb.style.setProperty("--c", colors[i % colors.length]);
  document.getElementById("lights").appendChild(bulb);
}

// Falling snow
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");
let flakes = [];

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  flakes = Array.from({ length: Math.min(180, innerWidth / 6) }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 3 + 1,
    s: Math.random() + 0.5,
    p: Math.random() * 6.28
  }));
}

function snow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255,255,255,.85)";
  for (const f of flakes) {
    f.y += f.s;
    f.p += 0.02;
    f.x += Math.sin(f.p) * 0.5;
    if (f.y > canvas.height) { f.y = -5; f.x = Math.random() * canvas.width; }
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(snow);
}

addEventListener("resize", resize);
resize();
snow();

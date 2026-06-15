const taglines = [
  "Cyber Security Enthusiast",
  "Building Cool Things",
  "Exploring Security & Tech",
  "Mapping clean routes through the network",
];

const assistantMessages = [
  "Hey there.",
  "Welcome to lwkr1nz.",
  "Choose a link below.",
  "System secured.",
  "Exploring the network...",
  "Signal looks clean.",
];

const taglineNode = document.querySelector("#tagline");
const clockNode = document.querySelector("#clock");
const assistantButton = document.querySelector("#assistantButton");
const assistantMessage = document.querySelector("#assistantMessage");
const particleCanvas = document.querySelector("#particleCanvas");
const cursorLight = document.querySelector(".cursor-light");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let taglineIndex = 0;
let charIndex = 0;
let deleting = false;

function typeTagline() {
  if (!taglineNode) return;

  const current = taglines[taglineIndex];
  taglineNode.textContent = current.slice(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex += 1;
    window.setTimeout(typeTagline, 54);
    return;
  }

  if (!deleting && charIndex === current.length) {
    deleting = true;
    window.setTimeout(typeTagline, 1400);
    return;
  }

  if (deleting && charIndex > 0) {
    charIndex -= 1;
    window.setTimeout(typeTagline, 26);
    return;
  }

  deleting = false;
  taglineIndex = (taglineIndex + 1) % taglines.length;
  window.setTimeout(typeTagline, 260);
}

function updateClock() {
  if (!clockNode) return;

  clockNode.textContent = new Intl.DateTimeFormat([], {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
}

function showAssistantMessage(message) {
  if (!assistantMessage) return;

  assistantMessage.querySelector("span").textContent = message;
  assistantMessage.classList.add("is-visible");
  window.clearTimeout(showAssistantMessage.timer);
  showAssistantMessage.timer = window.setTimeout(() => {
    assistantMessage.classList.remove("is-visible");
  }, 2800);
}

function wireAssistant() {
  if (!assistantButton) return;

  let index = 0;
  showAssistantMessage("Welcome to lwkr1nz.");
  assistantButton.addEventListener("click", () => {
    index = (index + 1) % assistantMessages.length;
    showAssistantMessage(assistantMessages[index]);
  });
}

function wireCopyCards() {
  document.querySelectorAll("[data-copy]").forEach((card) => {
    card.addEventListener("click", async () => {
      const value = card.getAttribute("data-copy");
      try {
        await navigator.clipboard.writeText(value);
        showAssistantMessage("Discord username copied.");
      } catch {
        showAssistantMessage(`Discord: ${value}`);
      }
    });
  });
}

function wireReactiveCards() {
  document.querySelectorAll(".link-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  });
}

function wireCursorLight() {
  if (!cursorLight || reduceMotion) return;

  window.addEventListener(
    "pointermove",
    (event) => {
      cursorLight.style.setProperty("--x", `${event.clientX}px`);
      cursorLight.style.setProperty("--y", `${event.clientY}px`);
    },
    { passive: true },
  );
}

function createParticles() {
  if (!particleCanvas || reduceMotion) return;

  const context = particleCanvas.getContext("2d");
  const particles = [];
  let width = 0;
  let height = 0;
  let animationFrame = 0;

  function resize() {
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    particleCanvas.width = Math.floor(width * scale);
    particleCanvas.height = Math.floor(height * scale);
    particleCanvas.style.width = `${width}px`;
    particleCanvas.style.height = `${height}px`;
    context.setTransform(scale, 0, 0, scale, 0, 0);

    const count = Math.min(92, Math.max(34, Math.floor((width * height) / 26000)));
    particles.length = 0;
    for (let index = 0; index < count; index += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        size: Math.random() * 1.6 + 0.4,
        alpha: Math.random() * 0.34 + 0.12,
      });
    }
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    context.fillStyle = "rgba(124, 255, 155, 0.42)";

    particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < -10) particle.x = width + 10;
      if (particle.x > width + 10) particle.x = -10;
      if (particle.y < -10) particle.y = height + 10;
      if (particle.y > height + 10) particle.y = -10;

      context.globalAlpha = particle.alpha;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      context.fill();
    });

    context.globalAlpha = 1;
    animationFrame = requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("pagehide", () => cancelAnimationFrame(animationFrame));
}

typeTagline();
updateClock();
window.setInterval(updateClock, 30000);
wireAssistant();
wireCopyCards();
wireReactiveCards();
wireCursorLight();
createParticles();

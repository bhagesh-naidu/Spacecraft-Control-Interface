const progressBar = document.querySelector("#progressBar");
const menuToggle = document.querySelector(".menu-toggle");
const menuOverlay = document.querySelector("#menuOverlay");
const menuClose = document.querySelector(".menu-close");
const menuLinks = document.querySelectorAll(".menu-panel a");
const filterButtons = document.querySelectorAll(".filter-button");
const moduleCards = document.querySelectorAll(".module-card");
const detailModal = document.querySelector("#detailModal");
const detailClose = document.querySelector(".detail-close");
const detailTitle = document.querySelector("#detailTitle");
const detailKicker = document.querySelector("#detailKicker");
const detailBody = document.querySelector("#detailBody");
const canvas = document.querySelector("#asciiCanvas");
const ctx = canvas.getContext("2d");

const moduleDetails = {
  oxygen: {
    kicker: "01 / SAFETY",
    title: "Oxygen Monitoring",
    body:
      "Tracks oxygen generation, consumption, reserves, CO2 percentage, humidity, and air quality. When oxygen drops below 20%, the system escalates a critical alert and recommends backup oxygen activation."
  },
  crew: {
    kicker: "02 / SAFETY",
    title: "Crew Health",
    body:
      "Reads wearable telemetry for heart rate, blood pressure, oxygen saturation, sleep quality, and stress. The AI layer flags fatigue, dehydration, and medical risk before they become mission events."
  },
  navigation: {
    kicker: "03 / FLIGHT",
    title: "Navigation",
    body:
      "Visualizes Earth-to-Moon progress, route options, asteroid/debris proximity, and collision risk. Operators can compare shortest, safest, and fuel-efficient paths."
  },
  comms: {
    kicker: "04 / SUPPORT",
    title: "Communications",
    body:
      "Centralizes spacecraft-to-Earth voice, video, emergency channels, crew-to-crew messages, and mission logs in one scannable surface."
  },
  fuel: {
    kicker: "05 / FLIGHT",
    title: "Fuel Management",
    body:
      "Monitors remaining fuel, current consumption, estimated duration, burn anomalies, and route impact. The dashboard surfaces duration in days rather than raw units only."
  },
  emergency: {
    kicker: "06 / SAFETY",
    title: "Emergency System",
    body:
      "Handles fire, oxygen leak, radiation exposure, equipment failure, and medical emergencies. A detected leak triggers location, alert, action recommendation, and backup activation."
  },
  ai: {
    kicker: "07 / SUPPORT",
    title: "AI Assistant",
    body:
      "Lets operators ask direct questions like 'show fuel status' and receive concise, mission-aware answers with forecast and recommended next action."
  },
  diagnostics: {
    kicker: "08 / FLIGHT",
    title: "Vehicle Diagnostics",
    body:
      "Aggregates real-time sensor data for thruster performance, structural integrity, power grid status, and environmental control systems, highlighting potential issues before hardware failure."
  }
};

let mouseX = 0.5;
let mouseY = 0.5;
let craftX = 0.68;
let craftY = 0.4;
let frame = 0;
const stars = Array.from({ length: 95 }, (_, index) => ({
  x: (Math.sin(index * 37.21) + 1) / 2,
  y: (Math.sin(index * 91.77) + 1) / 2,
  size: index % 9 === 0 ? 1.6 : 1,
  phase: index * 0.37
}));

function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max <= 0 ? 0 : window.scrollY / max;
  const total = 10;
  const hot = Math.round(ratio * total);
  progressBar.innerHTML = Array.from({ length: total }, (_, index) =>
    index < hot ? '<span class="hot">-</span>' : "-"
  ).join("");
}

function setMenu(open) {
  menuOverlay.classList.toggle("is-open", open);
  menuOverlay.setAttribute("aria-hidden", String(!open));
  menuToggle.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
}

function setModal(open, key) {
  if (open && moduleDetails[key]) {
    detailKicker.textContent = moduleDetails[key].kicker;
    detailTitle.textContent = moduleDetails[key].title;
    detailBody.textContent = moduleDetails[key].body;
  }

  detailModal.classList.toggle("is-open", open);
  detailModal.setAttribute("aria-hidden", String(!open));
  document.body.style.overflow = open ? "hidden" : "";
}

function resizeCanvas() {
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.floor(window.innerWidth * scale);
  canvas.height = Math.floor(window.innerHeight * scale);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
}

function drawRocket(x, y, angle, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.strokeStyle = "#eaeaea";
  ctx.fillStyle = "rgba(255, 51, 0, 0.75)";
  ctx.lineWidth = 1;

  ctx.beginPath();
  ctx.moveTo(size * 1.4, 0);
  ctx.lineTo(size * -0.65, size * 0.42);
  ctx.lineTo(size * -0.35, 0);
  ctx.lineTo(size * -0.65, size * -0.42);
  ctx.closePath();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(size * -0.72, 0);
  ctx.lineTo(size * -1.45, size * 0.22);
  ctx.lineTo(size * -1.18, 0);
  ctx.lineTo(size * -1.45, size * -0.22);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawAscii() {
  const width = window.innerWidth;
  const height = Math.max(window.innerHeight, 500);
  const mobile = width < 720;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, width, height);

  craftX += (mouseX - craftX) * 0.035;
  craftY += (mouseY - craftY) * 0.035;

  const centerX = width * (mobile ? 0.5 : 0.67);
  const centerY = height * (mobile ? 0.48 : 0.48);
  const orbitW = width * (mobile ? 0.72 : 0.42);
  const orbitH = height * (mobile ? 0.22 : 0.28);

  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.rotate(-0.24);
  ctx.strokeStyle = "rgba(234, 234, 234, 0.12)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.ellipse(0, 0, orbitW * (0.42 + i * 0.16), orbitH * (0.5 + i * 0.18), 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  stars.forEach((star) => {
    const px = star.x * width + Math.sin(frame * 0.006 + star.phase) * 4;
    const py = star.y * height;
    const fade = 0.18 + (Math.sin(frame * 0.025 + star.phase) + 1) * 0.18;
    ctx.fillStyle = `rgba(234, 234, 234, ${fade})`;
    ctx.fillRect(px, py, star.size, star.size);
  });

  const rocketX = width * (0.52 + (craftX - 0.5) * (mobile ? 0.42 : 0.32));
  const rocketY = height * (0.42 + (craftY - 0.5) * (mobile ? 0.24 : 0.22));
  const targetAngle = Math.atan2(craftY - 0.5, craftX - 0.5) * 0.25 - 0.25;

  ctx.strokeStyle = "rgba(255, 51, 0, 0.42)";
  ctx.beginPath();
  ctx.moveTo(rocketX - 120, rocketY + 34);
  ctx.quadraticCurveTo(rocketX - 52, rocketY + 8, rocketX - 14, rocketY + 2);
  ctx.stroke();

  drawRocket(rocketX, rocketY, targetAngle, mobile ? 18 : 24);

  frame += 1;
  requestAnimationFrame(drawAscii);
}

menuToggle.addEventListener("click", () => setMenu(true));
menuClose.addEventListener("click", () => setMenu(false));
menuOverlay.addEventListener("click", (event) => {
  if (event.target === menuOverlay) setMenu(false);
});
menuLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    moduleCards.forEach((card) => {
      const visible = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !visible);
    });
  });
});

document.querySelectorAll("[data-modal]").forEach((button) => {
  button.addEventListener("click", () => setModal(true, button.dataset.modal));
});

detailClose.addEventListener("click", () => setModal(false));
detailModal.addEventListener("click", (event) => {
  if (event.target === detailModal) setModal(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenu(false);
    setModal(false);
  }
});

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", resizeCanvas);
window.addEventListener("mousemove", (event) => {
  mouseX = event.clientX / window.innerWidth;
  mouseY = event.clientY / window.innerHeight;
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -80px 0px" }
);

document.querySelectorAll(".reveal").forEach((section) => observer.observe(section));

// Interactive Log Widget
const widgetConsole = document.querySelector("#widgetConsole");
const pingBtn = document.querySelector("#pingBtn");
const dumpBtn = document.querySelector("#dumpBtn");
const clearBtn = document.querySelector("#clearBtn");

const logTemplates = [
  "O2 generation rate: 1.42 kg/h [NOMINAL]",
  "CO2 scrubbers status: ACTIVE - 92% efficiency",
  "Cabin pressure: 101.3 kPa [STABLE]",
  "Water reclamation cycle: 89% capacity",
  "Battery temperature: 24.1C [OPTIMAL]",
  "Propellant temperature: -12.4C",
  "IMU alignment calibration: 0.002 deg dev",
  "Star tracker attitude check: MATCHED",
  "S-band telemetry packet sent (128 bytes)",
  "Hangar bay door seal check: SECURE",
  "Radiation flux levels: 0.12 mSv/h [SAFE]"
];

function addConsoleLine(text, type = "info") {
  if (!widgetConsole) return;
  const time = new Date().toISOString().split("T")[1].slice(0, 8);
  const line = document.createElement("div");
  line.className = `console-line ${type}`;
  line.innerHTML = `<span class="time">[${time}]</span> <span class="content">${text}</span>`;
  widgetConsole.appendChild(line);
  widgetConsole.scrollTop = widgetConsole.scrollHeight;

  while (widgetConsole.children.length > 50) {
    widgetConsole.removeChild(widgetConsole.firstChild);
  }
}

// Initial Logs
addConsoleLine("SYSTEM COMMAND SHELL INITIALIZED.", "success");
addConsoleLine("ESTABLISHING SPACECRAFT LINK...", "info");
setTimeout(() => {
  addConsoleLine("CONNECTION SECURED via S-BAND.", "success");
}, 600);

// Start periodic logs
let logInterval = setInterval(() => {
  const index = Math.floor(Math.random() * logTemplates.length);
  const text = logTemplates[index];
  const type = text.includes("[NOMINAL]") || text.includes("[OPTIMAL]") || text.includes("[STABLE]") || text.includes("MATCHED") || text.includes("SECURE") || text.includes("[SAFE]") ? "success" : "info";
  addConsoleLine(text, type);
}, 3500);

if (pingBtn) {
  pingBtn.addEventListener("click", () => {
    addConsoleLine("INITIATING TELEMETRY PING...", "input");
    setTimeout(() => {
      const ping = Math.floor(Math.random() * 15) + 8;
      addConsoleLine(`RESPONSE FROM VEHICLE: ${ping}ms (NOMINAL)`, "success");
    }, 450);
  });
}

if (dumpBtn) {
  dumpBtn.addEventListener("click", () => {
    addConsoleLine("REQUESTING FULL SYSTEM STATUS DUMP...", "input");
    setTimeout(() => {
      addConsoleLine("--- VEHICLE STATUS DUMP ---", "header");
      addConsoleLine("| LIFE_SUPPORT: 100% OK", "status");
      addConsoleLine("| PROPULSION:   READY", "status");
      addConsoleLine("| COMMS:        STABLE", "status");
      addConsoleLine("| POWER_GRID:   NOMINAL", "status");
      addConsoleLine("---------------------------", "header");
    }, 350);
  });
}

if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    if (widgetConsole) widgetConsole.innerHTML = "";
    addConsoleLine("Console cleared.", "info");
  });
}

resizeCanvas();
updateProgress();
drawAscii();

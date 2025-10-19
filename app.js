/* Kerst aftel logica */
function nextChristmas(refDate = new Date()) {
  const y = refDate.getFullYear();
  const christmas = new Date(Date.UTC(y, 11, 25, 0, 0, 0));
  const todayUTC = new Date(Date.UTC(
    refDate.getUTCFullYear(),
    refDate.getUTCMonth(),
    refDate.getUTCDate()
  ));
  return todayUTC > christmas
    ? new Date(Date.UTC(y + 1, 11, 25, 0, 0, 0))
    : christmas;
}

function daysUntil(target, now = new Date()) {
  const msPerDay = 24 * 60 * 60 * 1000;
  const todayUTC = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const targetUTC = Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), target.getUTCDate());
  return Math.max(0, Math.ceil((targetUTC - todayUTC) / msPerDay));
}

function formatDDMMYYYY(date) {
  const d = String(date.getUTCDate()).padStart(2, "0");
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const y = date.getUTCFullYear();
  return `${d}/${m}/${y}`;
}

function renderCountdown() {
  const target = nextChristmas();
  document.getElementById("days").textContent = daysUntil(target);
  document.getElementById("date").textContent = formatDDMMYYYY(target);
}

renderCountdown();

/* Herbereken net na middernacht */
(function scheduleMidnightRefresh() {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 1, 0, 0);
  setTimeout(() => {
    renderCountdown();
    setInterval(renderCountdown, 24 * 60 * 60 * 1000);
  }, next - now);
})();

/* Sneeuw generator */
(function makeSnow() {
  const snow = document.getElementById("snow");
  const flakes = 50; // kan naar 100 als je device het makkelijk trekt
  for (let i = 0; i < flakes; i++) {
    const s = document.createElement("span");
    s.className = "flake";
    s.textContent = Math.random() < 0.7 ? "❄" : "✻";
    const size = 10 + Math.random() * 16;          // 10 - 26 px
    const left = Math.random() * 100;              // vw
    const dur = 8 + Math.random() * 10;            // 8 - 18 s
    const delay = Math.random() * -dur;            // spreiding
    const sway = 3 + Math.random() * 3;            // 3 - 6 s

    s.style.fontSize = `${size}px`;
    s.style.left = `${left}vw`;
    s.style.animationDuration = `${dur}s, ${sway}s`;
    s.style.animationDelay = `${delay}s, ${delay}s`;

    snow.appendChild(s);
  }
})();

/* Kerstman op slee elke 5 sec */
(function santaLoop() {
  const santa = document.getElementById("santa");

  function launchSanta() {
    // willekeurige hoogte voor variatie
    const min = 15;
    const max = 60;
    const r = Math.floor(Math.random() * (max - min + 1)) + min;
    santa.style.bottom = `${r}%`;

    // reset animatie
    santa.classList.remove("active");
    // force reflow om de animatie opnieuw te starten
    // eslint-disable-next-line no-unused-expressions
    santa.offsetWidth;
    santa.classList.add("active");
  }

  // start direct een run
  launchSanta();

  // elke 5 sec opnieuw
  setInterval(launchSanta, 5000);
})();

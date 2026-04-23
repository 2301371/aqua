// ===== Date =====
const currentDateEl = document.getElementById("currentDate");

if (currentDateEl) {
  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
  currentDateEl.textContent = formattedDate;
}

// ===== Sidebar active state =====
const navItems = document.querySelectorAll(".nav-item");

navItems.forEach((item) => {
  item.addEventListener("click", function (e) {
    e.preventDefault();

    navItems.forEach((nav) => nav.classList.remove("active"));
    this.classList.add("active");
  });
});

// ===== Live Monitoring Zoom =====
const mapBox = document.getElementById("mapBox");
const zoomInBtn = document.getElementById("zoomIn");
const zoomOutBtn = document.getElementById("zoomOut");
const resetMapBtn = document.getElementById("resetMap");

let scale = 1;

function updateMapScale() {
  if (mapBox) {
    mapBox.style.transform = `scale(${scale})`;
    mapBox.style.transformOrigin = "center center";
    mapBox.style.transition = "0.3s ease";
  }
}

if (zoomInBtn) {
  zoomInBtn.addEventListener("click", () => {
    if (scale < 1.5) {
      scale += 0.1;
      updateMapScale();
    }
  });
}

if (zoomOutBtn) {
  zoomOutBtn.addEventListener("click", () => {
    if (scale > 0.8) {
      scale -= 0.1;
      updateMapScale();
    }
  });
}

if (resetMapBtn) {
  resetMapBtn.addEventListener("click", () => {
    scale = 1;
    updateMapScale();
  });
}

// ===== Alert click =====
const alertItems = document.querySelectorAll(".alert-item");

alertItems.forEach((item) => {
  item.addEventListener("click", () => {
    const alertTitle = item.querySelector("h4")?.textContent || "Alert";
    const alertName = item.querySelector("p")?.textContent || "";
    alert(`Selected Alert:\\n${alertTitle}\\n${alertName}`);
  });
});

// ===== Sample dynamic values =====
function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Example: update heart rate in popup every 5 seconds
const popupMeta = document.querySelector(".popup-meta");
if (popupMeta) {
  setInterval(() => {
    const bpm = randomBetween(85, 98);
    popupMeta.innerHTML = `
      <small>${bpm} bpm</small>
      <small>${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</small>
    `;
  }, 5000);
}
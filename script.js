
// MOBILE NAVIGATION
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

// DARK MODE
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "☀" : "☾";
});

// SCROLL REVEAL ANIMATION
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// ILLUSTRATIVE TRAINING SIMULATION
const startBtn = document.getElementById("startTraining");
const resetBtn = document.getElementById("resetTraining");

const epochText = document.getElementById("epoch");
const lossText = document.getElementById("loss");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const trainingMessage = document.getElementById("trainingMessage");

let epoch = 0;
let interval = null;
const totalEpochs = 50;

function updateTraining() {
  const progress = Math.round((epoch / totalEpochs) * 100);

  // Illustrative values only; not actual model measurements.
  const illustrativeLoss = (0.9 * Math.exp(-epoch / 20) + 0.08).toFixed(3);

  epochText.textContent = `${epoch} / ${totalEpochs}`;
  lossText.textContent = illustrativeLoss;
  progressText.textContent = `${progress}%`;
  progressFill.style.width = `${progress}%`;
}

function startSimulation() {
  if (interval !== null || epoch >= totalEpochs) return;

  trainingMessage.textContent = "Simulation running...";

  interval = setInterval(() => {
    epoch++;
    updateTraining();

    if (epoch >= totalEpochs) {
      clearInterval(interval);
      interval = null;
      trainingMessage.textContent =
        "Illustrative simulation completed. No model was trained.";
    }
  }, 100);
}

function resetSimulation() {
  if (interval !== null) {
    clearInterval(interval);
    interval = null;
  }

  epoch = 0;
  updateTraining();
  lossText.textContent = "—";
  trainingMessage.textContent =
    "Press Start Simulation to see the illustrative progress.";
}

startBtn.addEventListener("click", startSimulation);
resetBtn.addEventListener("click", resetSimulation);

// INITIAL STATE
updateTraining();
lossText.textContent = "—";

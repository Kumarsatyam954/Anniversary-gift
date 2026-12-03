const ANNIVERSARY_DATE = new Date("2026-12-04T00:00:00");
const CANDLE_SESSION_KEY = "anniversaryCandlesBlown";

function updateCountdown() {
  const remaining = Math.max(0, ANNIVERSARY_DATE - new Date());
  const values = {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining % 86400000) / 3600000),
    minutes: Math.floor((remaining % 3600000) / 60000),
    seconds: Math.floor((remaining % 60000) / 1000)
  };
  Object.entries(values).forEach(([id, value]) => {
    document.getElementById(id).textContent = String(value).padStart(2, "0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Photo lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}
document.querySelectorAll(".gallery-card").forEach(card => {
  card.addEventListener("click", () => {
    lightboxImage.src = card.dataset.full;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeLightbox();
});

// Candle blowing: stays blown on refresh in the same tab session.
const cakeStage = document.getElementById("cakeStage");
const blowButton = document.getElementById("blowButton");
const cutButton = document.getElementById("cutButton");
const cakeStatus = document.getElementById("cakeStatus");

function setCandlesBlown() {
  cakeStage.classList.add("blown");
  blowButton.disabled = true;
  cutButton.disabled = false;
  cakeStatus.textContent = "Wish made! Now cut the cake. ❤️";
}
if (sessionStorage.getItem(CANDLE_SESSION_KEY) === "yes") {
  setCandlesBlown();
}
blowButton.addEventListener("click", () => {
  sessionStorage.setItem(CANDLE_SESSION_KEY, "yes");
  setCandlesBlown();
});

cutButton.addEventListener("click", () => {
  if (!cakeStage.classList.contains("blown")) return;
  cakeStage.classList.add("cut");
  cutButton.disabled = true;
  cakeStatus.textContent = "Cake cut! Wishing you both endless happiness! 🎉";
  celebrate();
});

// Confetti / celebration
function celebrate() {
  const symbols = ["♥", "✦", "✧", "❤", "❀"];
  for (let i = 0; i < 42; i++) {
    const item = document.createElement("span");
    item.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    item.style.cssText = `position:fixed;left:${Math.random() * 100}vw;top:-25px;z-index:40;pointer-events:none;color:${["#b96f79","#b58b50","#e3b5a9"][i % 3]};font-size:${14 + Math.random() * 18}px;transition:transform 2.7s ease-in,opacity 2.7s ease-in`;
    document.body.appendChild(item);
    requestAnimationFrame(() => {
      item.style.transform = `translateY(${innerHeight + 60}px) rotate(${Math.random() * 540}deg)`;
      item.style.opacity = "0";
    });
    setTimeout(() => item.remove(), 2900);
  }
}

// Floating hearts
const heartsContainer = document.querySelector(".floating-hearts") || document.body;
setInterval(() => {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = "♥";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = 12 + Math.random() * 18 + "px";
  heart.style.animationDuration = 7 + Math.random() * 6 + "s";
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 14000);
}, 1300);

// Background music
const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
musicButton.addEventListener("click", async () => {
  if (backgroundMusic.paused) {
    try {
      await backgroundMusic.play();
      musicButton.textContent = "Ⅱ Pause Music";
    } catch {
      musicButton.textContent = "Tap to Play Music";
    }
  } else {
    backgroundMusic.pause();
    musicButton.textContent = "♫ Play Music";
  }
});

// Custom surprise reveal
const surpriseButton = document.getElementById("surpriseButton");
const surpriseCard = document.getElementById("surpriseCard");

surpriseButton.addEventListener("click", () => {
  surpriseCard.hidden = !surpriseCard.hidden;

  surpriseButton.textContent = surpriseCard.hidden
    ? "🎁 Reveal Surprise"
    : "♡ Hide Surprise";
});